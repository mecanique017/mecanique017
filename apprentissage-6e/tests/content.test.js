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


// =====================================================================================
// 9) Refonte : sécurité, état, moteur, synchronisation, pédagogie, sauvegardes
// =====================================================================================
const expect = (cond, msg) => { if (!cond) fail(msg); };
const { validateRequest } = await import('../public/js/core/ai-prompts.js');
const { makeGenerator, friendlyError } = await import('../lib/ai-core.js');
const { sanitizeFigure } = await import('../public/js/core/exercise.js');
const gen = await import('../public/js/core/generator.js');
const { createAdaptive } = await import('../public/js/core/adaptive.js');
const st = await import('../public/js/core/state.js');
const { mergeSnapshots } = await import('../public/js/core/merge.js');
const { encryptText, decryptText } = await import('../public/js/core/backup.js');
const { backoffDelay } = await import('../public/js/core/family.js');
const { todayKey: tk, addDays: ad } = await import('../public/js/core/utils.js');

// 9.1 Relais IA : validation stricte des requêtes
const okReq = { mode: 'exercises', subject: 'Maths', level: 2, count: 6, chapter: { title: 'Fractions', summary: 's', lesson: 'l' } };
expect(validateRequest(okReq).ok, 'requête valide refusée');
expect(!validateRequest({ ...okReq, apiKey: 'x' }).ok, 'champ inconnu accepté');
expect(!validateRequest({ ...okReq, mode: 'shell' }).ok, 'mode inconnu accepté');
expect(!validateRequest({ ...okReq, text: 'x'.repeat(4000) }).ok, 'texte trop long accepté');
expect(!validateRequest({ ...okReq, count: 500 }).ok, 'nombre d’exercices abusif accepté');
expect(!validateRequest({ ...okReq, chapter: { title: 't', evil: 1 } }).ok, 'chapitre avec champ inconnu accepté');
expect(!validateRequest([okReq]).ok && !validateRequest(null).ok, 'requête non-objet acceptée');
expect(!validateRequest({ mode: 'exercises' }).ok, 'génération sans chapitre acceptée');
expect(!validateRequest({ mode: 'redaction', topic: 'x', text: 'trop court' }).ok, 'rédaction trop courte acceptée');
expect(validateRequest({ mode: 'redaction', topic: 'Un match', text: 'Samedi nous avons joué un match très serré contre une belle équipe.' }).ok, 'rédaction valide refusée');

// 9.2 Relais IA : appel du SDK (client simulé) — reprise sans schéma, fallbacks, refus
class APIError extends Error {} class BadRequestError extends APIError {} class AuthenticationError extends APIError {}
class PermissionDeniedError extends APIError {} class RateLimitError extends APIError {} class APIConnectionError extends APIError {}
const FakeAnthropic = { APIError, BadRequestError, AuthenticationError, PermissionDeniedError, RateLimitError, APIConnectionError };
const calls = [];
const goodQcm = { type: 'qcm', question: 'Combien font 2 + 2 ?', choices: ['3', '4', '5'], answer: 1, hint: 'Compte.', explanation: '2 + 2 = 4.', notion: 'Addition' };
const fakeClient = { beta: { messages: { create: async (p) => { calls.push(p); if (calls.length === 1) throw new BadRequestError('schéma'); return { stop_reason: 'end_turn', content: [{ type: 'text', text: JSON.stringify({ exercises: [goodQcm] }) }] }; } } } };
const generate = makeGenerator({ client: fakeClient, Anthropic: FakeAnthropic, model: 'claude-opus-5-5', effort: 'low' });
const out = await generate(validateRequest(okReq).body);
expect(out.exercises?.length === 1, 'relais : exercices non renvoyés');
expect(calls.length === 2 && calls[0].output_config.format && !calls[1].output_config.format, 'relais : pas de reprise sans schéma après 400');
expect(calls[0].betas?.includes('server-side-fallback-2026-07-01') && calls[0].fallbacks === 'default', 'relais : fallbacks absents');
expect(calls[0].output_config.effort === 'low' && calls[0].model === 'claude-opus-5-5', 'relais : modèle/effort incorrects');
const refusing = makeGenerator({ client: { beta: { messages: { create: async () => ({ stop_reason: 'refusal', content: [] }) } } }, Anthropic: FakeAnthropic, model: 'claude-opus-5-5' });
let refused = null; try { await refusing(validateRequest(okReq).body); } catch (e) { refused = e; }
expect(refused?.status === 422, 'relais : refus non signalé');
expect(friendlyError(new RateLimitError('x'), FakeAnthropic)[0] === 429 && !/sk-ant/.test(friendlyError(new AuthenticationError('sk-ant-secret'), FakeAnthropic)[1]), 'relais : erreurs mal traduites');
const bundle = fs.readFileSync(new URL('../public/js/core/generator.js', import.meta.url), 'utf8') + fs.readFileSync(new URL('../public/js/app.js', import.meta.url), 'utf8');
expect(!/api\.anthropic\.com|x-api-key|anthropic-dangerous-direct-browser-access/.test(bundle), 'SÉCURITÉ : appel direct de l’API Claude depuis le navigateur');
expect(!fs.existsSync(new URL('../public/js/core/ai-core.js', import.meta.url)), 'SÉCURITÉ : module serveur de l’IA exposé dans public/');

// 9.3 Figures : nettoyage standardisé
const f1 = sanitizeFigure({ kind: 'rect', w: 3.14159, h: 2, unit: 'cm', onclick: 'alert(1)', labels: 'oui' });
expect(JSON.stringify(f1) === JSON.stringify({ kind: 'rect', w: 3.14, h: 2, unit: 'cm' }), 'figure : champs non nettoyés ' + JSON.stringify(f1));
expect(sanitizeFigure({ kind: 'fraction', shape: 'bar', parts: 3, shaded: 5 }) === null, 'figure : fraction incohérente acceptée');
expect(sanitizeFigure({ kind: '__proto__' }) === null && sanitizeFigure({ kind: 'toString' }) === null, 'figure : type piégé accepté');
expect(sanitizeFigure({ kind: 'circle', show: 'radius', value: 4, unit: '<b>' }).unit === undefined, 'figure : unité invalide conservée');

// 9.4 Moteur : sélection équilibrée des générateurs
const fakeChapter = { id: 'test-equilibre', generators: [0, 1, 2, 3, 4].map((i) => () => ({ type: 'vraifaux', statement: 'Énoncé ' + i, answer: true })) };
for (let k = 0; k < 53; k++) gen.pickGenerator(fakeChapter);
const use = gen.generatorUsage('test-equilibre');
expect(Math.max(...use) - Math.min(...use) <= 1, 'moteur : générateurs déséquilibrés ' + use.join(','));
for (const ch of BUILTIN_CHAPTERS.filter((c) => c.generators?.length > 2 && !c.series).slice(0, 10)) {
  gen.resetGeneratorUsage();
  gen.buildSeries(ch, { count: 8, level: 2 });
  const u = gen.generatorUsage(ch.id);
  expect(Math.max(...u) - Math.min(...u) <= 2, `moteur : ${ch.id} déséquilibré (${u.join(',')})`);
}
expect(gen.oneExercise(BUILTIN_CHAPTERS.find((c) => c.id === 'math-calcul'), 3) !== null, 'moteur : question adaptative non produite');

// 9.5 Difficulté adaptative en temps réel
const ad1 = createAdaptive(1);
ad1.record({ correct: true, attempt: 1 });
expect(ad1.record({ correct: true, attempt: 1 }) === 'up' && ad1.level === 2, 'adaptatif : pas de montée après 2 réussites');
expect(ad1.record({ correct: false, attempt: 2 }) === 'down' && ad1.level === 1, 'adaptatif : pas de descente après une erreur');
const ad2 = createAdaptive(3);
ad2.record({ correct: true, attempt: 2 });
expect(ad2.record({ correct: true, attempt: 2 }) === 'down', 'adaptatif : 2 réussites au 2e essai sans effet');

// 9.6 État : migration de schéma, normalisation, badges, import
const v1 = { version: 1, profile: { name: 'Léo' }, xp: 50, badges: ['premier-pas', 'premier-pas', 'inconnu'], review: [{ sig: '1', chapterId: 'math-calcul', exercise: goodQcm, date: '2026-01-01' }], notions: {}, stats: {} };
const mig = st.normalizeState(st.migrate(v1));
expect(mig.version === st.SCHEMA_VERSION && mig.review[0].box === 1 && mig.review[0].due === '2026-01-01', 'migration v1 → v2 incorrecte');
expect(JSON.stringify(mig.badges) === '["premier-pas"]', 'badges non dédupliqués : ' + mig.badges);
let threw = null; try { st.migrate({ version: 99 }); } catch (e) { threw = e; } expect(threw, 'version future acceptée');
const bad = (json, label) => { let e = null; try { st.validateImport(json); } catch (err) { e = err; } expect(e, 'import accepté à tort : ' + label); };
bad('pas du json', 'JSON invalide');
bad(JSON.stringify({ app: 'autre', progression: v1 }), 'autre application');
bad(JSON.stringify({ app: 'apprentissage-6e', progression: { ...v1, version: 7 } }), 'version future');
bad(JSON.stringify({ app: 'apprentissage-6e', progression: { ...v1, notions: [] } }), 'notions de mauvais type');
bad(JSON.stringify({ app: 'apprentissage-6e', progression: { ...v1, review: {} } }), 'review de mauvais type');
bad('x'.repeat(6 * 1024 * 1024), 'fichier géant');
const imp = st.validateImport('{"app":"apprentissage-6e","progression":' + JSON.stringify({ ...v1, xp: -5, profile: { name: 'Léo'.repeat(20), __proto__: { admin: true } } }) + '}');
expect(imp.progression.xp === 0 && imp.progression.profile.name.length <= 20 && !({}).admin, 'import : valeurs non bornées / pollution de prototype');
st.importData(JSON.stringify({ app: 'apprentissage-6e', progression: v1 }));
expect(st.getState().version === st.SCHEMA_VERSION && st.getState().badges.length === 1, 'import v1 non migré');
const fresh = st.addBadges(['premier-pas', 'serie-parfaite', 'serie-parfaite', 'n-existe-pas']);
expect(fresh.length === 1 && st.getState().badges.filter((b) => b === 'serie-parfaite').length === 1, 'addBadges : doublon ou badge inconnu');

// 9.7 Révisions espacées des erreurs (Leitner) + erreurs fréquentes
const exA = { ...goodQcm, question: 'Question A', notion: 'Addition' };
st.recordAnswer({ chapterId: 'math-calcul', exercise: exA, attempt: 2, correct: false, score: 0 });
const itA = st.reviewItems().find((r) => r.exercise.question === 'Question A');
expect(itA && itA.box === 1 && itA.due === ad(tk(), 1), 'Leitner : erreur mal planifiée');
expect(st.dueReviewItems(null, tk()).every((r) => r.exercise.question !== 'Question A') && st.dueReviewItems(null, ad(tk(), 1)).some((r) => r.exercise.question === 'Question A'), 'Leitner : échéance non respectée');
const fixedBefore = st.getState().stats.reviewFixed;
st.recordAnswer({ chapterId: 'math-calcul', exercise: exA, attempt: 1, correct: true, score: 1, fromReview: true });
expect(st.reviewItems().find((r) => r.exercise.question === 'Question A')?.box === 2, 'Leitner : pas de passage en boîte 2');
st.recordAnswer({ chapterId: 'math-calcul', exercise: exA, attempt: 1, correct: true, score: 1, fromReview: true });
expect(!st.reviewItems().some((r) => r.exercise.question === 'Question A') && st.getState().stats.reviewFixed === fixedBefore + 1, 'Leitner : erreur non retirée après 2 réussites espacées');
expect(st.frequentErrors(3)[0]?.notion === 'Addition', 'erreurs fréquentes non détectées');

// 9.8 Défi du jour
const x0 = st.getState().xp;
const r1 = st.recordDailyChallenge(3);
const r2 = st.recordDailyChallenge(7);
const r3 = st.recordDailyChallenge(9);
expect(!r1.rewarded && r2.rewarded && !r3.rewarded && st.getState().xp === x0 + st.DAILY_CHALLENGE.reward && r3.best === 9, 'défi du jour : récompense incorrecte');
const dA = gen.dailyChallengeChapters('2026-12-01').map((c) => c.id).join(), dB = gen.dailyChallengeChapters('2026-12-01').map((c) => c.id).join();
expect(dA === dB && dA.split(',').length === 3, 'défi du jour : tirage non reproductible');
const dp = gen.dailyChallengeProvider('2026-12-01');
expect([1, 2, 3, 4, 5, 6].every(() => !!dp.next()), 'défi du jour : questions non produites');

// 9.9 Synchronisation : fusion multi-appareils et réessais
const sA = { deviceId: 'A', sentAt: '2026-12-01T10:00:00Z', xp: 100, stats: { answered: 10, bestChallenge: 4 }, log: { '2026-12-01': { answered: 10, correct: 8, ms: 1000, xp: 100, subjects: { maths: 10 } } }, chapters: [{ id: 'c1', attempts: 10, mastery: 80 }], badges: [{ name: 'Premier pas' }], profile: { name: 'Léo' }, daily: { xp: 30, goal: 60 } };
const sB = { deviceId: 'B', sentAt: '2026-12-01T12:00:00Z', xp: 40, stats: { answered: 5, bestChallenge: 9 }, log: { '2026-12-01': { answered: 5, correct: 5, ms: 500, xp: 40, subjects: { francais: 5 } } }, chapters: [{ id: 'c1', attempts: 3, mastery: 20 }, { id: 'c2', attempts: 2, mastery: 50 }], badges: [{ name: 'Premier pas' }, { name: 'Sans faute' }], profile: { name: 'Léo' }, daily: { xp: 40, goal: 60 } };
const m = mergeSnapshots({ A: sA, B: sB });
expect(m.xp === 140 && m.stats.answered === 15 && m.stats.bestChallenge === 9, 'fusion : totaux incorrects');
expect(m.log['2026-12-01'].answered === 15 && m.log['2026-12-01'].subjects.maths === 10 && m.log['2026-12-01'].subjects.francais === 5, 'fusion : journal incorrect');
expect(m.chapters.find((c) => c.id === 'c1').mastery === 80 && m.chapters.length === 2, 'fusion : maîtrise non résolue');
expect(m.badges.length === 2 && m.deviceCount === 2 && m.daily.xp === 70 && m.daily.reached, 'fusion : badges / appareils / objectif incorrects');
expect(mergeSnapshots({}, { xp: 5 }).xp === 5 && mergeSnapshots({ A: sA }).xp === 100, 'fusion : cas simples incorrects');
const delays = [1, 2, 3, 4, 10, 30].map((n) => backoffDelay(n, () => 0.5));
expect(delays.every((d, i) => i === 0 || d >= delays[i - 1]) && delays[5] <= 10 * 60 * 1000 && delays[0] >= 4000, 'réessais : délais incorrects ' + delays);

// 9.10 Sauvegardes chiffrées
const secret = JSON.stringify({ app: 'apprentissage-6e', progression: v1 });
const blob = await encryptText(secret, 'phrase très secrète');
expect(!blob.includes('Léo') && JSON.parse(blob).v === 1, 'sauvegarde : contenu non chiffré');
expect((await decryptText(blob, 'phrase très secrète')) === secret, 'sauvegarde : déchiffrement incorrect');
let wrong = null; try { await decryptText(blob, 'mauvaise phrase'); } catch (e) { wrong = e; } expect(wrong, 'sauvegarde : mauvaise phrase acceptée');
const tampered = JSON.parse(blob); tampered.ct = tampered.ct.slice(0, -4) + 'AAAA';
let tam = null; try { await decryptText(JSON.stringify(tampered), 'phrase très secrète'); } catch (e) { tam = e; } expect(tam, 'sauvegarde : modification non détectée');

// 9.11 Serveur : en-têtes de sécurité, méthodes, sortie du dossier public
const { spawn } = await import('node:child_process');
const port = 3900 + Math.floor(Math.random() * 90);
const srv = spawn(process.execPath, ['server.js'], { cwd: new URL('..', import.meta.url).pathname, env: { ...process.env, PORT: String(port), ANTHROPIC_API_KEY: '', ANTHROPIC_AUTH_TOKEN: '' }, stdio: 'ignore' });
try {
  let up = false;
  for (let i = 0; i < 40 && !up; i++) { await new Promise((r) => setTimeout(r, 100)); up = await fetch(`http://127.0.0.1:${port}/api/health`).then((r) => r.ok).catch(() => false); }
  expect(up, 'serveur : ne démarre pas');
  const home = await fetch(`http://127.0.0.1:${port}/`);
  expect(home.headers.get('content-security-policy')?.includes("frame-ancestors 'none'") && home.headers.get('x-content-type-options') === 'nosniff', 'serveur : en-têtes de sécurité absents');
  expect((await fetch(`http://127.0.0.1:${port}/api/generate`)).status === 405, 'serveur : GET accepté sur /api/generate');
  const trav = await fetch(`http://127.0.0.1:${port}/..%2fserver.js`);
  expect(trav.status === 403 || trav.status === 404, 'serveur : sortie du dossier public possible');
  expect((await fetch(`http://127.0.0.1:${port}/js/core/ai-core.js`)).status === 404, 'serveur : module IA servi au navigateur');
} finally { srv.kill(); }

console.log(`\n${total} exercices testés — ${failures ? failures + ' ÉCHEC(S)' : 'tout est OK ✅'}`);
process.exit(failures ? 1 : 0);
