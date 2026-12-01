// 🕹️ Arcade des matières : mini-jeux construits sur les générateurs d'exercices de toutes les matières.
// Collège : Quiz éclair, Tri express. Lycée : Escape game, Détective de l'erreur, Labo des courbes.
// Chaque réponse est enregistrée dans la progression (maîtrise, « À revoir », suivi parents) ;
// la fin de partie donne des pièces (plafonnées), de l'XP, des records et des badges.
import { h, md, mount, clear, toast, confetti } from './dom.js';
import { ico } from './icons3d.js';
import { getState, notion, recordAnswer, finishArcade, setSetting, record } from '../core/state.js';
import { allChapters } from '../core/generator.js';
import { validateExercise, checkAnswer, describeAnswer } from '../core/exercise.js';
import { createAdaptive } from '../core/adaptive.js';
import { makeRng, pick, shuffle } from '../core/utils.js';
import { SUBJECTS, gradeInfo } from '../content/index.js';
import { BADGES } from '../core/gamification.js';
import { badgeView } from '../core/theme.js';
import {
  ARCADE_GAMES, gameById, gameBit, arcadeChapters, arcadeSubjects, startLevel, cycleOf, comboMultiplier, arcadeReward,
  aValues, targetParabola, parabola, compareParabola, formatParabola,
} from '../core/arcade.js';
import { exerciseWidget } from './player.js';
import { pickFresh } from '../core/variety.js';
import { renderFigure } from './figure.js';

/** Figure de l'exercice (angle, droites, fraction…), indispensable quand la question y fait référence. */
const fig = (ex) => (ex.figure ? renderFigure(ex.figure) : null);

const rng = makeRng(Date.now() ^ 0xa4cade);
const stars = (l) => '★'.repeat(l) + '☆'.repeat(3 - l);
const grade = () => getState().profile.grade || '6e';
const subjectPref = () => getState().settings.arcadeSubject || 'tout';
const alive = (el) => document.body.contains(el);

/** Tire un exercice d'un type voulu dans les chapitres de la matière (niveau donné). */
const usedInGame = new Set(); // empreintes déjà posées dans la partie en cours
function draw(chapters, level, types) {
  // Question fraîche : jamais vue, sinon la plus anciennement vue (mémoire partagée avec les séries).
  const c = pickFresh(() => {
    const ch = pick(rng, chapters);
    const gen = pick(rng, ch.generators);
    let ex = null;
    try { ex = validateExercise(gen(rng, level)); } catch { ex = null; }
    return ex && types.includes(ex.type) ? { ex, chapterId: ch.id, ch } : null;
  }, { exclude: usedInGame, tries: 40 });
  if (!c) return null;
  usedInGame.add(c.key);
  return { ch: c.ch, ex: c.ex };
}
/** Nouvelle partie : on peut de nouveau tirer toutes les questions (la mémoire longue reste active). */
const newGame = () => usedInGame.clear();
const startFor = (chapters, game) => startLevel([...new Set(chapters)].map((c) => notion(c.id).mastery || 0), { grade: grade(), game });
const recordIt = (ch, ex, correct) => recordAnswer({ chapterId: ch.id, exercise: ex, attempt: 1, correct, score: correct ? 1 : 0, subject: ch.subject, source: 'arcade' });

/** Écran de fin commun. */
function endScreen(stage, { game, emoji, title, lines, coins, result, replay }) {
  const badges = (result.badges || []).map(badgeView);
  if (result.isRecord || badges.length) confetti();
  mount(stage, h('article.card.end.arcade-end',
    ico(emoji, 'hero'),
    h('h2', title),
    ...lines.map((l) => h('p.big-score', l)),
    result.isRecord ? h('div.banner.goal', `🏅 Nouveau record : ${result.best}`) : result.best ? h('p.muted', `Ton record : ${result.best}`) : null,
    h('p.xp-total', `+${coins} 🪙 pièces`),
    badges.length ? h('div.new-badges', h('h3', 'Nouveaux badges'), badges.map((b) => h('div.badge.unlocked', ico(b.emoji), h('strong', b.name), h('small', b.desc)))) : null,
    h('div.actions.center',
      h('button.btn.primary.big', { type: 'button', onclick: replay }, '🔄 Rejouer'),
      h('a.btn.secondary', { href: '#/arcade' }, '🕹️ Autres jeux'),
      h('a.btn.ghost', { href: '#/progression' }, '📈 Ma progression'))));
}
function head(game, extra = []) {
  const g = gameById(game);
  return h('div.arcade-head', h('a.back', { href: '#/arcade' }, '← Arcade'), h('h1.page-title', `${g.emoji} ${g.title}`), ...extra);
}
function noContent(app, game) {
  mount(app, head(game), h('section.card.empty', h('p', 'Pas encore d’exercices compatibles pour cette matière. Choisis « Toutes les matières » dans l’arcade.'), h('a.btn.primary', { href: '#/arcade' }, 'Retour')));
}

// ─── Accueil de l'arcade ───────────────────────────────────────────────────────
export function viewArcade(app) {
  const s = getState();
  const cyc = cycleOf(grade());
  const subs = arcadeSubjects(SUBJECTS, grade());
  const cur = subjectPref();
  const card = (g) => {
    const best = record('jeu:arcade-' + g.id);
    const blocked = g.subjects && cur !== 'tout' && !g.subjects.includes(cur);
    return h('a.chapter.game.arcade-card', { href: `#/arcade/${g.id}`, style: { '--c': g.cycle === 'lycee' ? '#0e7c86' : '#6c5ce7' }, 'aria-disabled': blocked ? 'true' : null },
      ico(g.emoji),
      h('div', h('h3', g.title), h('p.muted', g.desc),
        h('div.arcade-tags', h('span.tag.soft', g.mechanic), h('span.tag.soft', g.cycle === 'lycee' ? 'Lycée' : 'Collège'), g.subjects ? h('span.tag.soft', 'Maths') : null),
        best ? h('small', `🏅 Record : ${best}`) : null));
  };
  const mine = ARCADE_GAMES.filter((g) => g.cycle === cyc);
  const others = ARCADE_GAMES.filter((g) => g.cycle !== cyc);
  const arcadeBadges = BADGES.filter((b) => b.id.startsWith('arcade-'));
  mount(app,
    h('a.back', { href: '#/jeux' }, '← Jeux'),
    h('section.card.arcade-hero',
      h('h1', '🕹️ Arcade des matières'),
      h('p', cyc === 'lycee'
        ? `Tu es en ${gradeInfo(grade()).label} : place aux simulations, à la résolution de problèmes et aux défis d’analyse. Les jeux rapides restent là pour s’échauffer.`
        : `Tu es en ${gradeInfo(grade()).label} : des jeux rapides pour ancrer les bases. Les défis du lycée sont là pour aller plus loin.`),
      h('p.small.muted', 'La difficulté s’adapte à tes réponses. Chaque partie compte dans ta progression et rapporte des pièces 🪙 et des badges.')),
    h('div.chips.arcade-subjects', { role: 'radiogroup', 'aria-label': 'Matière' },
      [{ id: 'tout', name: 'Toutes les matières', emoji: '🌈' }, ...subs].map((x) => h('button.chip', {
        type: 'button', role: 'radio', 'aria-checked': String(x.id === cur), class: x.id === cur ? 'selected' : '',
        onclick: () => { setSetting('arcadeSubject', x.id); viewArcade(app); },
      }, `${x.emoji} ${x.name}`))),
    h('h2.page-sub', cyc === 'lycee' ? '🎯 Recommandés au lycée' : '🎯 Recommandés au collège'),
    h('div.grid.games', mine.map(card)),
    h('h2.page-sub', cyc === 'lycee' ? '⚡ Pour s’échauffer' : '🚀 Pour aller plus loin (lycée)'),
    h('div.grid.games', others.map(card)),
    h('section.card.arcade-stats',
      h('h2', '🏆 Mes badges d’arcade'),
      h('p.muted', `${s.stats.arcadeGames || 0} partie${(s.stats.arcadeGames || 0) > 1 ? 's' : ''} jouée${(s.stats.arcadeGames || 0) > 1 ? 's' : ''}`),
      h('div.badges', arcadeBadges.map((b) => { const got = s.badges.includes(b.id); return h('div.badge', { class: got ? 'unlocked' : 'locked' }, ico(got ? b.emoji : '🔒'), h('strong', b.name), h('small', b.desc)); }))));
}

export function viewArcadeGame(app, id) {
  const g = gameById(id);
  if (!g) return viewArcade(app);
  const subject = g.subjects && !g.subjects.includes(subjectPref()) ? g.subjects[0] : subjectPref();
  ({ quiz: quizGame, tri: triGame, escape: escapeGame, detective: detectiveGame, labo: laboGame })[id](app, subject);
}

// ─── ⚡ Quiz éclair (collège) ─────────────────────────────────────────────────
function quizGame(app, subject) {
  newGame();
  const chapters = arcadeChapters(allChapters(), { subject, grade: grade() });
  if (!chapters.length) return noContent(app, 'quiz');
  const DURATION = 60;
  const adaptive = createAdaptive(startFor(chapters, 'quiz'));
  let remaining = DURATION, good = 0, total = 0, combo = 0, bestCombo = 0, points = 0, busy = false, over = false;
  const timer = h('span.arcade-timer'), score = h('span.arcade-score'), comboEl = h('span.arcade-combo'), lvl = h('span.arcade-level');
  const bar = h('div.progress', h('i'));
  const stage = h('div.arcade-stage');
  const hud = () => {
    timer.textContent = `⏱️ ${Math.ceil(remaining)} s`; score.textContent = `${points} pts`;
    comboEl.textContent = combo >= 3 ? `🔥 ×${comboMultiplier(combo)}` : ''; lvl.textContent = `Niveau ${stars(adaptive.level)}`;
    bar.firstChild.style.width = `${(remaining / DURATION) * 100}%`;
  };
  const next = () => {
    if (over) return;
    const d = draw(chapters, adaptive.level, ['qcm', 'vraifaux']);
    if (!d) return end();
    const { ch, ex } = d;
    const isVF = ex.type === 'vraifaux';
    const options = isVF ? ['Vrai', 'Faux'] : ex.choices;
    const right = isVF ? (ex.answer ? 0 : 1) : ex.answer;
    busy = false;
    const buttons = options.map((c, i) => h('button.choice.arcade-choice', { type: 'button', onclick: () => answer(i) }, md(c)));
    mount(stage, h('article.card.arcade-q', h('small.muted', `${ch.emoji} ${ch.title}`),
      h('p.question', md(isVF ? `Vrai ou faux ? ${ex.statement}` : ex.question)), fig(ex), h('div.choices', buttons)));
    function answer(i) {
      if (busy || over) return;
      busy = true;
      total++;
      const ok = i === right;
      buttons.forEach((b, k) => { b.disabled = true; if (k === right) b.classList.add('correct'); else if (k === i) b.classList.add('wrong'); });
      recordIt(ch, ex, ok);
      adaptive.record({ correct: ok, attempt: 1 });
      if (ok) { good++; combo++; bestCombo = Math.max(bestCombo, combo); points += 10 * comboMultiplier(combo) * adaptive.level; } else combo = 0;
      hud();
      setTimeout(next, ok ? 380 : 1100);
    }
  };
  const end = () => {
    if (over) return;
    over = true; clearInterval(iv);
    const prev = getState().stats.arcadeQuizBest || 0;
    const coins = arcadeReward({ game: 'quiz', good, level: adaptive.level, record: good > prev && prev > 0 });
    const result = finishArcade({ game: 'quiz', score: good, coins, xp: 5 + good, best: { arcadeQuizBest: good }, bit: gameBit('quiz') });
    endScreen(stage, { game: 'quiz', emoji: good >= 15 ? '🏆' : '⚡', title: good >= 15 ? 'Réflexes de champion !' : 'Bien joué !', coins, result,
      lines: [`${good} bonne${good > 1 ? 's' : ''} réponse${good > 1 ? 's' : ''} sur ${total}`, `${points} points · meilleur combo ×${bestCombo}`, `Niveau atteint : ${stars(adaptive.level)}`],
      replay: () => quizGame(app, subject) });
    [timer, comboEl].forEach((e) => (e.textContent = ''));
  };
  mount(app, head('quiz', [h('div.arcade-hud', timer, score, comboEl, lvl), bar]), stage);
  hud(); next();
  let last = performance.now();
  const iv = setInterval(() => {
    if (!alive(stage)) return clearInterval(iv);
    const now = performance.now(); remaining -= (now - last) / 1000; last = now;
    if (remaining <= 0) { remaining = 0; hud(); end(); } else hud();
  }, 100);
}

// ─── 🗂️ Tri express (collège) ────────────────────────────────────────────────
function triGame(app, subject) {
  newGame();
  const chapters = arcadeChapters(allChapters(), { subject, grade: grade() });
  if (!chapters.length) return noContent(app, 'tri');
  const DURATION = 45;
  const adaptive = createAdaptive(startFor(chapters, 'tri'));
  let remaining = DURATION, good = 0, total = 0, combo = 0, points = 0, over = false, busy = false;
  const queue = [];
  const refill = () => {
    const d = draw(chapters, adaptive.level, ['vraifaux', 'identification']);
    if (!d) return false;
    const { ch, ex } = d;
    if (ex.type === 'vraifaux') queue.push({ ch, ex, text: ex.statement, yes: ex.answer, left: '✔ Vrai', right: '✘ Faux', criterion: 'Vrai ou faux ?' });
    else {
      const idx = shuffle(rng, ex.tokens.map((_, i) => i)).slice(0, Math.min(4, ex.tokens.length));
      const group = { ch, ex, ok: true, left: idx.length };
      for (const i of idx) queue.push({ ch, ex, group, text: ex.tokens[i], yes: ex.targets.includes(i), left: '✔ Oui', right: '✘ Non', criterion: ex.question });
    }
    return true;
  };
  const timer = h('span.arcade-timer'), score = h('span.arcade-score'), comboEl = h('span.arcade-combo'), lvl = h('span.arcade-level');
  const bar = h('div.progress', h('i'));
  const stage = h('div.arcade-stage');
  const hud = () => {
    timer.textContent = `⏱️ ${Math.ceil(remaining)} s`; score.textContent = `${good} ✔`;
    comboEl.textContent = combo >= 3 ? `🔥 ×${comboMultiplier(combo)}` : ''; lvl.textContent = `Niveau ${stars(adaptive.level)}`;
    bar.firstChild.style.width = `${(remaining / DURATION) * 100}%`;
  };
  let current = null;
  const next = () => {
    if (over) return;
    if (!queue.length && !refill()) return end();
    current = queue.shift();
    busy = false;
    const it = current;
    const card = h('div.tri-card', md(it.text));
    const sortTo = (yes) => {
      if (busy || over) return;
      busy = true; total++;
      const ok = yes === it.yes;
      card.classList.add(ok ? 'ok' : 'ko', yes ? 'to-left' : 'to-right');
      if (ok) { good++; combo++; points += comboMultiplier(combo); } else { combo = 0; remaining = Math.max(0, remaining - 3); card.append(h('small.tri-fix', `C’était : ${it.yes ? it.left : it.right}`)); }
      if (it.group) { it.group.ok = it.group.ok && ok; if (--it.group.left === 0) { recordIt(it.ch, it.ex, it.group.ok); adaptive.record({ correct: it.group.ok, attempt: 1 }); } }
      else { recordIt(it.ch, it.ex, ok); adaptive.record({ correct: ok, attempt: 1 }); }
      hud();
      setTimeout(next, ok ? 280 : 1000);
    };
    mount(stage, h('article.card.tri-zone',
      h('p.tri-criterion', md(it.criterion)), h('small.muted', `${it.ch.emoji} ${it.ch.title}`), fig(it.ex), card,
      h('div.tri-bins', h('button.btn.tri-bin.yes', { type: 'button', onclick: () => sortTo(true) }, it.left), h('button.btn.tri-bin.no', { type: 'button', onclick: () => sortTo(false) }, it.right)),
      h('p.small.muted.center', 'Astuce : flèches ← et → du clavier. Une erreur coûte 3 secondes.')));
    current.sortTo = sortTo;
  };
  const onKey = (e) => { if (!alive(stage)) return document.removeEventListener('keydown', onKey); if (e.key === 'ArrowLeft') current?.sortTo?.(true); if (e.key === 'ArrowRight') current?.sortTo?.(false); };
  document.addEventListener('keydown', onKey);
  const end = () => {
    if (over) return;
    over = true; clearInterval(iv); document.removeEventListener('keydown', onKey);
    const prev = getState().stats.arcadeTriBest || 0;
    const coins = arcadeReward({ game: 'tri', good, level: adaptive.level, record: good > prev && prev > 0 });
    const result = finishArcade({ game: 'tri', score: good, coins, xp: 5 + good, best: { arcadeTriBest: good }, bit: gameBit('tri') });
    endScreen(stage, { game: 'tri', emoji: '🗂️', title: good >= 20 ? 'Tri de pro !' : 'Bien trié !', coins, result,
      lines: [`${good} carte${good > 1 ? 's' : ''} bien triée${good > 1 ? 's' : ''} sur ${total}`, `Niveau atteint : ${stars(adaptive.level)}`],
      replay: () => triGame(app, subject) });
  };
  mount(app, head('tri', [h('div.arcade-hud', timer, score, comboEl, lvl), bar]), stage);
  hud(); next();
  let last = performance.now();
  const iv = setInterval(() => {
    if (!alive(stage)) return clearInterval(iv);
    const now = performance.now(); remaining -= (now - last) / 1000; last = now;
    if (remaining <= 0) { remaining = 0; hud(); end(); } else hud();
  }, 100);
}

// ─── 🔐 Escape game (lycée) : résolution de problèmes en 3 salles ─────────────
const ROOMS = [
  { name: 'Le sas d’entrée', story: 'La porte du laboratoire s’est refermée derrière toi. Le digicode affiche un problème…' },
  { name: 'La salle des archives', story: 'Un coffre bloque le passage. Pour l’ouvrir, résous l’énigme gravée sur le couvercle.' },
  { name: 'Le poste de contrôle', story: 'Dernière étape : le terminal de sortie exige une réponse exacte. Concentration !' },
];
function escapeGame(app, subject) {
  newGame();
  const chapters = arcadeChapters(allChapters(), { subject, grade: grade() });
  if (!chapters.length) return noContent(app, 'escape');
  const start = startFor(chapters, 'escape');
  let lives = 3, room = 0, solved = 0;
  const t0 = performance.now();
  const hudEl = h('div.arcade-hud');
  const stage = h('div.arcade-stage');
  const hud = () => { hudEl.replaceChildren(h('span.arcade-lives', '❤️'.repeat(lives) + '🤍'.repeat(3 - lives)), h('span.arcade-score', `Salle ${Math.min(room + 1, 3)} / 3`), h('span.arcade-level', `Niveau ${stars(Math.min(3, start + room))}`)); };
  const playRoom = () => {
    hud();
    const level = Math.min(3, start + room);
    const d = draw(chapters, level, ['qcm', 'trous', 'vraifaux', 'ordre', 'identification']);
    if (!d) return finish();
    const { ch, ex } = d;
    let attempts = 0;
    const fb = h('div');
    const btn = h('button.btn.primary', { type: 'button', disabled: true }, '🔓 Tenter d’ouvrir');
    const w = exerciseWidget(ex, () => { btn.disabled = !w.ready(); });
    btn.onclick = () => {
      const res = checkAnswer(ex, w.response());
      attempts++;
      if (res.correct) {
        recordIt(ch, ex, attempts === 1);
        solved++; w.lock(true); btn.remove();
        mount(fb, h('div.feedback.ok', h('h3', '🔓 La porte s’ouvre !'), ex.explanation ? h('p', md(ex.explanation)) : null,
          h('button.btn.primary', { type: 'button', onclick: () => { room++; room < 3 ? playRoom() : finish(); } }, room < 2 ? 'Salle suivante →' : 'Sortir du labo 🎉')));
        return;
      }
      lives--; hud();
      if (lives <= 0 || attempts >= 2) {
        recordIt(ch, ex, false);
        w.lock(true); w.reveal?.(res); btn.remove();
        mount(fb, h('div.feedback.learn', h('h3', lives <= 0 ? '🔒 Plus de vies…' : '🔒 La serrure résiste.'),
          h('p', 'La bonne réponse : ', h('strong', md(describeAnswer(ex)))), ex.explanation ? h('p', md(ex.explanation)) : null,
          h('button.btn.primary', { type: 'button', onclick: () => { room++; lives > 0 && room < 3 ? playRoom() : finish(); } }, lives > 0 && room < 2 ? 'Forcer la salle suivante →' : 'Voir le bilan')));
      } else {
        mount(fb, h('div.feedback.retry', h('p', '❌ Mauvaise combinaison, il te reste ', h('strong', `${lives} vie${lives > 1 ? 's' : ''}`), '.'), ex.hint ? h('p', '💡 ', md(ex.hint)) : null));
      }
    };
    const r = ROOMS[room];
    mount(stage, h('article.card.escape-room',
      h('div.escape-doors', [0, 1, 2].map((i) => h('span', { class: i < room ? 'open' : i === room ? 'current' : '' }, i < room ? '🚪✅' : i === room ? '🚪🔒' : '🚪'))),
      h('h2', `Salle ${room + 1} : ${r.name}`), h('p.muted', r.story), h('small.muted', `${ch.emoji} ${ch.title}`),
      h('p.question', md(ex.question || '')), fig(ex), w.el, h('div.actions', btn), fb));
    w.focus?.();
  };
  const finish = () => {
    const won = solved === 3;
    const secs = Math.round((performance.now() - t0) / 1000);
    const score = solved * 100 + lives * 30;
    const coins = arcadeReward({ game: 'escape', rooms: solved, won, level: Math.min(3, start + 2) });
    const result = finishArcade({ game: 'escape', score, coins, xp: 10 + solved * 10, stats: { arcadeEscapes: won ? 1 : 0, arcadeRooms: solved }, bit: gameBit('escape') });
    endScreen(stage, { game: 'escape', emoji: won ? '🏆' : '🔐', title: won ? 'Tu es sorti du labo !' : 'Le labo t’a retenu… cette fois !', coins, result,
      lines: [`${solved} salle${solved > 1 ? 's' : ''} ouverte${solved > 1 ? 's' : ''} sur 3 · ${lives} vie${lives > 1 ? 's' : ''} restante${lives > 1 ? 's' : ''}`, `Temps : ${Math.floor(secs / 60)} min ${secs % 60} s · score ${score}`],
      replay: () => escapeGame(app, subject) });
  };
  mount(app, head('escape', [hudEl]), stage);
  playRoom();
}

// ─── 🔎 Détective de l'erreur (lycée) : analyse d'une réponse proposée ────────
const NAMES = ['Sam', 'Inès', 'Léo', 'Aya', 'Noah', 'Jade', 'Yanis', 'Lou', 'Malik', 'Zoé'];
function detectiveGame(app, subject) {
  newGame();
  const chapters = arcadeChapters(allChapters(), { subject, grade: grade() });
  if (!chapters.length) return noContent(app, 'detective');
  const CASES = 8;
  const adaptive = createAdaptive(startFor(chapters, 'detective'));
  let n = 0, points = 0, unmasked = 0, solvedCases = 0;
  const hudEl = h('div.arcade-hud');
  const stage = h('div.arcade-stage');
  const hud = () => hudEl.replaceChildren(h('span.arcade-score', `Affaire ${Math.min(n + 1, CASES)} / ${CASES}`), h('span.arcade-score', `${points} pts`), h('span.arcade-level', `Niveau ${stars(adaptive.level)}`));
  const nextCase = () => {
    if (n >= CASES) return finish();
    hud();
    const d = draw(chapters, adaptive.level, ['qcm']);
    if (!d) return finish();
    const { ch, ex } = d;
    const who = pick(rng, NAMES);
    const wrongIdx = ex.choices.map((_, i) => i).filter((i) => i !== ex.answer);
    const proposalWrong = rng() < 0.6 && wrongIdx.length;
    const proposed = proposalWrong ? pick(rng, wrongIdx) : ex.answer;
    const fb = h('div');
    const close = (ok, fully) => {
      recordIt(ch, ex, fully);
      adaptive.record({ correct: fully, attempt: 1 });
      if (fully) solvedCases++;
      n++; hud();
      fb.append(h('div.feedback', { class: fully ? 'ok' : 'learn' },
        h('h3', fully ? '🕵️ Affaire résolue !' : ok ? '🔍 Presque…' : '🌱 Ce n’était pas ça.'),
        h('p', 'Bonne réponse : ', h('strong', md(ex.choices[ex.answer]))), ex.explanation ? h('p', md(ex.explanation)) : null,
        h('button.btn.primary', { type: 'button', onclick: nextCase }, n < CASES ? 'Affaire suivante →' : 'Voir le bilan')));
    };
    const verdict = (saysWrong) => {
      verdictBox.querySelectorAll('button').forEach((b) => (b.disabled = true));
      if (saysWrong !== !!proposalWrong) return close(false, false);
      points += 1;
      if (!proposalWrong) { points += 1; return close(true, true); }
      unmasked++;
      fb.append(h('div.detective-step2', h('p', h('strong', 'Bien vu, la réponse est fausse ! Quelle est la bonne réponse ?')),
        h('div.choices', ex.choices.map((c, i) => i === proposed ? null : h('button.choice', { type: 'button', onclick: (e) => {
          e.currentTarget.parentElement.querySelectorAll('button').forEach((b) => (b.disabled = true));
          const ok = i === ex.answer; if (ok) points += 1;
          e.currentTarget.classList.add(ok ? 'correct' : 'wrong');
          close(true, ok);
        } }, md(c))))));
    };
    const verdictBox = h('div.actions.detective-verdict',
      h('button.btn.secondary', { type: 'button', onclick: () => verdict(false) }, '✔ Réponse correcte'),
      h('button.btn.secondary', { type: 'button', onclick: () => verdict(true) }, '✘ Réponse erronée'));
    mount(stage, h('article.card.detective-case',
      h('small.muted', `${ch.emoji} ${ch.title}`),
      h('p.question', md(ex.question)),
      fig(ex),
      h('div.detective-claim', h('span.who', `🧑‍🎓 ${who} répond :`), h('strong', md(ex.choices[proposed]))),
      h('p.muted', 'Analyse sa réponse : est-elle correcte ?'), verdictBox, fb));
  };
  const finish = () => {
    const coins = arcadeReward({ game: 'detective', cases: solvedCases, level: adaptive.level });
    const result = finishArcade({ game: 'detective', score: points, coins, xp: 8 + points * 2, stats: { arcadeDetective: unmasked }, bit: gameBit('detective') });
    endScreen(stage, { game: 'detective', emoji: '🔎', title: solvedCases >= 6 ? 'Fin limier !' : 'Enquête terminée', coins, result,
      lines: [`${solvedCases} affaire${solvedCases > 1 ? 's' : ''} résolue${solvedCases > 1 ? 's' : ''} sur ${CASES}`, `${unmasked} erreur${unmasked > 1 ? 's' : ''} démasquée${unmasked > 1 ? 's' : ''} · ${points} points`],
      replay: () => detectiveGame(app, subject) });
  };
  mount(app, head('detective', [hudEl]), stage);
  nextCase();
}

// ─── 📈 Labo des courbes (lycée, maths) : simulation sur la forme canonique ──
const PX = 260, XR = 6, YR = 8;
const sx = (x) => ((x + XR) / (2 * XR)) * PX, sy = (y) => PX - ((y + YR) / (2 * YR)) * PX;
const NS = 'http://www.w3.org/2000/svg';
const svgEl = (t, a = {}) => { const e = document.createElementNS(NS, t); for (const [k, v] of Object.entries(a)) e.setAttribute(k, String(v)); return e; };
function plot(params, cls) {
  let d = '';
  for (let i = 0; i <= 120; i++) {
    const x = -XR + (i / 120) * 2 * XR, y = parabola(params, x);
    const Y = Math.max(-YR - 2, Math.min(YR + 2, y));
    d += `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(Y).toFixed(1)}`;
  }
  return svgEl('path', { d, class: cls, fill: 'none' });
}
function laboGame(app) {
  const CURVES = 5;
  const chapterIds = allChapters().filter((c) => c.subject === 'maths' && ['2nde', '1re'].includes(c.grade)).map((c) => c.id);
  const adaptive = createAdaptive(startLevel(chapterIds.map((id) => notion(id).mastery || 0), { grade: grade(), game: 'labo' }));
  let k = 0, firstTry = 0, curves = 0;
  const hudEl = h('div.arcade-hud');
  const stage = h('div.arcade-stage');
  const hud = () => hudEl.replaceChildren(h('span.arcade-score', `Courbe ${Math.min(k + 1, CURVES)} / ${CURVES}`), h('span.arcade-score', `${curves} ✔`), h('span.arcade-level', `Niveau ${stars(adaptive.level)}`));
  const round = () => {
    if (k >= CURVES) return finish();
    hud();
    const level = adaptive.level;
    const target = targetParabola(rng, level);
    const mine = { a: 1, alpha: 0, beta: 0 };
    let tries = 0, done = false;
    const svg = svgEl('svg', { viewBox: `0 0 ${PX} ${PX}`, class: 'labo-plot', role: 'img', 'aria-label': 'Repère : courbe cible en pointillés, ta courbe en trait plein' });
    const formula = h('p.labo-formula');
    const fb = h('div');
    const draw = () => {
      svg.replaceChildren();
      for (let x = -XR; x <= XR; x++) svg.append(svgEl('line', { x1: sx(x), y1: 0, x2: sx(x), y2: PX, class: x === 0 ? 'axis' : 'grid' }));
      for (let y = -YR; y <= YR; y += 2) svg.append(svgEl('line', { x1: 0, y1: sy(y), x2: PX, y2: sy(y), class: y === 0 ? 'axis' : 'grid' }));
      svg.append(plot(target, 'target'), plot(mine, 'mine'), svgEl('circle', { cx: sx(mine.alpha), cy: sy(mine.beta), r: 4, class: 'vertex' }));
      formula.textContent = `Ta courbe : f(x) = ${formatParabola(mine)}`;
    };
    const stepper = (key, label, min, max) => h('div.labo-step', h('span', label),
      h('button.btn.secondary.small-btn', { type: 'button', 'aria-label': `Diminuer ${label}`, onclick: () => { if (!done) { mine[key] = Math.max(min, mine[key] - 1); draw(); } } }, '−'),
      h('button.btn.secondary.small-btn', { type: 'button', 'aria-label': `Augmenter ${label}`, onclick: () => { if (!done) { mine[key] = Math.min(max, mine[key] + 1); draw(); } } }, '+'));
    const aChips = h('div.chips.labo-a', { role: 'radiogroup', 'aria-label': 'Valeur de a' }, aValues(level).map((v) => h('button.chip', {
      type: 'button', role: 'radio', 'aria-checked': String(v === mine.a), class: v === mine.a ? 'selected' : '',
      onclick: (e) => { if (done) return; mine.a = v; aChips.querySelectorAll('button').forEach((b) => { b.classList.remove('selected'); b.setAttribute('aria-checked', 'false'); }); e.currentTarget.classList.add('selected'); e.currentTarget.setAttribute('aria-checked', 'true'); draw(); },
    }, `a = ${String(v).replace('-', '−').replace('.', ',')}`)));
    const check = () => {
      if (done) return;
      tries++;
      const c = compareParabola(mine, target);
      if (c.ok) {
        done = true; curves++; if (tries === 1) firstTry++;
        adaptive.record({ correct: true, attempt: tries === 1 ? 1 : 2 });
        mount(fb, h('div.feedback.ok', h('h3', tries === 1 ? '🎯 Du premier coup !' : '✅ Courbes superposées !'),
          h('p', `f(x) = ${formatParabola(target)} : sommet S(${target.alpha} ; ${target.beta}), parabole ${target.a > 0 ? 'tournée vers le haut (a > 0)' : 'tournée vers le bas (a < 0)'}.`),
          h('button.btn.primary', { type: 'button', onclick: () => { k++; round(); } }, k < CURVES - 1 ? 'Courbe suivante →' : 'Voir le bilan')));
        return;
      }
      const tips = [];
      if (!c.alpha) tips.push('L’abscisse du sommet (α) n’est pas la bonne : regarde où la courbe cible change de sens.');
      if (!c.beta) tips.push('L’ordonnée du sommet (β) n’est pas la bonne : à quelle hauteur est le point le plus haut ou le plus bas ?');
      if (!c.a) tips.push(Math.sign(mine.a) !== Math.sign(target.a) ? 'Le signe de a : la cible est tournée de l’autre côté.' : 'La valeur de a : la cible est plus ou moins « ouverte » que ta courbe.');
      if (tries >= 3) {
        done = true; adaptive.record({ correct: false, attempt: 1 });
        mount(fb, h('div.feedback.learn', h('h3', '🌱 La solution'), h('p', `f(x) = ${formatParabola(target)} : sommet S(${target.alpha} ; ${target.beta}).`), h('p.small', 'Retiens : dans a(x − α)² + β, le sommet est (α ; β) et le signe de a donne le sens.'),
          h('button.btn.primary', { type: 'button', onclick: () => { k++; round(); } }, k < CURVES - 1 ? 'Courbe suivante →' : 'Voir le bilan')));
      } else mount(fb, h('div.feedback.retry', h('p', `Essai ${tries} / 3 :`), h('ul', tips.map((t) => h('li', t)))));
    };
    mount(stage, h('article.card.labo',
      h('p', 'Superpose ta parabole (trait plein) à la courbe cible (pointillés). Forme canonique : ', h('strong', 'f(x) = a(x − α)² + β'), '.'),
      h('div.labo-layout', svg, h('div.labo-controls', aChips, stepper('alpha', 'α (abscisse du sommet)', -5, 5), stepper('beta', 'β (ordonnée du sommet)', -8, 8), formula,
        h('button.btn.primary', { type: 'button', onclick: check }, '🔬 Vérifier'))), fb));
    draw();
  };
  const finish = () => {
    const coins = arcadeReward({ game: 'labo', curves, firstTry, level: adaptive.level });
    const result = finishArcade({ game: 'labo', score: curves * 10 + firstTry * 5, coins, xp: 8 + curves * 4, stats: { arcadeLabo: curves }, bit: gameBit('labo') });
    endScreen(stage, { game: 'labo', emoji: '📈', title: curves === CURVES ? 'Maîtrise des paraboles !' : 'Expérience terminée', coins, result,
      lines: [`${curves} courbe${curves > 1 ? 's' : ''} ajustée${curves > 1 ? 's' : ''} sur ${CURVES} (${firstTry} du premier coup)`, `Niveau atteint : ${stars(adaptive.level)}`],
      replay: () => laboGame(app) });
  };
  mount(app, head('labo', [hudEl]), stage);
  round();
}
