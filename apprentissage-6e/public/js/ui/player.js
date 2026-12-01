// Lecteur de séries d'exercices : affichage, 2 essais avec indice, retour bienveillant, XP, écran de fin.
import { h, md, clear, add, mount, confetti, speak, canSpeak } from './dom.js';
import { checkAnswer, describeAnswer, TYPE_LABELS } from '../core/exercise.js';
import { recordAnswer, finishSeries, getState, bumpStat, updateSrs, trackMission, addDiploma } from '../core/state.js';
import { phrase, endMessage } from '../core/gamification.js';
import { shuffle, makeRng, isNumericAnswer } from '../core/utils.js';
import { renderFigure } from './figure.js';
import { isFoot, unit, buts, footPhrase, badgeView } from '../core/theme.js';
import { createAdaptive } from '../core/adaptive.js';
import { readButton } from './extras.js';

/** Petite scène de foot : le ballon file au fond des filets… ou le gardien l'arrête. */
function goalScene(scored) {
  return h('div.goal-scene', { class: scored ? 'scored' : 'saved', 'aria-hidden': 'true' },
    h('div.goal-frame', h('span.keeper', '🧤')), h('span.ball', '⚽'));
}

const rng = makeRng(Date.now() ^ 0x5eed);

// --- Widgets par type d'exercice ---------------------------------------------
// Chaque widget renvoie { el, response(), ready(), lock(on), reveal(result) }.

function qcmWidget(ex, onChange) {
  let sel = null;
  const buttons = ex.choices.map((c, i) => h('button.choice', {
    type: 'button',
    onclick: () => { sel = i; buttons.forEach((b, k) => b.classList.toggle('selected', k === i)); onChange(); },
  }, h('span.letter', String.fromCharCode(65 + i)), h('span', md(c))));
  return {
    el: h('div.choices', buttons),
    response: () => sel,
    ready: () => sel !== null,
    lock: (on) => buttons.forEach((b) => (b.disabled = on)),
    reveal: () => buttons.forEach((b, k) => {
      b.classList.toggle('correct', k === ex.answer);
      b.classList.toggle('wrong', k === sel && k !== ex.answer);
    }),
    mark: () => buttons[sel]?.classList.add('wrong-soft'),
    unmark: () => buttons.forEach((b) => b.classList.remove('wrong-soft')),
  };
}

function trousWidget(ex, onChange) {
  const parts = ex.text.split('___');
  const fields = [];
  const line = h('p.trous-text');
  parts.forEach((p, i) => {
    line.append(md(p));
    if (i < parts.length - 1) {
      let f;
      if (ex.choices) {
        f = h('select.blank', { onchange: onChange, 'aria-label': `Trou ${i + 1}` },
          h('option', { value: '' }, '…'), ...ex.choices.map((c) => h('option', { value: c }, c)));
      } else {
        const len = Math.max(...ex.answers[i].map((a) => a.length));
        f = h('input.blank', {
          type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false',
          // Réponse numérique → pavé numérique (avec virgule) sur iPhone / tablette.
          inputmode: ex.answers[i].every(isNumericAnswer) ? 'decimal' : 'text',
          'aria-label': `Trou ${i + 1}`, style: { width: `${Math.max(5, len + 3)}ch` }, oninput: onChange,
        });
      }
      fields.push(f);
      line.append(f);
    }
  });
  // Clavier d'accents pour tablette.
  const numeric = ex.answers.every((a) => a.every(isNumericAnswer));
  const accents = ex.choices || numeric ? null : h('div.accents', ['é', 'è', 'ê', 'à', 'â', 'ç', 'î', 'ô', 'û', 'ù', '’'].map((c) => h('button.key', {
    type: 'button',
    onmousedown: (e) => e.preventDefault(),
    onclick: () => {
      const f = document.activeElement?.classList.contains('blank') ? document.activeElement : fields.find((x) => !x.value) || fields[0];
      const s = f.selectionStart ?? f.value.length;
      f.value = f.value.slice(0, s) + c + f.value.slice(f.selectionEnd ?? s);
      f.focus();
      f.setSelectionRange?.(s + 1, s + 1);
      onChange();
    },
  }, c)));
  return {
    el: h('div', line, accents),
    response: () => fields.map((f) => f.value),
    ready: () => fields.every((f) => f.value.trim()),
    lock: (on) => fields.forEach((f) => (f.disabled = on)),
    focus: () => fields.find((f) => !f.value)?.focus() || fields[0]?.focus(),
    reveal: (res) => fields.forEach((f, i) => {
      const ok = res.partial?.[i];
      f.classList.toggle('correct', !!ok);
      f.classList.toggle('wrong', !ok);
      if (!ok && f.tagName === 'INPUT') f.title = `Réponse : ${ex.answers[i][0]}`;
    }),
    mark: (res) => fields.forEach((f, i) => f.classList.toggle('wrong-soft', !res.partial?.[i])),
    unmark: () => fields.forEach((f) => f.classList.remove('wrong-soft')),
  };
}

function ordreWidget(ex, onChange) {
  // Mélange garanti différent de l'ordre correct.
  let order = ex.items.map((t, i) => ({ t, i }));
  for (let k = 0; k < 10; k++) {
    order = shuffle(rng, order);
    if (order.some((o, idx) => o.t !== ex.items[idx])) break;
  }
  const placed = [];
  const bank = h('div.tiles.bank');
  const answer = h('div.tiles.answer', { 'aria-label': 'Ta réponse' });
  let locked = false;
  function render() {
    clear(bank); clear(answer);
    order.forEach((o) => {
      if (placed.includes(o)) return;
      add(bank, h('button.tile', { type: 'button', disabled: locked, onclick: () => { placed.push(o); render(); onChange(); } }, o.t));
    });
    if (!placed.length) add(answer, h('span.placeholder', 'Touche les étiquettes dans le bon ordre…'));
    placed.forEach((o, k) => {
      add(answer, h('button.tile.placed', { type: 'button', disabled: locked, title: 'Retirer', onclick: () => { placed.splice(k, 1); render(); onChange(); } },
        h('span.num', String(k + 1)), o.t));
    });
  }
  render();
  return {
    el: h('div.ordre', answer, bank),
    response: () => placed.map((o) => o.t),
    ready: () => placed.length === ex.items.length,
    lock: (on) => { locked = on; render(); },
    reveal: () => answer.classList.add('revealed'),
    mark: () => answer.classList.add('wrong-soft'),
    unmark: () => answer.classList.remove('wrong-soft'),
    reset: () => { placed.length = 0; render(); onChange(); },
  };
}

function identificationWidget(ex, onChange) {
  const sel = new Set();
  const chips = ex.tokens.map((t, i) => h('button.chip', {
    type: 'button', 'aria-pressed': 'false',
    onclick: () => {
      sel.has(i) ? sel.delete(i) : sel.add(i);
      chips[i].classList.toggle('selected', sel.has(i));
      chips[i].setAttribute('aria-pressed', String(sel.has(i)));
      onChange();
    },
  }, t));
  return {
    el: h('div.chips', chips),
    response: () => [...sel],
    ready: () => sel.size > 0,
    lock: (on) => chips.forEach((c) => (c.disabled = on)),
    reveal: () => chips.forEach((c, i) => {
      c.classList.toggle('correct', ex.targets.includes(i));
      c.classList.toggle('wrong', sel.has(i) && !ex.targets.includes(i));
    }),
    mark: () => chips.forEach((c, i) => c.classList.toggle('wrong-soft', sel.has(i) && !ex.targets.includes(i))),
    unmark: () => chips.forEach((c) => c.classList.remove('wrong-soft')),
  };
}

function vraiFauxWidget(ex, onChange) {
  let value = null, just = null;
  const tf = [true, false].map((v) => h('button.choice.tf', {
    type: 'button',
    onclick: () => { value = v; tf.forEach((b, k) => b.classList.toggle('selected', (k === 0) === v)); justBox.hidden = !ex.justifications; onChange(); },
  }, v ? '✔️ Vrai' : '✖️ Faux'));
  const justButtons = (ex.justifications || []).map((j, i) => h('button.choice.small', {
    type: 'button',
    onclick: () => { just = i; justButtons.forEach((b, k) => b.classList.toggle('selected', k === i)); onChange(); },
  }, md(j)));
  const justBox = h('div.justif', { hidden: true }, h('p.muted', 'Pourquoi ? Choisis la bonne justification :'), h('div.choices', justButtons));
  return {
    el: h('div', h('p.statement', '« ', md(ex.statement), ' »'), h('div.tf-row', tf), justBox),
    response: () => ({ value, justification: just }),
    ready: () => value !== null && (!ex.justifications || just !== null),
    lock: (on) => [...tf, ...justButtons].forEach((b) => (b.disabled = on)),
    reveal: () => {
      tf.forEach((b, k) => b.classList.toggle('correct', (k === 0) === ex.answer));
      justButtons.forEach((b, k) => b.classList.toggle('correct', k === ex.justificationAnswer));
    },
    mark: (res) => {
      if (!res.partial?.tf) tf.forEach((b) => b.classList.contains('selected') && b.classList.add('wrong-soft'));
      if (!res.partial?.just) justButtons[just]?.classList.add('wrong-soft');
    },
    unmark: () => [...tf, ...justButtons].forEach((b) => b.classList.remove('wrong-soft')),
  };
}

function dicteeWidget(ex, onChange) {
  const area = h('textarea.dictee', { rows: 3, placeholder: 'Écris la phrase ici…', spellcheck: 'false', autocapitalize: 'sentences', oninput: onChange });
  const tts = canSpeak() && getState().settings.tts !== false;
  let peekUsed = 0;
  const controls = tts
    ? h('div.row', h('button.btn.secondary', { type: 'button', onclick: () => speak(ex.text, 0.9, ex.lang) }, '🔊 Écouter'),
      h('button.btn.ghost', { type: 'button', onclick: () => speak(ex.text, 0.6, ex.lang) }, '🐢 Plus lentement'))
    : h('div.row', h('button.btn.secondary', {
      type: 'button',
      onclick: (e) => {
        // Sans synthèse vocale : la phrase s'affiche 4 secondes (dictée « flash »).
        if (peekUsed++ >= 2) return;
        const p = h('p.peek', ex.text);
        e.target.after(p);
        setTimeout(() => p.remove(), 4000);
      },
    }, '👀 Voir la phrase 4 s (2 fois max)'));
  const diffBox = h('div.diff');
  if (tts) setTimeout(() => speak(ex.text, 0.9, ex.lang), 400);
  return {
    el: h('div', controls, area, diffBox),
    response: () => area.value,
    ready: () => area.value.trim().length > 0,
    lock: (on) => (area.disabled = on),
    focus: () => area.focus(),
    reveal: (res) => {
      clear(diffBox);
      add(diffBox, h('p.muted', 'Correction mot à mot :'), h('p', res.partial.words.map((w) => [
        h('span', { class: w.ok ? 'w-ok' : 'w-ko', title: w.ok ? '' : `Tu as écrit : ${w.given || '(rien)'}` }, w.word), ' ',
      ])));
    },
    mark: (res) => {
      clear(diffBox);
      const bad = res.partial.words.filter((w) => !w.ok).length;
      add(diffBox, h('p.muted', `${bad} mot${bad > 1 ? 's' : ''} à corriger. Les mots justes sont soulignés en vert :`),
        h('p', res.partial.words.map((w) => [h('span', { class: w.ok ? 'w-ok' : 'w-hidden' }, w.ok ? w.word : '•••'), ' '])));
    },
    unmark: () => {},
  };
}

/** Boutons d'écoute pour les exercices avec audio (anglais…). Lecture automatique à l'affichage. */
function audioRow(ex) {
  if (!ex.audio) return null;
  if (!canSpeak()) return h('p.muted.small', '🔇 La lecture audio n’est pas disponible sur cet appareil.');
  setTimeout(() => speak(ex.audio.text, 0.85, ex.audio.lang), 350);
  return h('div.row.audio-row',
    h('button.btn.secondary', { type: 'button', onclick: () => speak(ex.audio.text, 0.85, ex.audio.lang) }, '🔊 Écouter'),
    h('button.btn.ghost', { type: 'button', onclick: () => speak(ex.audio.text, 0.5, ex.audio.lang) }, '🐢 Plus lentement'));
}

/** Texte lu à voix haute pour un exercice (consigne, phrase, propositions). */
export function exerciseSpeech(ex) {
  const clean = (t) => String(t || '').replace(/\*\*/g, '').replace(/___/g, ', blanc, ').replace(/\p{Extended_Pictographic}/gu, '');
  const parts = [clean(ex.question)];
  if (ex.type === 'trous') parts.push(clean(ex.text));
  if (ex.type === 'vraifaux') parts.push(clean(ex.statement));
  if (ex.type === 'qcm') parts.push('Propositions : ' + ex.choices.map((c, i) => `${'ABCDEF'[i]}, ${clean(c)}`).join('. '));
  if (ex.type === 'identification') parts.push(ex.tokens.map(clean).join(' '));
  return parts.filter(Boolean).join('. ');
}

const WIDGETS = { qcm: qcmWidget, trous: trousWidget, ordre: ordreWidget, identification: identificationWidget, vraifaux: vraiFauxWidget, dictee: dicteeWidget };

// --- Série ------------------------------------------------------------------------

/**
 * @param {HTMLElement} root
 * @param {{chapter, exercises, title, onExit, onReplay, sourceLabel}} opts
 */
export function runSeries(root, opts) {
  const { chapter } = opts;
  // Défi chronométré : exercices fabriqués au fur et à mesure, un seul essai, chrono en pause pendant la correction.
  const timed = opts.timed || null;
  const penalty = opts.penalty || null; // séance de tirs au but : { shots, next }
  const exam = opts.exam || null; // brevet : { total, next } — 10 questions, un essai, sans indice
  const provider = timed?.next || penalty?.next || exam?.next || null;
  const subjectOf = (id) => (opts.subjectOf ? opts.subjectOf(id) : chapter.subject) || '';
  let shownAt = Date.now();
  const oneShot = !!provider; // un seul essai par question dans les mini-jeux
  const P = isFoot() || penalty || timed?.match ? footPhrase : phrase;
  let opponent = 0; // score de l'adversaire en mode match
  const exercises = provider ? [provider()].filter(Boolean) : opts.exercises;
  let remaining = timed ? timed.seconds : 0, running = false, ended = false, ticker = null;
  let index = 0, combo = 0, xpTotal = 0;
  const results = [];
  // Difficulté adaptative en temps réel (séries classiques) : opts.adapt(level) fabrique la question suivante.
  const adaptive = opts.adapt && !provider ? createAdaptive(opts.startLevel || 1) : null;
  const levelChip = adaptive ? h('span.level-chip', { 'aria-live': 'polite', title: 'Difficulté actuelle' }) : null;
  const allEvents = [];

  const progress = h('div.progress', h('div.bar'));
  const xpChip = h('span.chip-xp', '+' + unit(0));
  const shotsBar = penalty ? h('span.shots', Array.from({ length: penalty.shots }, () => h('i', '○'))) : null;
  const scoreboard = timed?.match ? h('span.scoreboard', h('b', '0'), ' – ', h('b', '0')) : null;
  const comboChip = h('span.combo', { hidden: true });
  const timerChip = h('span.timer', { hidden: !timed });
  const stage = h('div.stage');
  mount(root, 
    h('div.player-head',
      h('button.btn.ghost.icon', { type: 'button', title: 'Quitter', 'aria-label': 'Quitter la série', onclick: () => { const was = running; running = false; if (confirm('Quitter la série ? Tes réponses déjà données sont enregistrées.')) { ended = true; clearInterval(ticker); opts.onExit(); } else running = was; } }, '✕'),
      timerChip, scoreboard, progress, shotsBar, levelChip, opts.friend ? h('span.friend-chip', { title: 'Score à battre' }, `🎯 ${opts.friend.name} : ${opts.friend.score}`) : null, comboChip, xpChip),
    stage,
  );

  if (timed) {
    ticker = setInterval(() => {
      // L'élève a quitté la page (menu, retour…) : on arrête le chrono sans rien enregistrer.
      if (!stage.isConnected) { clearInterval(ticker); ended = true; return; }
      if (!running || ended) return;
      remaining = Math.max(0, remaining - 0.25);
      updateHead();
      if (remaining <= 0) { running = false; showEnd(); }
    }, 250);
  }

  function updateHead() {
    if (timed) {
      progress.firstChild.style.width = `${(remaining / timed.seconds) * 100}%`;
      progress.classList.toggle('urgent', remaining <= Math.min(10, timed.seconds * 0.25));
      timerChip.textContent = `⏱️ ${Math.ceil(remaining)} s`;
    } else if (penalty) progress.firstChild.style.width = `${(results.length / penalty.shots) * 100}%`;
    else progress.firstChild.style.width = `${(index / exercises.length) * 100}%`;
    xpChip.textContent = '+' + unit(xpTotal);
    if (shotsBar) results.forEach((r, i) => { const el = shotsBar.children[i]; if (el) { el.textContent = r.correct ? '⚽' : '✖'; el.className = r.correct ? 'in' : 'out'; } });
    if (scoreboard) { scoreboard.children[0].textContent = String(results.filter((r) => r.correct).length); scoreboard.children[1].textContent = String(opponent); }
    if (levelChip) levelChip.textContent = `Niveau ${'★'.repeat(adaptive.level)}${'☆'.repeat(3 - adaptive.level)}`;
    comboChip.hidden = combo < 2;
    comboChip.textContent = `🔥 ${combo} d’affilée`;
  }

  function showExercise() {
    updateHead();
    const ex = exercises[index];
    const chapterId = ex._chapterId || chapter.id;
    let attempt = 1, usedHint = false;
    shownAt = Date.now();
    const feedback = h('div.feedback', { 'aria-live': 'polite' });
    const validate = h('button.btn.primary.big', { type: 'button', disabled: true, onclick: submit }, 'Valider');
    const hintBtn = h('button.btn.ghost', { type: 'button', onclick: () => { usedHint = true; hintBox.hidden = false; hintBtn.hidden = true; } }, '💡 Un indice ?');
    const hintBox = h('div.hint', { hidden: true }, h('strong', '💡 Indice : '), md(ex.hint));
    const widget = WIDGETS[ex.type](ex, () => { validate.disabled = !widget.ready(); widget.unmark?.(); });
    const actions = h('div.actions', hintBtn, widget.reset ? h('button.btn.ghost', { type: 'button', onclick: () => widget.reset() }, '↺ Recommencer') : null, validate);

    const passage = ex.passage ? h('details.passage', { open: true },
      h('summary', '📖 ', ex.passageTitle || 'Le texte'),
      ...ex.passage.split(/\n+/).map((p) => h('p', p))) : null;

    mount(stage, h('article.card.exercise', { 'data-type': ex.type },
      h('div.ex-meta', h('span.tag', TYPE_LABELS[ex.type]), ex.notion && ex.notion !== TYPE_LABELS[ex.type] ? h('span.tag.soft', ex.notion) : null, ex._review ? h('span.tag.review', '🔁 À revoir') : null,
        h('button.read-btn', { type: 'button', title: 'Lire à voix haute', 'aria-label': 'Lire la consigne à voix haute', onclick: () => speak(exerciseSpeech(ex), 0.9) }, '🔊'),
        h('span.count', exam ? `Question ${index + 1} / ${exam.total}` : penalty ? `Tir ${index + 1} / ${penalty.shots}` : timed ? `n° ${index + 1}` : `${index + 1} / ${exercises.length}`)),
      passage,
      h('h2.question', md(ex.question || '')),
      ex.figure ? renderFigure(ex.figure) : null,
      audioRow(ex),
      widget.el,
      hintBox,
      actions,
      feedback,
    ));
    widget.focus?.();
    // Lecture automatique des consignes (réglage parents), sauf pour les exercices d'écoute.
    if (getState().settings.readAloud && canSpeak() && !ex.audio && ex.type !== 'dictee') setTimeout(() => speak(exerciseSpeech(ex), 0.9), 300);
    if (timed) running = true;
    if (oneShot) hintBtn.hidden = true;

    function submit() {
      if (validate.disabled) return;
      const res = checkAnswer(ex, widget.response());
      widget.lock(true);
      validate.hidden = true;
      hintBtn.hidden = true;
      if (timed) running = false;
      if (res.correct) return conclude(true, res);
      if (attempt === 1 && !oneShot) {
        attempt = 2;
        widget.mark?.(res);
        const accent = res.accentOnly ? h('p', '✏️ Tu as presque tout bon : vérifie juste les ', h('strong', 'accents'), ' !') : null;
        clear(feedback).className = 'feedback retry';
        add(feedback, 
          h('h3', '🤔 ', P.retry()),
          accent,
          h('p', h('strong', '💡 Indice : '), md(ex.hint)),
          h('div.actions', h('button.btn.primary', { type: 'button', onclick: retry }, 'Je réessaie')),
        );
        feedback.querySelector('button').focus();
      } else {
        conclude(false, res);
      }
    }

    function retry() {
      clear(feedback).className = 'feedback';
      widget.lock(false);
      validate.hidden = false;
      validate.disabled = !widget.ready();
      widget.focus?.();
    }

    function conclude(correct, res) {
      const { xp, events } = recordAnswer({ chapterId, exercise: ex, attempt, correct, score: res.score, combo: correct ? combo + 1 : 0, fromReview: !!ex._review, ms: Date.now() - shownAt, subject: subjectOf(chapterId) });
      combo = correct ? combo + 1 : 0;
      xpTotal += xp;
      allEvents.push(...events);
      results.push({ correct, attempt, usedHint, chapterId });
      // Ajustement de la difficulté pour la question suivante (jamais pour les erreurs à revoir).
      let levelChange = null;
      if (adaptive) {
        levelChange = adaptive.record({ correct, attempt });
        const upcoming = exercises[index + 1];
        if (upcoming && !upcoming._review) {
          const nx = opts.adapt(adaptive.level);
          if (nx) exercises[index + 1] = nx;
        }
      }
      widget.reveal?.(res);
      clear(feedback).className = `feedback ${correct ? 'ok' : 'learn'}`;
      if (!correct && timed?.match) opponent++;
      const last = exam ? results.length >= exam.total : penalty ? results.length >= penalty.shots : timed ? false : index === exercises.length - 1;
      const goNext = () => {
        if (ended) return;
        index++;
        if (last) return showEnd();
        if (provider) {
          const nx = !timed || remaining > 0 ? provider() : null;
          if (!nx) return showEnd();
          exercises.push(nx);
          return showExercise();
        }
        last ? showEnd() : showExercise();
      };
      const next = h('button.btn.primary.big', { type: 'button', onclick: goNext },
        last ? 'Voir mon résultat 🎉' : exam ? 'Question suivante →' : penalty ? 'Tir suivant ⚽' : timed ? 'Suivant ⚡' : correct ? 'Continuer →' : 'J’ai compris, on continue →');
      // En défi, une bonne réponse enchaîne automatiquement.
      if (timed && correct) setTimeout(() => { if (next.isConnected) goNext(); }, 650);
      if (penalty || timed?.match) feedback.prepend(goalScene(correct));
      if (correct) {
        add(feedback, 
          h('h3', '🎉 ', P.praise(), h('span.xp-gain', ` +${unit(xp)}`)),
          attempt === 2 ? h('p', 'Bien rattrapé ! Tu as su utiliser l’indice.') : null,
          ex.explanation ? h('p', md(ex.explanation)) : null,
        );
      } else {
        add(feedback, 
          h('h3', '🌱 ', P.learn()),
          ex.type !== 'dictee' ? h('p.answer', 'La bonne réponse : ', h('strong', md(describeAnswer(ex)))) : null,
          ex.explanation ? h('p', h('strong', 'Pourquoi ? '), md(ex.explanation)) : null,
          timed ? h('p.muted', '⏸️ Le chrono est en pause pendant que tu lis la correction.') : penalty || exam ? null : h('p.muted', '📌 Cet exercice est ajouté à « À revoir » pour t’entraîner encore.'),
        );
      }
      // Correction étape par étape (ouverte après une erreur), avec lecture audio des étapes.
      if (ex.steps?.length) {
        add(feedback, h('details.steps', { open: !correct || undefined },
          h('summary', '📝 Correction étape par étape'),
          h('ol', ex.steps.map((st) => h('li', md(st)))),
          readButton(() => [ex.question, ex.text || ex.statement || '', ...ex.steps].filter(Boolean), '🔊 Écouter la correction', 'Correction')));
      }
      if (levelChange) add(feedback, h('p.level-change', levelChange === 'up' ? '⬆️ Tu maîtrises : la prochaine question sera un peu plus difficile !' : '⬇️ On revient à un niveau plus facile pour bien consolider.'));
      add(feedback, h('div.actions', next));
      updateHead();
      next.focus();
    }
  }

  function showEnd() {
    if (ended) return;
    ended = true;
    opts.onFinish?.(results);
    running = false;
    clearInterval(ticker);
    updateHead();
    if (!timed) progress.firstChild.style.width = '100%';
    const good = results.filter((r) => r.correct).length;
    const firstTry = results.filter((r) => r.correct && r.attempt === 1).length;
    if (penalty && good === penalty.shots) bumpStat('penaltyPerfect');
    if (timed?.match && good > opponent) bumpStat('matchesWon');
    if ((timed?.match && good > opponent) || (timed && !timed.match && good >= 8)) trackMission({ kind: 'challenge-win' });
    // Révisions espacées : chaque chapitre travaillé est replanifié selon la réussite.
    if (!timed && !penalty && results.length) {
      const by = {};
      results.forEach((r) => { if (!r.chapterId || r.chapterId.startsWith('__')) return; (by[r.chapterId] ||= []).push(r.correct && r.attempt === 1 ? 1 : r.correct ? 0.6 : 0); });
      Object.entries(by).forEach(([id, v]) => updateSrs(id, v.reduce((a, b) => a + b, 0) / v.length));
    }
    let diploma = null;
    if (exam && good >= exam.pass) {
      diploma = { chapterId: chapter.id, title: chapter.title, subject: chapter.subjectName || '', score: good, total: exam.total, mention: good === exam.total ? 'Très bien' : good >= exam.total - 1 ? 'Bien' : 'Assez bien' };
      addDiploma(diploma);
    }
    const { bonus, events, badges: rawBadges, isRecord, best } = finishSeries({ chapterId: chapter.id, subject: chapter.subject, mode: opts.mode || (exam ? 'brevet' : 'series'), score: timed ? good : firstTry, total: results.length, timed: !!timed, recordKey: timed?.match ? `${chapter.id}:match` : undefined });
    const badges = rawBadges.map(badgeView);
    const banners = () => allEvents.map((e) => e.type === 'level-up' ? h('div.banner.level', `⬆️ ${isFoot() ? 'Promotion dans la division supérieure !' : `Niveau ${e.level} atteint !`}`) : e.type === 'daily-goal' ? h('div.banner.goal', '🎯 Objectif du jour atteint !') : null);
    const badgeBox = () => (badges.length ? h('div.new-badges', h('h3', isFoot() ? 'Nouveaux trophées' : 'Nouveaux badges'), badges.map((b) => h('div.badge.unlocked', h('span.emoji', b.emoji), h('strong', b.name), h('small', b.desc)))) : null);
    // Défi entre amis : comparaison et bouton de partage.
    const friendBox = () => (opts.friend ? h('div.banner.friend', good > opts.friend.score ? `🏆 Tu as battu ${opts.friend.name} (${opts.friend.score}) !` : good === opts.friend.score ? `🤝 Égalité avec ${opts.friend.name} (${opts.friend.score}) !` : `💪 ${opts.friend.name} a fait ${opts.friend.score}. Encore un essai pour le battre ?`) : null);
    const shareBtn = () => (opts.onShare ? h('button.btn.secondary', { type: 'button', onclick: () => opts.onShare(good) }, '📤 Défier un ami') : null);
    if (exam) {
      if (diploma) confetti();
      mount(stage, h('article.card.end',
        h('div.hero-emoji', diploma ? '🎓' : '📚'),
        h('h2', diploma ? `Brevet obtenu, mention ${diploma.mention} !` : good >= exam.pass - 2 ? 'Pas encore… mais tu y es presque !' : 'Pas encore… continue à t’entraîner, tu vas y arriver !'),
        h('p.big-score', `${good} / ${exam.total}`),
        h('p', diploma ? 'Ton diplôme est prêt : tu peux l’imprimer ou l’enregistrer en PDF.' : `Il faut ${exam.pass} bonnes réponses sur ${exam.total}. Relis la leçon, entraîne-toi et retente ta chance !`),
        h('p.xp-total', `+${unit(xpTotal)} gagnés`),
        ...banners(), badgeBox(),
        h('div.actions.center',
          diploma ? h('button.btn.primary.big', { type: 'button', onclick: () => opts.onDiploma?.() }, '🎓 Voir mon diplôme') : h('button.btn.primary.big', { type: 'button', onclick: opts.onReplay }, '🔄 Retenter le brevet'),
          h('button.btn.secondary', { type: 'button', onclick: opts.onLesson }, '📘 Revoir la leçon'),
          h('button.btn.ghost', { type: 'button', onclick: opts.onExit }, '🏠 Accueil'))));
      return;
    }
    if (penalty) {
      if (good >= 4) confetti();
      mount(stage, h('article.card.end',
        h('div.hero-emoji', good === penalty.shots ? '🏆' : good >= 3 ? '⚽' : '🧤'),
        h('h2', good === penalty.shots ? 'Sans faute ! Quel sang-froid !' : good >= 3 ? 'Belle séance de tirs au but !' : 'Le gardien était en forme… revanche ?'),
        h('div.shots.big', results.map((r) => h('i', { class: r.correct ? 'in' : 'out' }, r.correct ? '⚽' : '✖'))),
        h('p.big-score', `${good} tir${good > 1 ? 's' : ''} au but marqué${good > 1 ? 's' : ''} sur ${penalty.shots}`),
        h('p.xp-total', `+${unit(xpTotal)} gagnés`),
        ...banners(), badgeBox(),
        h('div.actions.center',
          h('button.btn.primary.big', { type: 'button', onclick: opts.onReplay }, '🥅 Nouvelle séance'),
          h('button.btn.secondary', { type: 'button', onclick: opts.onLesson }, '📘 Revoir la leçon'),
          h('button.btn.ghost', { type: 'button', onclick: opts.onExit }, '🏠 Accueil'))));
      return;
    }
    if (timed?.match) {
      const win = good > opponent, draw = good === opponent;
      if (win) confetti();
      mount(stage, h('article.card.end',
        h('div.hero-emoji', win ? '🏆' : draw ? '🤝' : '💪'),
        h('h2', win ? 'Victoire !' : draw ? 'Match nul, bien accroché !' : 'Défaite… mais on prépare la revanche !'),
        h('p.final-score', h('span', 'Toi'), h('b', `${good} – ${opponent}`), h('span', 'Adversaire')),
        h('p.muted', 'Chaque bonne réponse est un but pour toi, chaque erreur un but pour l’adversaire.'),
        isRecord ? h('div.banner.goal', `🏅 Nouveau record : ${buts(best)} !`) : h('p', `Ton record : ${buts(best)}`),
        friendBox(),
        h('p.xp-total', `+${unit(xpTotal)} gagnés`),
        ...banners(), badgeBox(),
        h('div.actions.center',
          h('button.btn.primary.big', { type: 'button', onclick: opts.onReplay }, '🏟️ Rejouer un match'),
          shareBtn(),
          h('button.btn.secondary', { type: 'button', onclick: opts.onLesson }, '📘 Revoir la leçon'),
          h('button.btn.ghost', { type: 'button', onclick: opts.onExit }, '🏠 Accueil'))));
      return;
    }
    if (timed) {
      if (isRecord) confetti();
      mount(stage, h('article.card.end',
        h('div.hero-emoji', isRecord ? '🏆' : '⚡'),
        h('h2', isRecord ? 'Nouveau record personnel !' : good ? 'Bien joué !' : 'Le chrono, ça s’apprivoise !'),
        h('p.big-score', `${good} bonne${good > 1 ? 's' : ''} réponse${good > 1 ? 's' : ''} en ${timed.seconds} s`),
        h('p', `Ton record sur ce chapitre : ${best}`),
        friendBox(),
        h('p.xp-total', `+${unit(xpTotal)} gagnés`),
        ...banners(), badgeBox(),
        h('div.actions.center',
          h('button.btn.primary.big', { type: 'button', onclick: opts.onReplay }, '⚡ Rejouer le défi'),
          shareBtn(),
          h('button.btn.secondary', { type: 'button', onclick: opts.onLesson }, '📘 Revoir la leçon'),
          h('button.btn.ghost', { type: 'button', onclick: opts.onExit }, '🏠 Accueil'))));
      return;
    }
    xpTotal += bonus;
    allEvents.push(...events);
    updateHead();
    const ratio = results.length ? good / results.length : 0;
    const stars = ratio === 1 && firstTry === results.length ? 3 : ratio >= 0.7 ? 2 : 1;
    if (stars === 3 || allEvents.some((e) => e.type === 'level-up')) confetti();

    mount(stage, h('article.card.end',
      h('div.stars', [1, 2, 3].map((s) => h('span', { class: s <= stars ? 'on' : '' }, '★'))),
      h('h2', endMessage(firstTry === results.length ? 1 : ratio)),
      h('p.big-score', `${good} / ${results.length} réussis`, h('small', ` (dont ${firstTry} du premier coup)`)),
      h('p.xp-total', `+${unit(xpTotal)} gagnés`, bonus ? h('small', ` (dont ${unit(bonus)} de bonus série parfaite)`) : null),
      ...allEvents.map((e) => e.type === 'level-up'
        ? h('div.banner.level', isFoot() ? '⬆️ Promotion dans la division supérieure !' : `⬆️ Niveau ${e.level} atteint ! Bravo !`)
        : e.type === 'daily-goal' ? h('div.banner.goal', '🎯 Objectif du jour atteint !') : null),
      badges.length ? h('div.new-badges', h('h3', 'Nouveaux badges'), badges.map((b) => h('div.badge.unlocked', h('span.emoji', b.emoji), h('strong', b.name), h('small', b.desc)))) : null,
      h('div.actions.center',
        h('button.btn.secondary', { type: 'button', onclick: opts.onLesson }, '📘 Revoir la leçon'),
        h('button.btn.primary.big', { type: 'button', onclick: opts.onReplay }, '🔄 Nouvelle série'),
        h('button.btn.ghost', { type: 'button', onclick: opts.onExit }, '🏠 Accueil')),
    ));
  }

  // Raccourci clavier : Entrée = bouton principal visible.
  root.onkeydown = (e) => {
    if (e.key !== 'Enter' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'BUTTON') return;
    const btn = [...stage.querySelectorAll('.btn.primary')].reverse().find((b) => !b.hidden && !b.disabled && b.offsetParent);
    if (btn) { e.preventDefault(); btn.click(); }
  };

  if (!exercises.length) { mount(stage, h('p', 'Aucun exercice disponible.')); return; }
  showExercise();
}
