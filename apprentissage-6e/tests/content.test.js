// Tests automatiques : chaque générateur produit des exercices valides, sans ambiguïté,
// et la correction reconnaît la bonne réponse. Lancer : npm test
import { BUILTIN_CHAPTERS } from '../public/js/content/index.js';
import { validateExercise, checkAnswer, describeAnswer } from '../public/js/core/exercise.js';
import { makeRng, signature } from '../public/js/core/utils.js';
import { conjugate } from '../public/js/content/francais/conjugaison-engine.js';
import fs from 'node:fs';
import path from 'node:path';
import { buildPrompt, SCHEMAS, sanitizeBody, postProcess } from '../public/js/core/ai-prompts.js';

let failures = 0;
const fail = (msg, ex) => { failures++; if (failures < 25) console.error('✗', msg, ex ? JSON.stringify(ex).slice(0, 400) : ''); };

function correctResponse(ex) {
  switch (ex.type) {
    case 'qcm': return ex.answer;
    case 'trous': return ex.answers.map((a) => a[0]);
    case 'ordre': return ex.items.slice();
    case 'identification': return ex.targets.slice();
    case 'vraifaux': return { value: ex.answer, justification: ex.justificationAnswer };
    case 'dictee': return ex.text;
  }
}

// 1) Moteur de conjugaison : quelques formes de référence.
const ref = [
  ['manger', 'present', 3, 'mangeons'], ['commencer', 'present', 3, 'commençons'], ['finir', 'present', 5, 'finissent'],
  ['manger', 'imparfait', 3, 'mangions'], ['manger', 'imparfait', 0, 'mangeais'], ['commencer', 'imparfait', 5, 'commençaient'],
  ['chanter', 'passe_simple', 5, 'chantèrent'], ['manger', 'passe_simple', 3, 'mangeâmes'], ['lancer', 'passe_simple', 2, 'lança'],
  ['finir', 'passe_simple', 4, 'finîtes'], ['venir', 'passe_simple', 5, 'vinrent'], ['voir', 'imparfait', 3, 'voyions'],
  ['crier', 'imparfait', 3, 'criions'], ['aller', 'futur', 0, 'irai'], ['être', 'imparfait', 2, 'était'], ['faire', 'present', 4, 'faites'],
  ['avoir', 'futur', 5, 'auront'], ['jouer', 'futur', 3, 'jouerons'], ['obéir', 'imparfait', 4, 'obéissiez'],
];
for (const [v, t, p, exp] of ref) {
  const got = conjugate(v, t, p);
  if (got !== exp) fail(`conjugate(${v}, ${t}, ${p}) = ${got}, attendu ${exp}`);
}

// 2) Générateurs.
const rng = makeRng(42);
let total = 0;
for (const ch of BUILTIN_CHAPTERS) {
  const sigs = new Set();
  for (const level of [1, 2, 3]) {
    for (let i = 0; i < 300; i++) {
      const gen = ch.generators[i % ch.generators.length];
      let raw;
      try { raw = gen(rng, level); } catch (e) { fail(`${ch.id} niv.${level} ${gen.name} : exception ${e.message}`); continue; }
      const ex = validateExercise(raw);
      total++;
      if (!ex) { fail(`${ch.id} niv.${level} ${gen.name} : exercice invalide`, raw); continue; }
      const res = checkAnswer(ex, correctResponse(ex));
      if (!res.correct) fail(`${ch.id} ${gen.name} : la bonne réponse n'est pas acceptée`, ex);
      if (!describeAnswer(ex)) fail(`${ch.id} : describeAnswer vide`, ex);
      if (/undefined|NaN|\[object/.test(JSON.stringify(ex))) fail(`${ch.id} ${gen.name} : texte suspect`, ex);
      if (ex.type === 'ordre' && new Set(ex.items).size < 2) fail(`${ch.id} : ordre trivial`, ex);
      if (ex.type === 'qcm' && ex.choices.length < 2) fail(`${ch.id} : qcm trop court`, ex);
      if (ex.type === 'vraifaux' && ex.justifications && new Set(ex.justifications).size !== ex.justifications.length) fail(`${ch.id} : justifications en double`, ex);
      sigs.add(signature(ex));
    }
  }
  if (ch.series) {
    const s = ch.series(rng, 2, 6).map(validateExercise);
    if (s.some((x) => !x)) fail(`${ch.id} : série invalide`);
  }
  console.log(`✓ ${ch.id.padEnd(22)} ${String(sigs.size).padStart(4)} exercices distincts sur 900 générés`);
}

// 3) Correction : cas particuliers.
const tr = validateExercise({ type: 'trous', text: 'Nous ___.', answers: [['commençâmes']] });
if (!checkAnswer(tr, ['commencames']).accentOnly) fail('détection « seulement les accents » KO');
if (checkAnswer(tr, ['COMMENÇÂMES ']).correct !== true) fail('normalisation casse/espaces KO');
const dic = validateExercise({ type: 'dictee', text: 'Les fleurs sont belles.' });
const d = checkAnswer(dic, 'les fleur sont belles');
if (d.correct || d.score !== 0.75) fail(`score dictée inattendu ${d.score}`);
if (validateExercise({ type: 'qcm', question: 'x', choices: ['a', 'a'], answer: 0 })) fail('QCM avec doublons accepté');
if (validateExercise({ type: 'trous', text: 'a ___ b ___', answers: [['x']] })) fail('trous incohérent accepté');

// 4) Mode hors ligne : chaque fichier de l'app doit être mis en cache par le service worker.
const pub = new URL('../public/', import.meta.url).pathname;
const swSrc = fs.readFileSync(pub + 'sw.js', 'utf8');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(pub)) {
  const rel = './' + path.relative(pub, f);
  if (rel === './sw.js' || rel.startsWith('./parents/')) continue;
  if (!swSrc.includes(`'${rel}'`)) fail(`sw.js : fichier absent du cache hors ligne : ${rel}`);
}
for (const m of swSrc.matchAll(/'\.\/([^']+)'/g)) if (!fs.existsSync(pub + m[1])) fail(`sw.js : fichier inexistant ${m[1]}`);

// 5) Consignes IA : chaque mode produit une consigne et possède un schéma ; le post-traitement filtre.
for (const mode of ['exercises', 'reading', 'dictee', 'module']) {
  const b = sanitizeBody({ mode, request: 'les fractions', chapter: { title: 'T', summary: 'S', lesson: 'L' } });
  if (!buildPrompt({ ...b, mode }) || !SCHEMAS[mode]) fail(`IA : mode ${mode} incomplet`);
}
const pp = postProcess('reading', { passage: 'Texte', passageTitle: 'Titre', exercises: [{ type: 'qcm', question: 'Q', choices: ['a', 'b'], answer: 1 }, { type: 'qcm', question: 'Q', choices: ['a'], answer: 3 }] });
if (pp.exercises.length !== 1 || pp.exercises[0].passage !== 'Texte') fail('IA : post-traitement incorrect');

// 6) Missions, code parent, rédaction.
const { MISSIONS, missionOfWeek } = await import('../public/js/core/missions.js');
const { sha256 } = await import('../public/js/core/utils.js');
const { DEFAULT_PIN_HASH } = await import('../public/js/core/state.js');
const weeks = new Set(Array.from({ length: 30 }, (_, i) => missionOfWeek(`2026-W${String(i + 1).padStart(2, '0')}`).id));
if (weeks.size < 5) fail('missions : pas assez de variété d’une semaine à l’autre');
if (!MISSIONS.every((m) => m.target > 0 && typeof m.match === 'function')) fail('missions mal définies');
if (sha256('') !== 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855') fail('sha256 incorrect');
if (!/^[0-9a-f]{64}$/.test(DEFAULT_PIN_HASH)) fail('empreinte du code parent invalide');
const red = postProcess('redaction', { encouragement: 'Bravo', points_forts: ['a', 'b'], a_ameliorer: ['c'], corrections: [{ extrait: 'il mange', correction: 'ils mangent', regle: 'accord' }, { extrait: '' }], conseil: 'x' });
if (red.feedback.corrections.length !== 1 || red.feedback.encouragement !== 'Bravo') fail('post-traitement rédaction incorrect');
if (!buildPrompt({ ...sanitizeBody({ mode: 'redaction', topic: 'Un match', text: 'Le match était génial.' }), mode: 'redaction' }).includes('<texte>')) fail('consigne rédaction incorrecte');

// 7) Jeux : mots croisés cohérents, mots valides, données de carte.
const { buildCrossword } = await import('../public/js/core/crossword.js');
const { MOTS, toGrid } = await import('../public/js/content/jeux/mots.js');
const { CARTES } = await import('../public/js/content/jeux/carte-data.js');
for (const m of MOTS) if (toGrid(m.m).length < 3 || !m.d) fail(`mot de jeu invalide : ${m.m}`);
for (let k = 0; k < 100; k++) {
  const cw = buildCrossword(MOTS.map((x) => ({ word: toGrid(x.m), clue: x.d })), rng, 7);
  if (cw.entries.length < 5) fail('mots croisés : trop peu de mots placés');
  for (const e of cw.entries) {
    const [dr, dc] = e.dir === 'H' ? [0, 1] : [1, 0];
    let w = '';
    for (let i = 0; i < e.answer.length; i++) w += cw.grid[e.r + dr * i][e.c + dc * i];
    if (w !== e.answer) fail(`mots croisés : grille incohérente (${e.answer})`);
  }
}
for (const c of ['Afrique', 'Amérique', 'Asie', 'Europe', 'Océanie', 'Antarctique']) if (!CARTES.world.continents[c]) fail(`carte : continent manquant ${c}`);
if (Object.keys(CARTES.france.rivers).length !== 4) fail('carte : fleuves manquants');

// 8) Application parents : code famille, résumé envoyé, cache hors ligne de l'appli parents.
const fam = await import('../public/js/core/family.js');
const api = await import('../public/js/core/family-api.js');
const code = fam.newCode();
if (!/^[A-HJ-NP-Z2-9]{20}$/.test(code)) fail('code famille invalide : ' + code);
if (api.cleanCode(api.prettyCode(code)) !== code || !api.isValidCode(api.prettyCode(code))) fail('mise en forme du code famille incorrecte');
if (!api.linkUrl(code).includes('#lier=')) fail('lien de liaison incorrect');
const snap = fam.buildSnapshot();
const snapTxt = JSON.stringify(snap);
if (!snap.profile || !Array.isArray(snap.chapters) || snap.chapters.length < 30 || !snap.mission || !snap.daily) fail('résumé parents incomplet');
if (snapTxt.length > 100000) fail('résumé parents trop volumineux : ' + snapTxt.length);
if (/pinHash|apiKey|sk-ant/.test(snapTxt)) fail('le résumé parents contient un secret');
const psw = fs.readFileSync(pub + 'parents/sw.js', 'utf8');
for (const m of psw.matchAll(/'(\.{1,2}\/[^']*)'/g)) if (m[1] !== './' && !fs.existsSync(path.join(pub, 'parents', m[1]))) fail(`parents/sw.js : fichier inexistant ${m[1]}`);
for (const f of walk(pub + 'parents')) { const rel = './' + path.relative(pub + 'parents', f); if (rel !== './sw.js' && !psw.includes(`'${rel}'`)) fail(`parents/sw.js : fichier absent du cache : ${rel}`); }

console.log(`\n${total} exercices testés — ${failures ? failures + ' ÉCHEC(S)' : 'tout est OK ✅'}`);
process.exit(failures ? 1 : 0);
