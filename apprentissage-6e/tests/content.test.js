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
  if (rel === './sw.js' || rel.startsWith('./parents/') || rel.endsWith('.d.ts')) continue;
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
const weeks = new Set(Array.from({ length: 30 }, (_, i) => missionOfWeek(`2026-W${String(i + 1).padStart(2, '0')}`).id));
if (weeks.size < 5) fail('missions : pas assez de variété d’une semaine à l’autre');
if (!MISSIONS.every((m) => m.target > 0 && typeof m.match === 'function')) fail('missions mal définies');
if (sha256('') !== 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855') fail('sha256 incorrect');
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
expect(ad1.record({ correct: false, attempt: 2 }) === null && ad1.level === 2, 'adaptatif : une seule erreur ne doit plus faire baisser le niveau');
expect(ad1.record({ correct: false, attempt: 2 }) === 'down' && ad1.level === 1, 'adaptatif : pas de descente après deux erreurs');
const ad2 = createAdaptive(3);
ad2.record({ correct: true, attempt: 2 });
expect(ad2.record({ correct: true, attempt: 2 }) === null, 'adaptatif : 2 réussites au 2e essai suffisent à baisser (trop facile)');
expect(ad2.record({ correct: true, attempt: 2 }) === 'down', 'adaptatif : 3 réussites au 2e essai sans effet');
{ const g = await import('../public/js/core/gamification.js'); expect(g.levelFromMastery(0) === 2 && g.levelFromMastery(60) === 3, 'difficulté : niveau de départ relevé'); }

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


// =====================================================================================
// 10) v3 : collège → lycée, formules, audio, graphe de connaissances, engagement
// =====================================================================================
const sp = await import('../public/js/core/speech.js');
const gr = await import('../public/js/core/graph.js');
const rw = await import('../public/js/core/rewards.js');
const { GRADES } = await import('../public/js/content/index.js');

// 10.1 Normalisation phonétique des formules
const say = (t) => sp.normalizeForSpeech(t);
const sayCases = [
  ['$x^2$', 'x au carré'], ['$\\frac{a}{b}$', 'a sur b'], ['$\\sqrt{x}$', 'racine carrée de x'], ['$\\sqrt[3]{8}$', 'racine cubique de 8'],
  ["$f'(x)$", 'f prime de x'], ['$u_{n+1}$', 'u indice n plus 1'], ['$\\Delta = b^2 - 4ac$', 'delta égale b au carré moins 4ac'],
  ['$x \\leq 3$', 'x inférieur ou égal à 3'], ['$\\lim_{x \\to +\\infty} f(x)$', 'limite quand x tend vers plus l\'infini'],
  ['$2{,}5 \\times 10^{-2}$', '2,5 fois 10 puissance moins 2'], ['$x \\in \\mathbb{R}$', 'x appartient à R'], ['**Gras** 20 %', 'Gras 20 pour cent'],
];
for (const [t, want] of sayCases) expect(say(t).includes(want), `audio : « ${t} » → « ${say(t)} » (attendu « ${want} »)`);
const chunks = sp.prepareSpeech(['Énoncé : résous $2x+3=7$. ' + 'Phrase longue, '.repeat(30) + 'fin.', 'Donc $x = 2$.']);
expect(chunks.length >= 4 && chunks.every((c) => c.length <= 180 && !/[$\\^_{}]/.test(c)), 'audio : découpage en phrases courtes sans symboles LaTeX');

// 10.2 Contenu : formules seulement dans les nouveaux chapitres, étapes de correction présentes
const NEW = ['m4-puissances', 'm4-equations', 'm4-pythagore', 'm3-fonctions', 'l2-fonctions-ref', 'l1-second-degre', 'l1-derivation', 'l1-suites', 'lt-limites'];
const rng10 = makeRng(7);
for (const ch of BUILTIN_CHAPTERS) {
  if (!ch.generators?.length) continue;
  for (let k = 0; k < 40; k++) {
    const ex = validateExercise(ch.generators[k % ch.generators.length](rng10, 1 + (k % 3)));
    if (!ex) continue;
    const txt = JSON.stringify([ex.question, ex.text, ex.statement, ex.choices, ex.explanation]);
    const dollars = (txt.match(/\$/g) || []).length;
    if (!NEW.includes(ch.id) && dollars) { fail(`symbole $ inattendu dans ${ch.id} : ${txt.slice(0, 120)}`); break; }
    if (NEW.includes(ch.id) && dollars % 2) { fail(`formule non fermée dans ${ch.id} : ${txt.slice(0, 160)}`); break; }
  }
}
for (const id of NEW) {
  const ch = BUILTIN_CHAPTERS.find((c) => c.id === id);
  expect(ch && ch.grade && ch.track && ch.prerequisites.length, `chapitre ${id} : classe / voie / prérequis manquants`);
  const withSteps = ch.generators.map((g) => validateExercise(g(makeRng(3), 2))).filter((e) => e?.steps?.length).length;
  expect(withSteps >= ch.generators.length - 1, `chapitre ${id} : correction étape par étape manquante`);
}
expect(GRADES.length === 7 && BUILTIN_CHAPTERS.some((c) => c.grade === 'Tle') && BUILTIN_CHAPTERS.some((c) => c.track === 'specialite'), 'niveaux collège → lycée incomplets');

// 10.3 Graphe de connaissances : prérequis valides, sans cycle, statuts et disposition
const ids10 = new Set(BUILTIN_CHAPTERS.map((c) => c.id));
for (const c of BUILTIN_CHAPTERS) for (const pre of c.prerequisites) {
  expect(ids10.has(pre), `graphe : prérequis inconnu ${c.id} → ${pre}`);
  const pc = BUILTIN_CHAPTERS.find((x) => x.id === pre);
  if (pc) expect(gr.gradeOrder(pc.grade) <= gr.gradeOrder(c.grade), `graphe : prérequis d’une classe supérieure ${c.id} → ${pre}`);
}
const visiting = new Set(), visited = new Set();
const dfs = (id) => { if (visiting.has(id)) return fail('graphe : cycle autour de ' + id); if (visited.has(id)) return; visiting.add(id); for (const p of BUILTIN_CHAPTERS.find((c) => c.id === id)?.prerequisites || []) dfs(p); visiting.delete(id); visited.add(id); };
BUILTIN_CHAPTERS.forEach((c) => dfs(c.id));
const mathsCh = BUILTIN_CHAPTERS.filter((c) => c.subject === 'maths');
const byId10 = new Map(mathsCh.map((c) => [c.id, c]));
const prog = {};
const progOf = (id) => prog[id];
expect(gr.nodeStatus(byId10.get('l1-derivation'), progOf, '1re', byId10).status === 'verrouille', 'graphe : dérivation verrouillée sans le second degré');
expect(gr.nodeStatus(byId10.get('l1-second-degre'), progOf, '1re', byId10).status === 'disponible', 'graphe : prérequis des classes précédentes présumés acquis');
prog['l1-second-degre'] = { attempts: 6, correct: 6, mastery: 85, errors: {} };
expect(gr.nodeStatus(byId10.get('l1-second-degre'), progOf, '1re', byId10).status === 'maitrise', 'graphe : notion maîtrisée');
expect(gr.nodeStatus(byId10.get('l1-derivation'), progOf, '1re', byId10).status === 'disponible', 'graphe : dérivation débloquée');
prog['m4-equations'] = { attempts: 5, correct: 1, mastery: 20, errors: {} };
expect(gr.nodeStatus(byId10.get('m3-fonctions'), progOf, '3e', byId10).missing.includes('m4-equations'), 'graphe : prérequis travaillé mais non acquis signalé');
const lay = gr.layoutGraph(mathsCh);
expect(lay.nodes.length === mathsCh.length && lay.edges.length > 10 && lay.bands.map((b) => b.grade).join() === '6e,5e,4e,3e,2nde,1re,Tle', 'graphe : disposition par classe');
const posOf = new Map(lay.nodes.map((n) => [n.id, n]));
expect(lay.edges.every((e) => posOf.get(e.from).x < posOf.get(e.to).x), 'graphe : les flèches vont toujours de gauche à droite');
expect(lay.nodes.every((a, i) => lay.nodes.every((b, j) => i === j || a.x !== b.x || Math.abs(a.y - b.y) >= a.h)), 'graphe : notions superposées');
expect(gr.nextSteps(mathsCh, progOf, '1re').some((c) => c.id === 'l1-derivation'), 'graphe : prochaine étape conseillée');

// 10.4 Série et gels de série
let sk = { count: 3, best: 3, last: '2026-12-01', freezes: 1, frozen: [] };
let r10 = rw.applyActivity(sk, '2026-12-03');
expect(r10.streak.count === 4 && r10.usedFreezes === 1 && r10.streak.freezes === 0 && r10.streak.frozen.includes('2026-12-02'), 'gel de série : un jour manqué protégé');
r10 = rw.applyActivity({ count: 5, best: 5, last: '2026-12-01', freezes: 1, frozen: [] }, '2026-12-04');
expect(r10.streak.count === 1 && r10.broken && r10.streak.freezes === 1, 'gel de série : 2 jours manqués avec 1 gel → série perdue (gel conservé)');
expect(rw.applyActivity(sk, '2026-12-02').streak.count === 4 && rw.applyActivity(sk, '2026-12-01').streak.count === 3, 'série : jour suivant / même jour');
expect(rw.displayedStreak({ count: 7, best: 7, last: '2026-12-01', freezes: 2, frozen: [] }, '2026-12-03').count === 7 && rw.displayedStreak({ count: 7, best: 7, last: '2026-12-01', freezes: 0, frozen: [] }, '2026-12-03').count === 0, 'série affichée avec / sans gel');

// 10.5 Quêtes
const qb = rw.questBoard('2026-12-01', '2026-W49');
expect(qb.daily.length === 3 && qb.weekly.length === 2 && JSON.stringify(qb) === JSON.stringify(rw.questBoard('2026-12-01', '2026-W49')), 'quêtes : tirage déterministe 3 + 2');
expect(rw.questBoard('2026-12-01', '2026-W49', qb) === qb || rw.questBoard('2026-12-01', '2026-W49', qb).daily === qb.daily, 'quêtes : conservées dans la journée');
expect(rw.questBoard('2026-12-02', '2026-W49', qb).weekly === qb.weekly && rw.questBoard('2026-12-02', '2026-W49', qb).daily !== qb.daily, 'quêtes : renouvelées chaque jour, hebdo conservées');
const sf = rw.questBoard('2026-12-01', '2026-W49').daily.find((q) => q.kind === 'sans-faute');
if (sf) {
  const b2 = { day: 'x', week: 'y', daily: [{ ...sf, progress: 0 }], weekly: [] };
  rw.advanceQuests(b2, { type: 'answer', correct: true, firstTry: false, subject: sf.subject });
  rw.advanceQuests(b2, { type: 'answer', correct: true, firstTry: true, subject: sf.subject === 'maths' ? 'francais' : 'maths' });
  expect(b2.daily[0].progress === 0, 'quêtes : « sans faute » ne compte que le 1er essai de la bonne matière');
  for (let i = 0; i < 3; i++) rw.advanceQuests(b2, { type: 'answer', correct: true, firstTry: true, subject: sf.subject });
  expect(b2.daily[0].progress === 3, 'quêtes : progression « sans faute »');
}
st.importData(JSON.stringify({ app: 'apprentissage-6e', progression: { version: 2, profile: { name: 'Léa' }, xp: 0 } }));
const q0 = st.quests().daily[0];
q0.progress = q0.target;
const xBefore = st.getState().xp, cBefore = st.getState().coins;
const claimed = st.claimQuest(q0.id);
expect(claimed && st.getState().coins === cBefore + q0.reward.coins && st.getState().xp === xBefore + q0.reward.xp && st.claimQuest(q0.id) === null, 'quêtes : récompense réclamée une seule fois');

// 10.6 Pièces, boutique, avatar
expect(st.getState().version === 3 && st.getState().coins >= 100 && st.getState().streak.freezes === 1, 'migration v3 : cadeau de bienvenue');
const coins0 = st.getState().coins;
st.recordAnswer({ chapterId: 'math-calcul', exercise: { ...goodQcm, question: 'Q pièces' }, attempt: 1, correct: true, score: 1, subject: 'maths' });
expect(st.getState().coins === coins0 + 2, 'pièces : +2 pour une bonne réponse du premier coup');
expect(!st.buyItem('acc-couronne').ok, 'boutique : niveau insuffisant refusé');
st.getState().coins = 100;
expect(st.buyItem('acc-casquette').ok && st.getState().coins === 40 && st.getState().inventory.includes('acc-casquette'), 'boutique : achat');
expect(!st.buyItem('acc-casquette').ok, 'boutique : pas de double achat');
expect(!st.buyItem('acc-chapeau').ok, 'boutique : pièces insuffisantes refusé');
expect(st.equipItem('acc-casquette') && st.getState().avatar.equipped.accessoire === 'acc-casquette' && !st.equipItem('acc-couronne'), 'avatar : équiper un objet possédé seulement');
expect(rw.SHOP.every((i) => i.price >= 0 && i.level >= 1) && new Set(rw.SHOP.map((i) => i.id)).size === rw.SHOP.length, 'boutique : catalogue cohérent');

// 10.7 Ligues simulées
const lb1 = rw.leaderboard('2026-W49', 2, { name: 'Moi', avatar: '🦊', xp: 0 }, 0.5);
const lb2 = rw.leaderboard('2026-W49', 2, { name: 'Moi', avatar: '🦊', xp: 0 }, 0.5);
expect(lb1.length === 10 && JSON.stringify(lb1) === JSON.stringify(lb2) && lb1.filter((e) => e.me).length === 1, 'ligue : classement stable de 10 joueurs');
const late = rw.leaderboard('2026-W49', 2, { name: 'Moi', avatar: '🦊', xp: 0 }, 1);
expect(late.filter((e) => !e.me).reduce((a, e) => a + e.xp, 0) >= lb1.filter((e) => !e.me).reduce((a, e) => a + e.xp, 0), 'ligue : les adversaires progressent dans la semaine');
const up = rw.settleLeague({ tier: 1, week: '2026-W48' }, '2026-W49', () => 99999, { name: 'Moi', avatar: '🦊' });
const down = rw.settleLeague({ tier: 1, week: '2026-W48' }, '2026-W49', () => 0, { name: 'Moi', avatar: '🦊' });
expect(up.tier === 2 && up.lastResult === 'promu' && down.tier === 0 && down.lastResult === 'relegue', 'ligue : promotion et relégation');
expect(rw.settleLeague({ tier: 3, week: '2026-W49' }, '2026-W49', () => 0, { name: 'M', avatar: '🦊' }).tier === 3, 'ligue : pas de changement en cours de semaine');

// 11. Icônes 3D : chaque icône du catalogue a son fichier, chaque correspondance pointe vers le catalogue
{
  const src = fs.readFileSync(new URL('../public/js/ui/icons3d.js', import.meta.url), 'utf8');
  const block = (name) => src.slice(src.indexOf(`const ${name} = {`), src.indexOf('};', src.indexOf(`const ${name} = {`)));
  const keys = [...block('ICONS').matchAll(/'([a-z0-9-]+)': \[/g)].map((m) => m[1]);
  const dir = new URL('../public/img/icons3d/', import.meta.url);
  expect(keys.length >= 30 && keys.every((k) => fs.existsSync(new URL(k + '.webp', dir))), `icônes 3D : ${keys.length} fichiers présents`);
  const targets = [...block('BY_EMOJI').matchAll(/: '([a-z0-9-]+)'/g), ...block('SUBJECT_ICON').matchAll(/: '([a-z0-9-]+)'/g)].map((m) => m[1]);
  expect(targets.length > 40 && targets.every((t) => keys.includes(t)), 'icônes 3D : correspondances emoji/matière valides');
  const sw = fs.readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
  expect(keys.every((k) => sw.includes(`img/icons3d/${k}.webp`)), 'icônes 3D : disponibles hors ligne (service worker)');
}

// 12. Avatars 3D : portraits présents, valeurs sûres, enregistrement dans le profil
{
  const av = await import('../public/js/content/avatars.js');
  expect(av.PORTRAIT_KEYS.length >= 40 && new Set(av.PORTRAIT_KEYS).size === av.PORTRAIT_KEYS.length, `avatars : ${av.PORTRAIT_KEYS.length} portraits, clés uniques`);
  expect(av.AVATARS.every((a) => a.src === `assets/avatars/${a.category}/${a.id}.webp` && fs.existsSync(new URL('../public/' + a.src, import.meta.url))), 'avatars : chaque portrait a son image');
  const sw = fs.readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
  expect(av.AVATARS.every((a) => sw.includes(a.src)), 'avatars : disponibles hors ligne');
  expect(av.sanitizeAvatar('p:renard') === 'p:renard' && av.sanitizeAvatar('p:inconnu') === '🦊' && av.sanitizeAvatar('p:../x') === '🦊' && av.sanitizeAvatar('🐉') === '🐉' && av.sanitizeAvatar('<img src=x>') === '🦊', 'avatars : valeurs inconnues ou dangereuses refusées');
  expect(av.avatarName('p:einstein') === 'Albert Einstein' && av.avatarCollection('p:panda') === 'animaux' && av.avatarCollection('🦊') === 'emoji', 'avatars : nom et collection');
  const cats = new Set(av.AVATAR_CATEGORIES.map((c) => c.id));
  expect(['portraits', 'animaux', 'super-heros', 'football', 'histoire-sciences', 'concepts', 'pop-culture'].every((c) => cats.has(c) && av.AVATARS.some((a) => a.category === c)), 'avatars : 7 catégories remplies');
  expect(av.AVATARS.every((a) => a.id && a.label && cats.has(a.category) && Array.isArray(a.roles) && a.roles.every((r) => r === 'eleve' || r === 'parent')), 'avatars : métadonnées complètes (id, label, category, src, roles)');
  expect(av.featuredFor('eleve').length >= 8 && av.featuredFor('parent').length >= 8 && av.isPortrait(av.DEFAULT_AVATARS.eleve) && av.isPortrait(av.DEFAULT_AVATARS.parent), 'avatars : suggestions et avatar par défaut pour élève et parent');
  expect(av.searchAvatars('einstein')[0]?.id === 'einstein' && av.searchAvatars('heros').some((a) => a.category === 'super-heros') && av.searchAvatars('zzz').length === 0, 'avatars : recherche sans accents');
  expect(av.sanitizeAvatar('p:foot-coach') === 'p:foot-coach', 'avatars : catégorie football disponible');
  st.setProfile({ avatar: 'p:panda' });
  expect(st.getState().profile.avatar === 'p:panda' && st.getState().avatar.base === 'p:panda', 'avatars : portrait enregistré (profil + avatar affiché)');
  st.setProfile({ avatar: 'p:nimporte-quoi' });
  expect(st.getState().profile.avatar === 'p:panda', 'avatars : portrait inconnu ignoré');
  const lb = rw.leaderboard('2026-W49', 2, { name: 'Moi', avatar: 'p:renard', xp: 0 }, 0.5);
  expect(lb.filter((e) => !e.me).every((e) => av.isPortrait(e.avatar)), 'ligue : joueurs simulés avec avatars 3D');
}

// 13. Créateur d'avatar : code compact, diversité des traits, achats en pièces, enregistrement
{
  const ab = await import('../public/js/content/avatar-builder.js');
  const av = await import('../public/js/content/avatars.js');
  const field = (id) => ab.FIELDS.find((f) => f.id === id);
  expect(field('skin').options.length >= 12 && field('hair').options.length >= 15 && field('eyes').options.length >= 5 && field('eyeColor').options.length >= 6, 'créateur : grande diversité de traits (teints, coiffures, yeux)');
  expect(['afro', 'tresses', 'locs', 'macarons', 'nattes-collees', 'long-lisse'].every((h) => field('hair').options.some((o) => o.id === h)) && ['foulard', 'turban'].every((h) => ab.optionCost('headwear', h).price === 0), 'créateur : coiffures variées, foulard et turban gratuits');
  expect(ab.FIELDS.filter((f) => ['visage'].includes(f.group)).every((f) => f.options.every((o) => !o.price)) && field('skin').options.every((o) => !o.price), 'créateur : traits physiques toujours gratuits');
  expect(ab.FIELDS.every((f) => f.options.length <= 36), 'créateur : chaque réglage tient dans un caractère base 36');
  const rnd = makeRng(7);
  let roundtrip = true;
  for (let i = 0; i < 300; i++) { const c = ab.randomConfig(rnd); const code = ab.encodeConfig(c); if (!ab.CODE_RE.test(code) || JSON.stringify(ab.decodeConfig(code)) !== JSON.stringify(ab.normalizeConfig(c))) roundtrip = false; }
  expect(roundtrip, 'créateur : codage/décodage sans perte (300 avatars aléatoires)');
  expect(ab.decodeConfig('c:<script>') === null && ab.decodeConfig('p:renard') === null && ab.normalizeConfig({ skin: 'xxx', hair: 'afro' }).skin === ab.DEFAULT_CONFIG.skin, 'créateur : codes et options invalides refusés');
  expect(ab.missingItems(ab.randomConfig(makeRng(3)), []).length === 0, 'créateur : un avatar aléatoire n’utilise que des options gratuites');
  const code = ab.encodeConfig({ ...ab.DEFAULT_CONFIG, hair: 'locs' });
  expect(av.sanitizeAvatar(code) === code && av.isPortrait(code) && av.avatarName(code) === 'Mon avatar personnalisé', 'créateur : avatar personnalisé accepté comme avatar du profil');
  // Achats et enregistrement
  const g = st.getState();
  const wanted = { ...ab.DEFAULT_CONFIG, outfit: 'jean', glasses: 'soleil' }; // 80 + 60 pièces, niveau 1
  g.coins = 100;
  expect(!st.buyAvatarItems(wanted).ok && g.coins === 100, 'créateur : achat refusé si pièces insuffisantes');
  expect(!st.saveCustomAvatar(wanted).ok, 'créateur : impossible d’enregistrer des équipements non achetés');
  g.coins = 200;
  const r = st.buyAvatarItems(wanted);
  expect(r.ok && r.spent === 140 && g.coins === 60 && g.inventory.includes('ab-outfit-jean') && g.inventory.includes('ab-glasses-soleil'), 'créateur : achat groupé des équipements');
  expect(st.saveCustomAvatar(wanted).ok && g.profile.avatar === ab.encodeConfig(wanted) && g.avatar.base === g.profile.avatar && g.avatarConfig.outfit === 'jean', 'créateur : avatar enregistré sur le profil');
  expect(!st.buyAvatarItems({ ...wanted, headwear: 'couronne' }).ok, 'créateur : objets de haut niveau verrouillés');
  const lb = rw.leaderboard('2026-W50', 1, { name: 'Moi', avatar: code, xp: 0 }, 0.5);
  expect(lb.some((e) => !e.me && ab.isCustomRef(e.avatar)), 'ligue : joueurs simulés avec avatars créés');
}

// 14. Civisme, jetons et distinctions
{
  const civ = await import('../public/js/content/civisme/index.js');
  const wallet = await import('../public/js/core/wallet.js');
  const ab = await import('../public/js/content/avatar-builder.js');
  const gam = await import('../public/js/core/gamification.js');
  const { SUBJECTS } = await import('../public/js/content/index.js');
  expect(SUBJECTS.some((x) => x.id === 'civisme' && x.chapters.length === 6) && civ.CIVISME_IDS.length === gam.CIVIC_TOTAL, 'civisme : matière et 6 modules');
  const themes = civ.CIVISME_CHAPTERS.map((c) => c.domain);
  expect(['Vivre ensemble', 'Valeurs de la République', 'Respect et diversité', 'Relations et communication'].every((d) => themes.includes(d)), 'civisme : les 4 thèmes demandés sont couverts');
  let situations = 0;
  for (const c of civ.CIVISME_CHAPTERS) {
    const r = makeRng(11);
    for (let i = 0; i < 200; i++) { const ex = c.generators[Math.floor(r() * c.generators.length)](r, 3); if (ex.notion === 'Mise en situation') situations++; }
    expect(c.lesson.rules.length >= 3 && c.lesson.pitfalls.length >= 2, `civisme : leçon complète (${c.id})`);
  }
  expect(situations > 100, 'civisme : des mises en situation dans chaque module');
  const allText = JSON.stringify(civ.CIVISME_CHAPTERS.map((c) => c.lesson));
  expect(allText.includes('3018') && allText.includes('119') && allText.includes('adulte de confiance'), 'civisme : ressources d’aide (3018, 119, adulte de confiance)');
  // Règles de gains
  expect(wallet.isModuleValidated(4, 5) && !wallet.isModuleValidated(3, 5) && !wallet.isModuleValidated(2, 2), 'jetons : validation à 80 % sur au moins 5 questions');
  const r1 = wallet.seriesReward({ score: 5, total: 5, validates: true });
  const r2 = wallet.seriesReward({ score: 5, total: 5, validates: true, alreadyValidated: true });
  expect(r1.coins === 15 + 25 && r1.firstValidation && r2.coins === 15 + 5 && !r2.firstValidation && wallet.seriesReward({ score: 9, total: 10, timed: true }).coins === 0, 'jetons : récompenses de validation de module');
  // Parcours : réussir des modules de Civisme → pièces, distinctions, objet d'avatar débloqué
  const g = st.getState();
  g.badges = g.badges.filter((b) => !b.startsWith('civisme')); g.validatedModules = [];
  const coins0 = g.coins;
  const res = st.finishSeries({ chapterId: 'civ-regles', subject: 'civisme', score: 8, total: 10 });
  expect(res.validation.firstValidation && g.coins === coins0 + 5 + 25 && g.validatedModules.includes('civ-regles') && g.badges.includes('civisme-premier'), 'civisme : module validé → pièces et distinction « Citoyen en herbe »');
  const res2 = st.finishSeries({ chapterId: 'civ-regles', subject: 'civisme', score: 8, total: 10 });
  expect(res2.validation.validated && !res2.validation.firstValidation && g.validatedModules.length === 1, 'civisme : revalidation sans doublon');
  expect(!st.finishSeries({ chapterId: 'math-calcul', subject: 'maths', score: 10, total: 10 }).validation.validated, 'jetons : la validation de module concerne le Civisme');
  const withRibbon = { ...ab.DEFAULT_CONFIG, neck: 'ruban' };
  expect(!st.buyAvatarItems(withRibbon).ok && !st.saveCustomAvatar(withRibbon).ok, 'distinctions : le ruban ne s’achète pas');
  for (const id of ['civ-valeurs', 'civ-diversite']) st.finishSeries({ chapterId: id, subject: 'civisme', score: 5, total: 5 });
  expect(g.badges.includes('civisme-mediateur') && st.saveCustomAvatar(withRibbon).ok, 'distinctions : « Médiateur » débloque le ruban du respect');
  expect(ab.missingItems(ab.randomConfig(makeRng(5)), [], []).length === 0, 'distinctions : jamais tirées au hasard');
  st.recordAnswer({ chapterId: 'civ-regles', exercise: { type: 'qcm', notion: 'Mise en situation', question: 'S', choices: ['a', 'b'], answer: 0 }, attempt: 1, correct: true, score: 1, subject: 'civisme' });
  expect((g.stats.situations || 0) >= 1, 'civisme : mises en situation comptées');
  // Sobriété des données : rien de plus que des identifiants de modules
  expect(g.validatedModules.every((id) => /^civ-[a-z]+$/.test(id)) && !('birthDate' in g.profile) && !('lastName' in g.profile), 'données : minimisation (ids de modules seulement, pas d’identité)');
}

// 15. Arcade des matières : sélection par classe, difficulté, récompenses, progression
{
  const ar = await import('../public/js/core/arcade.js');
  const { SUBJECTS } = await import('../public/js/content/index.js');
  const all = SUBJECTS.flatMap((x) => x.chapters);
  const grades = ['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'];
  expect(grades.every((g) => ar.arcadeChapters(all, { grade: g }).length > 0), 'arcade : des jeux pour chaque classe, de la 6e à la Terminale');
  expect(SUBJECTS.every((x) => ar.arcadeChapters(all, { subject: x.id, grade: '3e' }).length > 0), 'arcade : toutes les matières couvertes');
  const tle = ar.arcadeChapters(all, { subject: 'maths', grade: 'Tle' });
  expect(tle.filter((c) => c.grade === 'Tle').length > tle.filter((c) => c.grade === '6e').length, 'arcade : la classe de l’élève est privilégiée');
  // Chaque matière fournit des questions rapides (QCM / vrai-faux) et des cartes à trier.
  for (const x of SUBJECTS) {
    const types = new Set(); const r = makeRng(9);
    for (const c of x.chapters.filter((c) => c.generators?.length)) for (let i = 0; i < 40; i++) { try { types.add(c.generators[Math.floor(r() * c.generators.length)](r, 2).type); } catch { /* */ } }
    expect(types.has('qcm') || types.has('vraifaux'), `arcade : questions rapides disponibles en ${x.name}`);
  }
  expect(ar.cycleOf('3e') === 'college' && ar.cycleOf('2nde') === 'lycee', 'arcade : cycles collège / lycée');
  expect(ar.ARCADE_GAMES.filter((g) => g.cycle === 'college').length >= 2 && ar.ARCADE_GAMES.filter((g) => g.cycle === 'lycee').length >= 3, 'arcade : formats dynamiques au collège, problèmes et analyse au lycée');
  expect(ar.startLevel([10, 20], { grade: '6e', game: 'quiz' }) === 2 && ar.startLevel([90], { grade: '6e' }) === 3 && ar.startLevel([0], { grade: '1re', game: 'escape' }) === 2 && ar.startLevel([60], { grade: '1re', game: 'quiz' }) === 3, 'arcade : niveau de départ adapté (et plus exigeant au lycée pour l’analyse)');
  expect(ar.comboMultiplier(0) === 1 && ar.comboMultiplier(3) === 2 && ar.comboMultiplier(6) === 3, 'arcade : combos');
  expect(ar.arcadeReward({ game: 'quiz', good: 100 }) === 20 && ar.arcadeReward({ game: 'quiz', good: 10, level: 3 }) === 8 && ar.arcadeReward({ game: 'escape', rooms: 3, won: true }) === 36 && ar.arcadeReward({ game: 'labo', curves: 5, firstTry: 5 }) === 20, 'arcade : pièces plafonnées et bonus de niveau');
  const rp = makeRng(4); let okP = true;
  for (let i = 0; i < 200; i++) { const t = ar.targetParabola(rp, 1 + (i % 3)); if (!ar.aValues(1 + (i % 3)).includes(t.a) || Math.abs(t.alpha) > 4 || Math.abs(t.beta) > 5) okP = false; }
  expect(okP && ar.compareParabola({ a: 1, alpha: 2, beta: -1 }, { a: 1, alpha: 2, beta: -1 }).ok && !ar.compareParabola({ a: -1, alpha: 2, beta: -1 }, { a: 1, alpha: 2, beta: -1 }).a, 'labo : paraboles cibles et comparaison');
  expect(ar.formatParabola({ a: 2, alpha: 3, beta: -1 }) === '2(x − 3)² − 1' && ar.formatParabola({ a: -1, alpha: -2, beta: 0 }) === '−(x + 2)²' && ar.parabola({ a: 2, alpha: 3, beta: -1 }, 4) === 1, 'labo : écriture et calcul de la forme canonique');
  // Partie : progression, pièces, badges
  const g = st.getState();
  const c0 = g.coins;
  st.recordAnswer({ chapterId: 'math-calcul', exercise: { type: 'qcm', question: 'Arcade ?', choices: ['a', 'b'], answer: 0 }, attempt: 1, correct: true, score: 1, subject: 'maths', source: 'arcade' });
  expect(g.coins === c0 && st.notion('math-calcul').attempts > 0, 'arcade : réponse comptée dans la progression (pièces données en fin de partie)');
  const res = st.finishArcade({ game: 'quiz', score: 16, coins: 12, best: { arcadeQuizBest: 16 }, bit: ar.gameBit('quiz') });
  expect(g.coins === c0 + 12 && g.stats.arcadeQuizBest === 16 && g.stats.arcadeGames >= 1 && res.badges.some((b) => b.id === 'arcade-eclair'), 'arcade : fin de partie → pièces, record et badge « Réflexe éclair »');
  for (const id of ['tri', 'escape', 'detective', 'labo']) st.finishArcade({ game: id, score: 1, coins: 0, bit: ar.gameBit(id), stats: id === 'escape' ? { arcadeEscapes: 1 } : {} });
  expect(g.badges.includes('arcade-tous') && g.badges.includes('arcade-escape'), 'arcade : badges « Pilier de l’arcade » et « Évadé du labo »');
}

// 16. Lycée : physique-chimie, SVT, histoire — exactitude des calculs générés
{
  const { SUBJECTS } = await import('../public/js/content/index.js');
  const ar = await import('../public/js/core/arcade.js');
  const by = (id) => SUBJECTS.find((x) => x.id === id);
  expect(by('physique-chimie')?.chapters.length >= 12 && by('svt')?.chapters.length >= 12, 'physique-chimie et SVT : au moins 12 chapitres chacune');
  for (const id of ['physique-chimie', 'svt']) {
    const grades = new Set(by(id).chapters.map((c) => c.grade));
    expect(['6e', '5e', '4e', '3e', '2nde', '1re', 'Tle'].every((g) => grades.has(g)), `${id} : chapitres de la 6e à la Terminale`);
  }
  const hist = by('histoire-geo').chapters.filter((c) => ['2nde', '1re', 'Tle'].includes(c.grade));
  expect(hist.length === 5, 'lycée : 5 chapitres d’histoire (2nde → Terminale)');
  for (const g of ['2nde', '1re', 'Tle']) expect(['physique-chimie', 'svt', 'histoire-geo'].every((sid) => by(sid).chapters.some((c) => c.grade === g)), `lycée : chaque matière a un chapitre en ${g}`);
  const chap = (id) => SUBJECTS.flatMap((x) => x.chapters).find((c) => c.id === id);
  const num = (s) => Number(String(s).replace(',', '.').replace(/\s/g, ''));
  const r = makeRng(21);
  let ok = true;
  for (let i = 0; i < 300; i++) {
    // Atome : N = A − Z, électrons = Z
    const ex = chap('pc-matiere').generators[0](r, 1 + (i % 3));
    const Z = num(/Z = (\d+)/.exec(ex.question)[1]), A = num(/A = (\d+)/.exec(ex.question)[1]), v = num(ex.answers[0][0]);
    if (/neutrons/.test(ex.text) && v !== A - Z) ok = false;
    if (/électrons/.test(ex.text) && v !== Z) ok = false;
    if (/nucléons/.test(ex.text) && v !== A) ok = false;
  }
  expect(ok, 'physique : nombres de neutrons, électrons et nucléons exacts');
  let okMole = true;
  for (let i = 0; i < 300; i++) {
    const ex = chap('pc-matiere').generators[1](r, 1 + (i % 3));
    const m = num(/masse m = ([\d,]+) g/.exec(ex.question)?.[1] ?? NaN), M = num(/M = ([\d,]+) g\/mol/.exec(ex.question)[1]), v = num(ex.answers[0][0]);
    if (ex.text.startsWith('n') && Math.abs(v - m / M) > 1e-6) okMole = false;
  }
  expect(okMole, 'physique : quantité de matière n = m / M exacte');
  let okAdn = true;
  for (let i = 0; i < 200; i++) {
    const ex = chap('svt-genetique').generators[0](r, 1 + (i % 3));
    const brin = /: ([ATCG]+)$/.exec(ex.question)[1], comp = ex.answers[0][0];
    if ([...brin].some((b, k) => ({ A: 'T', T: 'A', C: 'G', G: 'C' })[b] !== comp[k])) okAdn = false;
  }
  expect(okAdn, 'SVT : brin complémentaire exact (A–T, C–G)');
  let okFrise = true;
  for (const id of ['hg-renaissance', 'hg-revolution', 'hg-guerre14', 'hg-guerre39', 'hg-guerre-froide']) {
    for (let i = 0; i < 50; i++) { const ex = chap(id).generators[1](r, 2); if (ex.type !== 'ordre' || new Set(ex.items).size !== ex.items.length || ex.items.length < 4) okFrise = false; }
  }
  expect(okFrise, 'histoire : frises chronologiques sans doublon');
  expect(['physique-chimie', 'svt', 'histoire-geo'].every((sid) => ar.arcadeChapters(SUBJECTS.flatMap((x) => x.chapters), { subject: sid, grade: 'Tle' }).some((c) => c.grade === 'Tle')), 'arcade : chapitres de Terminale en physique, SVT et histoire');
}

// 17. Figures : toute question qui parle d'une figure en fournit une, et l'arcade les affiche
{
  const { SUBJECTS } = await import('../public/js/content/index.js');
  const RX = /ces deux droites|cet angle|ci-dessous|cette figure|sur la figure|ce triangle|ce rectangle|ce cercle/i;
  const r = makeRng(17); const missing = new Set();
  for (const sub of SUBJECTS) for (const c of sub.chapters) for (const g of c.generators || []) for (let i = 0; i < 40; i++) {
    let ex; try { ex = g(r, 1 + (i % 3)); } catch { continue; }
    const txt = [ex.question, ex.text].filter(Boolean).join(' ');
    if (RX.test(txt) && !ex.figure) missing.add(`${c.id} : ${txt.slice(0, 60)}`);
  }
  expect(!missing.size, `figures : aucune question ne renvoie à une figure absente ${[...missing].slice(0, 3).join(' | ')}`);
  const arcadeSrc = fs.readFileSync(new URL('../public/js/ui/arcade.js', import.meta.url), 'utf8');
  expect((arcadeSrc.match(/fig\((?:ex|it\.ex)\)/g) || []).length >= 4 && arcadeSrc.includes("renderFigure"), 'figures : affichées dans les 4 jeux à exercices de l’arcade');
}

// 18. Variété : pas de doublon dans une série, rotation complète avant de revoir une question
{
  const V = await import('../public/js/core/variety.js');
  const G = await import('../public/js/core/generator.js');
  V.resetVariety();
  const q = { type: 'qcm', question: 'Capitale ?', choices: ['Paris', 'Lyon', 'Nice'], answer: 0 };
  expect(V.topicKey(q) === V.topicKey({ ...q, choices: ['Nice', 'Paris', 'Lyon'], answer: 1 }) && V.topicKey(q) !== V.topicKey({ ...q, question: 'Autre ?' }), 'variété : même question reconnue quel que soit l’ordre des choix');
  let dupInSeries = 0, firstRepeat = Infinity;
  for (const id of ['svt-biodiversite', 'civ-harcelement', 'hg-prehistoire', 'math-calcul', 'conj-present']) {
    const ch = G.getChapter(id); const all = new Set(); let n = 0;
    for (let k = 0; k < 3; k++) {
      const keys = new Set();
      for (const ex of G.buildSeries(ch, { count: 8 })) { const key = V.topicKey(ex); n++; if (keys.has(key)) dupInSeries++; keys.add(key); if (all.has(key)) firstRepeat = Math.min(firstRepeat, n); all.add(key); }
    }
  }
  expect(dupInSeries === 0, 'variété : aucune question en double dans une même série');
  expect(firstRepeat > 16, `variété : au moins 2 séries complètes sans revoir une question (1re répétition : ${firstRepeat})`);
  const { EXTRA_BANKS } = await import('../public/js/content/banques-plus/index.js');
  expect(Object.keys(EXTRA_BANKS).length >= 20 && Object.values(EXTRA_BANKS).every((b) => b.qcm.length >= 5 && b.vf.length >= 3), 'variété : questions supplémentaires pour les chapitres les plus courts');
}

// 19. Objectif du jour : au moins 8/20 de moyenne dans chaque matière travaillée + Culture générale
{
  const dg = await import('../public/js/core/daily-goal.js');
  const { SUBJECTS } = await import('../public/js/content/index.js');
  expect(dg.answerPoints({ correct: true, attempt: 1 }) === 20 && dg.answerPoints({ correct: true, attempt: 2 }) === 12 && dg.answerPoints({ correct: false, score: 1 }) < 8, 'objectif : barème des réponses');
  let sub = {};
  for (let i = 0; i < 3; i++) sub = dg.addAnswer(sub, 'maths', 20);
  sub = dg.addAnswer(sub, 'anglais', 20); sub = dg.addAnswer(sub, 'anglais', 0); sub = dg.addAnswer(sub, 'anglais', 0);
  let st = dg.dailyGoalStatus({ xp: 100, subjects: sub }, 60);
  expect(!st.reached && st.failing.length === 1 && st.failing[0].id === 'anglais' && st.failing[0].note === 6.7, 'objectif : bloqué par une matière sous 8/20 (anglais 6,7)');
  sub = dg.addAnswer(sub, 'anglais', 20);
  st = dg.dailyGoalStatus({ xp: 100, subjects: sub }, 60);
  expect(st.reached && !st.failing.length, 'objectif : atteint quand toutes les matières sont à 8/20 ou plus');
  expect(!dg.dailyGoalStatus({ xp: 10, subjects: sub }, 60).reached, 'objectif : XP toujours nécessaire');
  expect(dg.noteLabel(7.5) === '7,5/20', 'objectif : note au format français');
  const cg = SUBJECTS.find((x) => x.id === 'culture');
  expect(cg && cg.chapters.length >= 6 && cg.chapters.every((c) => c.subject === 'culture' && c.lesson.rules.length >= 3), 'culture générale : matière et 6 chapitres avec leçon');
  // 20. Physique-chimie enrichie et questions « expert » (exigence relevée)
  {
    const pcs = BUILTIN_CHAPTERS.filter((c) => c.subject === 'physique-chimie');
    expect(pcs.every((c) => c.lesson.rules.length >= 5 && c.lesson.pitfalls.length >= 4 && c.generators.length >= 8), 'physique-chimie : leçons enrichies et exercices supplémentaires dans chaque chapitre');
    const { EXPERT_BANKS } = await import('../public/js/content/banques-plus/index.js');
    const ids = new Set(BUILTIN_CHAPTERS.map((c) => c.id));
    expect(Object.keys(EXPERT_BANKS).length >= 60 && Object.keys(EXPERT_BANKS).every((k) => ids.has(k)), 'expert : banques présentes et rattachées à des chapitres existants');
    const subjectsCovered = new Set(BUILTIN_CHAPTERS.filter((c) => EXPERT_BANKS[c.id]).map((c) => c.subject));
    expect(['francais', 'maths', 'sciences', 'histoire-geo', 'anglais', 'svt', 'civisme', 'culture'].every((s) => subjectsCovered.has(s)), 'expert : toutes les matières couvertes');
  }
}

console.log(`\n${total} exercices testés — ${failures ? failures + ' ÉCHEC(S)' : 'tout est OK ✅'}`);
process.exit(failures ? 1 : 0);
