// Mini-jeux : pendu, mots croisés, course aux tables, memory, carte interactive, flashcards ; cahier de vacances.
import { h, md, mount, add, clear, toast, confetti, speak, canSpeak } from './dom.js';
import { ico } from './icons3d.js';
import { getState, rewardGame, flashBox, flashAnswer, markVacationDay, record } from '../core/state.js';
import { makeRng, shuffle, sample, pick } from '../core/utils.js';
import { buildCrossword } from '../core/crossword.js';
import { MOTS, MATIERES_JEUX, toGrid, motsDe } from '../content/jeux/mots.js';
import { PAQUETS, deckFromChapter } from '../content/jeux/fiches.js';
import { CARTES } from '../content/jeux/carte-data.js';
import { allChapters, getChapter } from '../core/generator.js';
import { unit, badgeView } from '../core/theme.js';

const rng = makeRng(Date.now() ^ 0x6a6e);
const JEUX = [
  { id: 'pendu', emoji: '🔤', title: 'Le pendu', desc: 'Retrouve le mot grâce à sa définition.' },
  { id: 'croises', emoji: '✏️', title: 'Mots croisés', desc: 'Une nouvelle grille à chaque partie.' },
  { id: 'tables', emoji: '✖️', title: 'Course aux tables', desc: '60 secondes pour battre ton record.' },
  { id: 'memory', emoji: '🧠', title: 'Memory', desc: 'Associe chaque mot à sa définition.' },
  { id: 'carte', emoji: '🗺️', title: 'Carte interactive', desc: 'Continents, océans, pays, fleuves et villes de France.' },
  { id: 'fiches', emoji: '🃏', title: 'Flashcards', desc: 'Les notions à retenir, à réviser comme un pro.' },
];

function subjectPicker(current, onPick) {
  return h('div.suggestions.subject-picker', MATIERES_JEUX.map((m) => h('button.chip', {
    type: 'button', class: m.id === current ? 'selected' : '', onclick: () => onPick(m.id),
  }, `${m.emoji} ${m.name}`)));
}
function endReward(game, xp, score) {
  const r = rewardGame({ game, xp, score });
  if (r.isRecord || r.badges.length) confetti();
  return h('div',
    h('p.xp-total', `+${unit(xp)}`),
    r.isRecord ? h('div.banner.goal', `🏅 Nouveau record : ${r.best} !`) : null,
    r.badges.length ? h('div.banner.goal', `🏆 Nouveau badge : ${r.badges.map(badgeView).map((b) => `${b.emoji} ${b.name}`).join(', ')}`) : null);
}
const back = () => h('a.back', { href: '#/jeux' }, '← Tous les jeux');

// ---------------------------------------------------------------------------------------------
export function viewJeux(app) {
  mount(app,
    h('a.card.arcade-cta', { href: '#/arcade' }, h('span.arcade-cta-emoji', '🕹️'),
      h('div', h('strong', 'Arcade des matières'), h('p.muted', 'Quiz éclair, tri express, escape game, détective de l’erreur, labo des courbes : toutes les matières, de la 6e à la Terminale. Difficulté adaptée, pièces et badges à gagner !')), h('span.chev', '›')),
    h('section.card', h('h1', '🎮 Jeux'), h('p.muted', 'Des jeux pour réviser autrement. Chaque partie rapporte des points !'),
      h('div.grid.games', JEUX.map((j) => h('a.chapter.game', { href: `#/jeux/${j.id}`, style: { '--c': '#6c5ce7' } },
        ico(j.emoji), h('div', h('h3', j.title), h('p.muted', j.desc), record('jeu:' + j.id) ? h('small', `🏅 Record : ${record('jeu:' + j.id)}`) : null))))),
    h('a.card.atelier-cta', { href: '#/vacances' }, ico('☀️'),
      h('div', h('strong', 'Cahier de vacances'), h('p.muted', '30 jours de petites séances pour l’été : révisions de 6e, jeux, et un avant-goût de la 5e.'))));
}

// ---------------------------------------------------------------------------------------------
// Pendu
export function viewPendu(app, subject = 'tout') {
  const item = pick(rng, motsDe(subject));
  const word = toGrid(item.m);
  const found = new Set();
  let lives = 7, done = false;
  const wordEl = h('div.pendu-word');
  const livesEl = h('div.pendu-lives');
  const keys = h('div.keyboard');
  const msg = h('div');
  const render = () => {
    clear(wordEl);
    [...word].forEach((l) => wordEl.append(h('span', { class: found.has(l) ? 'shown' : '' }, found.has(l) || done ? l : '')));
    livesEl.textContent = '❤️'.repeat(lives) + '🤍'.repeat(7 - lives);
  };
  const finish = (won) => {
    done = true; render();
    keys.querySelectorAll('button').forEach((b) => (b.disabled = true));
    mount(msg, h('div.feedback', { class: won ? 'ok' : 'learn' },
      h('h3', won ? `🎉 Bravo, c’était « ${item.m} » !` : `🌱 Le mot était « ${item.m} ». La prochaine sera la bonne !`),
      endReward('pendu', won ? 12 : 3, won ? lives : null),
      h('div.actions', h('button.btn.primary', { type: 'button', onclick: () => viewPendu(app, subject) }, 'Nouveau mot'))));
  };
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((l) => keys.append(h('button.key', {
    type: 'button',
    onclick: (e) => {
      if (done) return;
      e.currentTarget.disabled = true;
      if (word.includes(l)) { found.add(l); e.currentTarget.classList.add('good'); if ([...word].every((x) => found.has(x))) return finish(true); }
      else { lives--; e.currentTarget.classList.add('bad'); if (lives <= 0) return finish(false); }
      render();
    },
  }, l)));
  mount(app, back(), h('section.card.game-card',
    h('h1', '🔤 Le pendu'), subjectPicker(subject, (s) => viewPendu(app, s)),
    h('p.definition', '💡 ', item.d), h('p.muted.small', `${word.length} lettres`),
    wordEl, livesEl, keys, msg));
  render();
}

// ---------------------------------------------------------------------------------------------
// Mots croisés
export function viewCroises(app, subject = 'tout') {
  const list = motsDe(subject).map((x) => ({ word: toGrid(x.m), clue: x.d })).filter((x) => x.word.length >= 3 && x.word.length <= 11);
  const cw = buildCrossword(list, rng, 7);
  const inputs = {};
  let dir = 'H';
  // Taille des cases adaptée à l'écran (téléphone) : jamais plus large que la carte.
  const table = h('div.cw-grid', { style: { gridTemplateColumns: `repeat(${cw.cols}, var(--cell))`, '--cell': `min(30px, calc((min(100vw, 820px) - 76px) / ${cw.cols} - 2px))` } });
  const starts = new Map(cw.entries.map((e) => [`${e.r},${e.c}`, e.num]));
  for (let r = 0; r < cw.rows; r++) {
    for (let c = 0; c < cw.cols; c++) {
      if (!cw.grid[r][c]) { table.append(h('div.cw-empty')); continue; }
      const inp = h('input.cw-cell', { maxlength: 1, autocapitalize: 'characters', autocomplete: 'off', spellcheck: 'false', 'aria-label': `Case ${r + 1}-${c + 1}` });
      inp.addEventListener('input', () => {
        inp.value = toGrid(inp.value).slice(-1);
        inp.classList.remove('ok', 'ko');
        const [dr, dc] = dir === 'H' ? [0, 1] : [1, 0];
        inputs[`${r + dr},${c + dc}`]?.focus();
      });
      inp.addEventListener('focus', () => {
        // Choisit le sens selon la case : horizontal si possible, sinon vertical.
        const hasH = cw.grid[r][c - 1] || cw.grid[r][c + 1];
        const hasV = cw.grid[r - 1]?.[c] || cw.grid[r + 1]?.[c];
        if (!(dir === 'H' ? hasH : hasV)) dir = hasH ? 'H' : 'V';
      });
      inputs[`${r},${c}`] = inp;
      table.append(h('div.cw-box', starts.has(`${r},${c}`) ? h('small', String(starts.get(`${r},${c}`))) : null, inp));
    }
  }
  const clues = (d) => cw.entries.filter((e) => e.dir === d).map((e) => h('li', { onclick: () => { dir = d; inputs[`${e.r},${e.c}`]?.focus(); } }, h('b', `${e.num}. `), e.clue, h('small.muted', ` (${e.answer.length})`)));
  const msg = h('div');
  const check = () => {
    let ok = 0, total = 0;
    for (let r = 0; r < cw.rows; r++) for (let c = 0; c < cw.cols; c++) {
      const inp = inputs[`${r},${c}`]; if (!inp) continue;
      total++;
      const good = inp.value === cw.grid[r][c];
      if (good) ok++;
      inp.classList.toggle('ok', good && !!inp.value); inp.classList.toggle('ko', !good && !!inp.value);
    }
    if (ok === total) {
      mount(msg, h('div.feedback.ok', h('h3', '🎉 Grille complète ! Bravo !'), endReward('croises', 25, null),
        h('div.actions', h('button.btn.primary', { type: 'button', onclick: () => viewCroises(app, subject) }, 'Nouvelle grille'))));
    } else toast(`${ok} / ${total} lettres justes. Les cases rouges sont à corriger !`);
  };
  const hint = () => {
    const empty = Object.entries(inputs).filter(([k, i]) => i.value !== cw.grid[k.split(',')[0]][k.split(',')[1]]);
    if (!empty.length) return;
    const [k, i] = pick(rng, empty);
    const [r, c] = k.split(',').map(Number);
    i.value = cw.grid[r][c]; i.classList.add('ok');
  };
  mount(app, back(), h('section.card.game-card',
    h('h1', '✏️ Mots croisés'), subjectPicker(subject, (s) => viewCroises(app, s)),
    h('div.cw-wrap', table),
    h('div.cw-clues', h('div', h('h3', '➡️ Horizontalement'), h('ul', clues('H'))), h('div', h('h3', '⬇️ Verticalement'), h('ul', clues('V')))),
    h('div.actions', h('button.btn.primary', { type: 'button', onclick: check }, '✅ Vérifier'), h('button.btn.ghost', { type: 'button', onclick: hint }, '💡 Une lettre')),
    msg));
}

// ---------------------------------------------------------------------------------------------
// Course aux tables
export function viewTables(app, table = 0) {
  let running = false, left = 60, score = 0, errors = 0, cur = null, typed = '', ticker;
  const qEl = h('div.tables-q', '?');
  const ans = h('div.tables-a', '');
  const info = h('div.row.tables-info');
  const next = () => {
    const a = table || 2 + Math.floor(rng() * 9), b = 2 + Math.floor(rng() * 9);
    cur = { a, b, r: a * b }; typed = '';
    qEl.textContent = `${a} × ${b}`; ans.textContent = '…';
  };
  const upd = () => { clear(info); info.append(h('b', `⏱️ ${left} s`), h('b', `✅ ${score}`), h('span.muted', `Record : ${record('jeu:tables' + (table || ''))}`)); };
  const press = (k) => {
    if (!running) return;
    if (k === '⌫') typed = typed.slice(0, -1); else if (typed.length < 3) typed += k;
    ans.textContent = typed || '…';
    if (typed.length >= String(cur.r).length) {
      if (Number(typed) === cur.r) { score++; ans.classList.add('flash-ok'); setTimeout(() => ans.classList.remove('flash-ok'), 200); next(); }
      else { errors++; ans.classList.add('flash-ko'); setTimeout(() => { ans.classList.remove('flash-ko'); typed = ''; ans.textContent = '…'; }, 350); }
    }
    upd();
  };
  const pad = h('div.pin-pad.tables-pad', ['7', '8', '9', '4', '5', '6', '1', '2', '3', '⌫', '0', ''].map((k) => (k ? h('button.pin-key', { type: 'button', onclick: () => press(k) }, k) : h('span'))));
  const result = h('div');
  const start = () => {
    running = true; left = 60; score = 0; errors = 0; clear(result); next(); upd();
    startBtn.hidden = true;
    ticker = setInterval(() => {
      if (!qEl.isConnected) return clearInterval(ticker);
      left--; upd();
      if (left <= 0) {
        clearInterval(ticker); running = false; startBtn.hidden = false; startBtn.textContent = '🔄 Rejouer';
        qEl.textContent = '🏁';
        mount(result, h('div.feedback.ok', h('h3', `${score} bonne${score > 1 ? 's' : ''} réponse${score > 1 ? 's' : ''} en 60 s !`),
          errors ? h('p.muted', `${errors} erreur${errors > 1 ? 's' : ''} : entraîne-toi encore sur ces tables.`) : h('p', 'Aucune erreur, impressionnant !'),
          endReward('tables' + (table || ''), Math.min(30, 5 + score), score)));
      }
    }, 1000);
  };
  const startBtn = h('button.btn.primary.big', { type: 'button', onclick: start }, '▶️ Partez !');
  document.onkeydown = (e) => { if (!qEl.isConnected) { document.onkeydown = null; return; } if (/^\d$/.test(e.key)) press(e.key); if (e.key === 'Backspace') press('⌫'); };
  mount(app, back(), h('section.card.game-card.tables',
    h('h1', '✖️ Course aux tables'),
    h('div.suggestions', [0, 2, 3, 4, 5, 6, 7, 8, 9].map((t) => h('button.chip', { type: 'button', class: t === table ? 'selected' : '', onclick: () => { clearInterval(ticker); viewTables(app, t); } }, t ? `Table de ${t}` : 'Toutes'))),
    info, qEl, ans, startBtn, pad, result));
  upd();
}

// ---------------------------------------------------------------------------------------------
// Memory
export function viewMemory(app, subject = 'tout') {
  const items = sample(rng, motsDe(subject), 6);
  const cards = shuffle(rng, items.flatMap((x, i) => [{ pair: i, text: x.m, kind: 'mot' }, { pair: i, text: x.d, kind: 'def' }]));
  let open = [], found = 0, moves = 0, lock = false;
  const grid = h('div.memory-grid');
  const status = h('p.muted');
  const msg = h('div');
  const upd = () => { status.textContent = `Paires trouvées : ${found} / ${items.length} · Coups : ${moves}`; };
  cards.forEach((card) => {
    const el = h('button.mem-card', { type: 'button', 'aria-label': 'Carte cachée', onclick: () => {
      if (lock || el.classList.contains('up')) return;
      el.classList.add('up'); el.setAttribute('aria-label', card.text);
      open.push({ card, el });
      if (open.length === 2) {
        moves++;
        const [a, b] = open;
        if (a.card.pair === b.card.pair) {
          found++; a.el.classList.add('matched'); b.el.classList.add('matched'); open = [];
          if (found === items.length) {
            const score = Math.max(1, 30 - moves);
            mount(msg, h('div.feedback.ok', h('h3', `🎉 Bravo ! Toutes les paires en ${moves} coups.`), endReward('memory', 15, score),
              h('div.actions', h('button.btn.primary', { type: 'button', onclick: () => viewMemory(app, subject) }, 'Nouvelle partie'))));
          }
        } else {
          lock = true;
          setTimeout(() => { a.el.classList.remove('up'); b.el.classList.remove('up'); open = []; lock = false; }, 1100);
        }
      }
      upd();
    } }, h('span.back-face', '❓'), h('span.front-face', { class: card.kind }, card.text));
    grid.append(el);
  });
  mount(app, back(), h('section.card.game-card',
    h('h1', '🧠 Memory'), subjectPicker(subject, (s) => viewMemory(app, s)),
    h('p.muted.small', 'Retourne deux cartes : un mot et sa définition forment une paire.'),
    status, grid, msg));
  upd();
}

// ---------------------------------------------------------------------------------------------
// Carte interactive
const MAP_MODES = [
  { id: 'continents', title: 'Continents', map: 'world' },
  { id: 'oceans', title: 'Océans', map: 'world' },
  { id: 'pays', title: 'Pays', map: 'world' },
  { id: 'fleuves', title: 'Fleuves de France', map: 'france' },
  { id: 'villes', title: 'Villes de France', map: 'france' },
  { id: 'reliefs', title: 'Montagnes et mers', map: 'france' },
];
const NS = 'http://www.w3.org/2000/svg';
const sv = (tag, attrs = {}, text) => { const e = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, v); if (text != null) e.textContent = text; return e; };

export function viewCarte(app, modeId = 'continents') {
  const mode = MAP_MODES.find((m) => m.id === modeId) || MAP_MODES[0];
  const W = CARTES.world, F = CARTES.france;
  const continents = Object.keys(W.continents).filter((c) => c !== 'Russie');
  const pool = {
    continents: continents.map((c) => ({ name: c === 'Amérique' ? 'l’Amérique' : c === 'Antarctique' ? 'l’Antarctique' : c === 'Asie' ? 'l’Asie' : c === 'Afrique' ? 'l’Afrique' : c === 'Europe' ? 'l’Europe' : 'l’Océanie', key: c })),
    oceans: W.oceans.map((o) => ({ name: o.name, key: o.name })),
    pays: Object.keys(W.pays).map((p) => ({ name: p, key: p })),
    fleuves: Object.keys(F.rivers).map((r) => ({ name: r, key: r })),
    villes: Object.keys(F.villes).map((v) => ({ name: v, key: v })),
    reliefs: [...Object.keys(F.montagnes), ...Object.keys(F.mers)].map((v) => ({ name: v, key: v })),
  }[mode.id];
  const questions = shuffle(rng, pool).slice(0, Math.min(8, pool.length));
  let qi = 0, score = 0, answered = false;
  const qEl = h('p.map-question');
  const fb = h('div');
  const svg = sv('svg', { viewBox: mode.map === 'world' ? `0 0 ${W.w} ${W.h}` : `0 0 ${F.w} ${F.h}`, class: 'map-svg', role: 'img', 'aria-label': 'Carte' });
  const targets = {}; // key -> éléments
  const reg = (key, el) => { el.setAttribute('data-key', key); (targets[key] ||= []).push(el); el.addEventListener('click', (e) => { e.stopPropagation(); choose(key); }); return el; };

  if (mode.map === 'world') {
    svg.append(sv('path', { d: W.sphere, class: 'map-sea' }));
    if (mode.id === 'oceans') svg.append(...W.oceans.flatMap((o) => o.zones.map(([x, y]) => reg(o.name, sv('circle', { cx: x, cy: y, r: o.r, class: 'map-zone' })))));
    for (const [c, d] of Object.entries(W.continents)) {
      const p = sv('path', { d, class: 'map-land' + (c === 'Russie' ? ' russie' : '') });
      if (mode.id === 'continents') reg(c, p); else if (mode.id === 'pays') p.classList.add('dim');
      svg.append(p);
    }
    if (mode.id === 'pays') for (const [n, d] of Object.entries(W.pays)) svg.append(reg(n, sv('path', { d, class: 'map-country' })));
    svg.append(sv('line', { x1: W.equator[0][0], y1: W.equator[0][1], x2: W.equator[1][0], y2: W.equator[1][1], class: 'map-equator' }));
  } else {
    svg.append(sv('rect', { width: F.w, height: F.h, class: 'map-sea' }), sv('path', { d: F.neighbors, class: 'map-neighbors' }), sv('path', { d: F.outline, class: 'map-land' }));
    for (const [n, d] of Object.entries(F.rivers)) {
      const g = sv('g');
      g.append(sv('path', { d, class: 'map-river' }), reg(n, sv('path', { d, class: 'map-river-hit' })));
      svg.append(g);
    }
    if (mode.id === 'villes') for (const [n, [x, y]] of Object.entries(F.villes)) svg.append(reg(n, sv('circle', { cx: x, cy: y, r: 9, class: 'map-city' })));
    if (mode.id === 'reliefs') {
      for (const [n, [x, y]] of Object.entries(F.montagnes)) svg.append(reg(n, sv('text', { x, y, class: 'map-mount', 'text-anchor': 'middle' }, '⛰️')));
      for (const [n, [x, y]] of Object.entries(F.mers)) svg.append(reg(n, sv('circle', { cx: x, cy: y, r: 24, class: 'map-zone' })));
    }
  }
  const labelOf = (key) => pool.find((p) => p.key === key)?.name || (key === 'Russie' ? 'la Russie' : key);
  function ask() {
    answered = false;
    Object.values(targets).flat().forEach((el) => el.classList.remove('good', 'bad', 'show'));
    qEl.textContent = `Question ${qi + 1} / ${questions.length} : touche ${questions[qi].name}`;
    clear(fb);
  }
  function choose(key) {
    if (answered) return;
    if (key === 'Russie' && mode.id === 'continents') { toast('C’est la Russie : elle est à cheval sur l’Europe et l’Asie ! Essaie ailleurs.'); return; }
    answered = true;
    const q = questions[qi];
    const ok = key === q.key;
    if (ok) score++;
    (targets[key] || []).forEach((el) => el.classList.add(ok ? 'good' : 'bad'));
    if (!ok) (targets[q.key] || []).forEach((el) => el.classList.add('show'));
    mount(fb, h('div.feedback', { class: ok ? 'ok' : 'learn' },
      h('p', ok ? `✅ Oui, c’est bien ${q.name} !` : `🌱 Ça, c’est ${labelOf(key)}. ${q.name[0].toUpperCase() + q.name.slice(1)} est en surbrillance.`),
      h('div.actions', h('button.btn.primary', { type: 'button', onclick: () => {
        qi++;
        if (qi < questions.length) return ask();
        mount(fb, h('div.feedback.ok', h('h3', `🏁 ${score} / ${questions.length} bonnes réponses !`), endReward('carte', 5 + score * 2, score),
          h('div.actions', h('button.btn.primary', { type: 'button', onclick: () => viewCarte(app, mode.id) }, 'Rejouer'))));
        qEl.textContent = '';
      } }, qi + 1 < questions.length ? 'Suivant →' : 'Voir mon score'))));
  }
  mount(app, back(), h('section.card.game-card',
    h('h1', '🗺️ Carte interactive'),
    h('div.suggestions', MAP_MODES.map((m) => h('button.chip', { type: 'button', class: m.id === mode.id ? 'selected' : '', onclick: () => viewCarte(app, m.id) }, m.title))),
    qEl, h('div.map-wrap', svg), fb));
  ask();
}

// ---------------------------------------------------------------------------------------------
// Flashcards (boîtes de Leitner : les cartes mal connues reviennent plus souvent)
export function allDecks() {
  return [...PAQUETS, ...allChapters().filter((c) => !c.custom && (c.lesson?.rules || []).length).map(deckFromChapter)];
}
export function viewFiches(app, deckId) {
  const decks = allDecks();
  const deck = decks.find((d) => d.id === deckId);
  if (!deck) {
    return mount(app, back(), h('section.card',
      h('h1', '🃏 Flashcards'), h('p.muted', 'Lis le recto, essaie de te souvenir, retourne la carte. Les cartes que tu connais mal reviennent plus souvent.'),
      h('h3', 'Paquets spéciaux'), h('div.grid.games', PAQUETS.map((d) => deckCard(d))),
      h('h3', 'Paquets des leçons'), h('div.grid.games', decks.filter((d) => d.id.startsWith('ch-')).map((d) => deckCard(d)))));
  }
  const cards = deck.cards.map(([f, b], i) => ({ id: `${deck.id}#${i}`, f, b }));
  const session = cards.sort((a, b) => flashBox(a.id) - flashBox(b.id) || rng() - 0.5).slice(0, 10);
  let i = 0, known = 0;
  const holder = h('div');
  const show = () => {
    if (i >= session.length) {
      return mount(holder, h('div.feedback.ok', h('h3', `🎉 Paquet terminé : ${known} / ${session.length} cartes connues.`), endReward('fiches', 5 + known, null),
        h('div.actions', h('button.btn.primary', { type: 'button', onclick: () => viewFiches(app, deck.id) }, 'Recommencer'), h('a.btn.ghost', { href: '#/jeux/fiches' }, 'Autres paquets'))));
    }
    const c = session[i];
    let flipped = false;
    const card = h('button.flashcard', { type: 'button', onclick: () => { flipped = !flipped; card.classList.toggle('flipped', flipped); btns.hidden = !flipped; } },
      h('div.flash-inner', h('div.flash-front', h('small', 'Recto'), h('p', c.f), h('small.muted', 'Touche pour retourner')), h('div.flash-back', h('small', 'Verso'), h('p', md(c.b)))));
    const btns = h('div.actions.center', { hidden: true },
      h('button.btn.secondary', { type: 'button', onclick: () => { flashAnswer(c.id, false); i++; show(); } }, '🔁 À revoir'),
      h('button.btn.primary', { type: 'button', onclick: () => { flashAnswer(c.id, true); known++; i++; show(); } }, '✅ Je savais'));
    mount(holder, h('p.muted.center', `Carte ${i + 1} / ${session.length} · boîte ${flashBox(c.id)} / 5`),
      card, btns, canSpeak() ? h('div.center', h('button.btn.ghost.small', { type: 'button', onclick: () => speak(flipped ? c.b : c.f, 0.9, flipped && deck.backLang ? deck.backLang : 'fr-FR') }, '🔊 Écouter')) : null);
  };
  mount(app, h('a.back', { href: '#/jeux/fiches' }, '← Paquets'), h('section.card.game-card', h('h1', `${deck.emoji} ${deck.title}`), holder));
  show();
}
function deckCard(d) {
  const mastered = d.cards.filter((_, i) => flashBox(`${d.id}#${i}`) >= 4).length;
  return h('a.chapter.game', { href: `#/jeux/fiches/${d.id}`, style: { '--c': '#00b894' } }, ico(d.emoji),
    h('div', h('h3', d.title), h('p.muted', `${d.cards.length} cartes · ${mastered} maîtrisée${mastered > 1 ? 's' : ''}`)));
}

// ---------------------------------------------------------------------------------------------
// Cahier de vacances : 30 jours
export function vacationPlan(day) {
  const six = allChapters().filter((c) => ['francais', 'maths', 'sciences', 'histoire-geo', 'anglais'].includes(c.subject));
  const five = allChapters().filter((c) => c.grade === '5e');
  const a = six[(day - 1) % six.length], b = six[(day * 7 + 3) % six.length];
  const next5 = day >= 16 && five.length ? five[(day - 16) % five.length] : null;
  const game = JEUX[(day - 1) % JEUX.length];
  return { chapters: [a, b !== a ? b : six[(day + 1) % six.length], next5].filter(Boolean), game };
}
export function viewVacances(app) {
  const done = getState().vacances.done;
  const nextDay = Array.from({ length: 30 }, (_, i) => i + 1).find((d) => !done.includes(d)) || 30;
  mount(app,
    h('section.card',
      h('h1', '☀️ Cahier de vacances'),
      h('p', '30 petites séances de 15 minutes pour garder la forme pendant l’été. À partir du jour 16, tu découvres aussi la 5e !'),
      h('div.mbar.big', h('i', { style: { width: Math.round((done.length / 30) * 100) + '%' } })),
      h('p.muted', `${done.length} / 30 jours terminés`)),
    h('div.vac-grid', Array.from({ length: 30 }, (_, i) => {
      const d = i + 1;
      const plan = vacationPlan(d);
      const isDone = done.includes(d);
      return h('section.card.vac-day', { class: (isDone ? 'done ' : '') + (d === nextDay ? 'next' : '') },
        h('h3', `${isDone ? '✅' : d === nextDay ? '👉' : '📅'} Jour ${d}`),
        h('ul.small', plan.chapters.map((c) => h('li', `${c.emoji} ${c.grade === '5e' ? 'Découverte 5e : ' : ''}${c.title}`)), h('li', `${plan.game.emoji} Jeu : ${plan.game.title}`)),
        h('div.actions',
          h('a.btn.primary.small', { href: `#/jouer/__vac?jour=${d}` }, isDone ? 'Refaire' : 'Commencer'),
          h('a.btn.ghost.small', { href: `#/jeux/${plan.game.id}` }, plan.game.emoji + ' Jeu')));
    })));
}
export const finishVacationDay = (d) => { markVacationDay(d); };
