// Vues et composants complémentaires : révision du jour, mission de la semaine, vestiaire, défis entre amis,
// rédaction, brevets et diplômes, rapport parents, code parent, lecture à voix haute des leçons.
import { h, md, mount, add, clear, toast, confetti, speak, canSpeak } from './dom.js';
import { ico } from './icons3d.js';
import {
  getState, setProfile, setSetting, notion, weekMission, dueChapterIds, dueReviewItems, activityLog, addRedaction, checkBadges,
} from '../core/state.js';
import { MISSION_REWARD, AVATAR_UNLOCKS, JERSEYS, jerseyOf } from '../core/missions.js';
import { getChapter, allChapters, aiStatus, aiRedaction, weaknesses } from '../core/generator.js';
import { SUBJECTS } from '../content/index.js';
import { todayKey, addDays, sha256 } from '../core/utils.js';
import { unit, badgeView } from '../core/theme.js';
import { masteryLabel } from '../core/gamification.js';
import { speakExplanation, stopSpeech, playerState, onPlayerChange } from './speech-player.js';
import { familyLink, pushNow, unlink, linkUrl, prettyCode, unreadMessages, markRead, accountLink, deviceInfo } from '../core/family.js';
import { PARENT_APP_URL } from '../core/family-api.js';
import { backupConfig, setupBackup, disableBackup, backupNow, listBackups, restoreBackup, encryptedFile, importEncryptedFile } from '../core/backup.js';
import qrcode from '../vendor/qrcode.js';

// ---------------------------------------------------------------------------------------------
// Avatar avec maillot (cercle coloré)
export { avatarEl } from './engage.js';

// ---------------------------------------------------------------------------------------------
// Cartes de l'accueil : révision du jour + mission de la semaine
export function reviewTodayCard() {
  const due = dueChapterIds().map(getChapter).filter(Boolean);
  if (!due.length) return null;
  return h('a.card.today-card', { href: '#/jouer/__jour' },
    ico('📅'),
    h('div',
      h('strong', 'Ta révision du jour (≈ 5 min)'),
      h('p.muted', `À revoir pour bien retenir : ${due.slice(0, 3).map((c) => `${c.emoji} ${c.title}`).join(' · ')}${due.length > 3 ? '…' : ''}`)),
    h('span.btn.primary', 'Réviser'));
}

export function missionCard() {
  const w = weekMission();
  const m = w.mission;
  const pct = Math.round((w.progress / m.target) * 100);
  return h('section.card.mission-card', { class: w.done ? 'done' : '' },
    ico(w.done ? '✅' : m.emoji),
    h('div',
      h('small', '🗓️ Mission de la semaine'),
      h('strong', m.text),
      h('div.mbar', h('i', { style: { width: pct + '%' } })),
      h('p.muted.small', w.done ? `Mission accomplie ! +${unit(MISSION_REWARD)} 🎉 Nouvelle mission lundi.` : `${w.progress} / ${m.target} · Récompense : +${unit(MISSION_REWARD)}`)));
}

/** Série « révision du jour » : 2 ou 3 exercices de chaque chapitre à réviser. */
export function buildTodaySeries(buildSeries) {
  // 1) Erreurs dues aujourd'hui (Leitner), les plus fréquentes d'abord — au plus 4.
  const errors = dueReviewItems().slice(0, 4).map((r) => ({ ...r.exercise, _review: true, _chapterId: r.chapterId }));
  // 2) Chapitres dont la révision espacée tombe aujourd'hui.
  const due = dueChapterIds().map(getChapter).filter((c) => c && (c.generators?.length || c.exercises?.length)).slice(0, 4);
  const per = due.length <= 2 ? 4 : due.length === 3 ? 3 : 2;
  return [...errors, ...due.flatMap((c) => buildSeries(c, { count: per }).slice(0, per).map((e) => ({ ...e, _chapterId: c.id })))];
}

// ---------------------------------------------------------------------------------------------
// Personnalisation : boutique et nom d'équipe
export function lockerSection(onChange) {
  const s = getState();
  const club = h('input.text', { type: 'text', maxlength: 30, value: s.profile.club || '', placeholder: 'Le nom de ton équipe', 'aria-label': 'Mon équipe' });
  return h('section.card.locker',
    h('h2', '🎨 Personnalisation'),
    h('a.card.todo-row', { href: '#/boutique' }, ico('🛍️'), h('div', h('strong', 'La boutique'), h('small.muted', `Avatars, tenues, accessoires, badges, titres et thèmes · tu as 🪙 ${s.coins} pièces`)), h('span.chev', '›')),
    h('h3', 'Mon équipe'),
    h('div.row', club, h('button.btn.secondary', { type: 'button', onclick: () => { setProfile({ club: club.value.trim() }); toast('Enregistré ✅', 'ok'); onChange(); } }, 'Enregistrer')));
}

// ---------------------------------------------------------------------------------------------
// Défis entre amis
export function shareChallenge({ chapter, mode, score }) {
  const name = getState().profile.name || 'Un ami';
  const base = location.href.split('#')[0];
  const url = `${base}#/defi-ami?c=${encodeURIComponent(chapter.id)}&m=${mode}&s=${score}&n=${encodeURIComponent(name)}`;
  const what = `${score} bonne${score > 1 ? 's' : ''} réponse${score > 1 ? 's' : ''} en 60 s`;
  const text = `⚽ ${name} te défie sur CAP Études : ${what} sur « ${chapter.title} ». Bats mon score !`;
  if (navigator.share) {
    navigator.share({ title: 'Défi CAP Études', text, url }).catch(() => {});
  } else {
    navigator.clipboard?.writeText(`${text} ${url}`).then(() => toast('Lien du défi copié : colle-le dans un message ! 📋', 'ok'), () => prompt('Copie ce lien :', url));
  }
}

export function viewFriendChallenge(app, params, go) {
  const ch = getChapter(params.get('c') || '');
  const mode = 'defi';
  const score = Math.max(0, Math.min(99, Number(params.get('s')) || 0));
  const name = (params.get('n') || 'Un ami').slice(0, 20);
  if (!ch) return mount(app, h('section.card.empty', h('h1', 'Défi introuvable'), h('a.btn.primary', { href: '#/' }, 'Accueil')));
  mount(app, h('section.card.friend-invite',
    ico('⚡', 'hero'),
    h('h1', `${name} te lance un défi !`),
    h('p.big-score', `${score} bonne${score > 1 ? 's' : ''} réponse${score > 1 ? 's' : ''} en 60 secondes`),
    h('p', `Chapitre : ${ch.emoji} ${ch.title}`),
    h('p.muted', 'Chaque bonne réponse compte. Le chrono se met en pause pendant les corrections. Prêt ?'),
    h('button.btn.primary.big', { type: 'button', onclick: () => go(`#/jouer/${ch.id}?src=${mode}&ami=${encodeURIComponent(name)}&score=${score}`) }, '🔥 Relever le défi')));
}

// ---------------------------------------------------------------------------------------------
// Lecture à voix haute d'une leçon
export function lessonSpeech(ch) {
  const l = ch.lesson || {};
  const clean = (t) => String(t || '').replace(/\*\*/g, '').replace(/\p{Extended_Pictographic}/gu, '');
  return [ch.title, l.intro, ...(l.rules || []).map((r) => `${r.title}. ${r.text} Exemples : ${(r.examples || []).join('. ')}`),
    (l.pitfalls || []).length ? 'Pièges fréquents : ' + l.pitfalls.join('. ') : '', l.tip ? 'Astuce : ' + l.tip : ''].map(clean).filter(Boolean).join('. ');
}
/** Bouton « Écouter » : lit le texte (formules comprises), devient « Arrêter » pendant sa lecture. */
export function readButton(textFn, label = '🔊 Écouter la leçon', name = 'Leçon') {
  if (!canSpeak()) return null;
  let mine = false;
  const b = h('button.btn.ghost.small', { type: 'button', 'aria-pressed': 'false', onclick: () => {
    if (mine && playerState().status !== 'idle') { stopSpeech(); return; }
    speakExplanation(textFn(), { label: name }); mine = true; sync();
  } }, label);
  const sync = () => {
    if (!b.isConnected && mine) { off(); return; }
    const on = mine && playerState().status !== 'idle';
    if (!on) mine = false;
    b.textContent = on ? '⏹️ Arrêter la lecture' : label;
    b.setAttribute('aria-pressed', String(on));
  };
  const off = onPlayerChange(sync);
  return b;
}

// ---------------------------------------------------------------------------------------------
// Rédaction courte corrigée par l'IA
const SUJETS = [
  { t: 'Raconte ta première journée au collège.' },
  { t: 'Décris ton animal préféré (réel ou imaginaire) : son apparence, son caractère, ses habitudes.' },
  { t: 'Invente le début d’un conte : « Il était une fois, dans une forêt où les arbres parlaient… »' },
  { t: 'Un objet de ta chambre se met soudain à parler. Que te dit-il ?' },
  { t: 'Raconte un souvenir de vacances au passé (imparfait et passé simple).' },
];
const words = (t) => (t.trim().match(/[\p{L}’'-]+/gu) || []).length;

/** Vérification locale (sans IA) : quelques repères simples et bienveillants. */
function localFeedback(text) {
  const n = words(text);
  const sentences = text.split(/[.!?…]+/).filter((x) => x.trim()).length;
  const tips = [];
  const good = [];
  if (n >= 40) good.push(`Ton texte fait ${n} mots : bel effort de longueur !`); else tips.push(`Ton texte fait ${n} mots : essaie d’atteindre au moins 40 mots (environ 5 lignes).`);
  if (/^[A-ZÀÂÉÈÊÎÔÛÇ]/.test(text.trim())) good.push('Ton texte commence bien par une majuscule.'); else tips.push('Commence ton texte par une majuscule.');
  if (/[.!?…]\s*$/.test(text.trim())) good.push('Ta dernière phrase se termine par un point.'); else tips.push('Termine ta dernière phrase par un point.');
  const links = (text.toLowerCase().match(/\b(puis|ensuite|soudain|enfin|alors|mais|car|donc|d’abord|tout à coup|finalement)\b/g) || []).length;
  if (links >= 2) good.push('Tu utilises des mots de liaison (puis, soudain, enfin…) : ton récit est bien enchaîné.'); else tips.push('Ajoute des mots de liaison : d’abord, puis, soudain, enfin…');
  if (sentences >= 4) good.push(`Tu as écrit ${sentences} phrases.`);
  return {
    encouragement: 'Bravo d’avoir écrit ! Voici une première relecture automatique. Avec l’IA activée (espace parents), tu obtiens une correction détaillée.',
    points_forts: good, a_ameliorer: tips.slice(0, 2), corrections: [],
    conseil: 'Relis-toi à voix haute : tu entendras les phrases trop longues et les mots oubliés.',
  };
}

function feedbackView(f) {
  return h('div.feedback-box',
    h('p.encouragement', '💬 ', f.encouragement),
    f.points_forts?.length ? h('div', h('h3', '⭐ Tes points forts'), h('ul', f.points_forts.map((x) => h('li', x)))) : null,
    f.a_ameliorer?.length ? h('div', h('h3', '🎯 Pour progresser'), h('ul', f.a_ameliorer.map((x) => h('li', x)))) : null,
    f.corrections?.length ? h('div', h('h3', '✏️ Corrections'), h('ul.corrections', f.corrections.map((c) => h('li', h('span.w-ko', c.extrait), ' → ', h('span.w-ok', c.correction), c.regle ? h('small', ` — ${c.regle}`) : null)))) : null,
    f.conseil ? h('p.tip', h('strong', '💡 Conseil : '), f.conseil) : null);
}

export async function viewRedaction(app) {
  const st = await aiStatus();
  const s = getState();
  const list = SUJETS;
  let topic = list[0].t;
  const area = h('textarea.text.redaction', { rows: 9, placeholder: 'Écris ton texte ici (au moins 5 lignes)…', spellcheck: 'true', autocapitalize: 'sentences' });
  const counter = h('span.muted.small', '0 mot');
  const result = h('div');
  const choose = h('div.suggestions', list.map((x, i) => h('button.chip', { type: 'button', class: i === 0 ? 'selected' : '', onclick: (e) => {
    topic = x.t; choose.querySelectorAll('.chip').forEach((c) => c.classList.remove('selected')); e.currentTarget.classList.add('selected'); topicEl.textContent = x.t;
  } }, x.t.length > 55 ? x.t.slice(0, 52) + '…' : x.t)));
  const topicEl = h('p.topic', topic);
  area.addEventListener('input', () => { const n = words(area.value); counter.textContent = `${n} mot${n > 1 ? 's' : ''}${n < 40 ? ' (objectif : 40)' : ' ✅'}`; });
  const btn = h('button.btn.big', { type: 'button', class: st.ai ? 'ai' : 'primary', onclick: send }, st.ai ? '✨ Faire corriger par l’IA' : '✅ Vérifier mon texte');

  async function send() {
    const text = area.value.trim();
    if (words(text) < 10) { toast('Écris au moins quelques phrases 🙂', 'warn'); area.focus(); return; }
    btn.disabled = true;
    mount(result, h('div.card.loading', h('div.spinner'), h('p', 'Je lis ton texte attentivement…')));
    let fb;
    try { fb = st.ai ? await aiRedaction({ topic, text }) : localFeedback(text); }
    catch (e) { toast(e.message + ' Relecture automatique à la place.', 'warn', 5000); fb = localFeedback(text); }
    btn.disabled = false;
    const events = addRedaction({ topic, text, feedback: fb });
    const badges = checkBadges().map(badgeView);
    mount(result, h('section.card', h('h2', '📝 Le retour sur ton texte'), feedbackView(fb), h('p.xp-total', `+${unit(20)} pour avoir écrit !`),
      events.some((e) => e.type === 'level-up') ? h('div.banner.level', '⬆️ Tu montes de niveau !') : null,
      badges.length ? h('div.banner.goal', `🏅 Nouveau badge : ${badges.map((b) => b.emoji + ' ' + b.name).join(', ')}`) : null));
    if (badges.length) confetti();
    result.scrollIntoView({ behavior: 'smooth' });
  }

  mount(app,
    h('a.back', { href: '#/atelier' }, '← Atelier'),
    h('section.card.redaction-card',
      h('h1', '✍️ Atelier d’écriture'),
      h('p', 'Choisis un sujet, écris environ 5 lignes, puis demande un retour. Pas de note : seulement des conseils pour progresser !'),
      h('label', 'Sujet'), choose, topicEl,
      area, h('div.row', counter),
      h('div.actions', btn),
      st.ai ? h('p.muted.small', '🔒 Ton texte est envoyé à l’IA uniquement pour être corrigé.') : h('p.muted.small', 'Astuce : un parent peut activer l’IA dans l’espace parents pour une correction détaillée.')),
    result,
    s.redactions.length ? h('section.card', h('h2', 'Mes rédactions'), h('ul.list', s.redactions.slice(0, 8).map((r) => h('li', h('span', `${r.date} · ${r.topic.slice(0, 60)}…`))))) : null);
}

// ---------------------------------------------------------------------------------------------
// Diplômes
export function viewDiploma(app, index) {
  const s = getState();
  const d = s.diplomas[Number(index) || 0];
  if (!d) return mount(app, h('section.card.empty', h('h1', 'Aucun diplôme pour l’instant'), h('p', 'Passe un brevet depuis la page d’un chapitre !'), h('a.btn.primary', { href: '#/' }, 'Accueil')));
  const date = new Date(d.date + 'T12:00:00').toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  mount(app,
    h('div.no-print', h('a.back', { href: '#/succes' }, '← Mes diplômes')),
    h('article.diploma', { style: { '--jersey': jerseyOf(s.profile.jersey).css } },
      h('div.diploma-inner',
        h('p.diploma-top', 'CAP Études · Brevet de chapitre'),
        h('div.diploma-seal', '🎓'),
        h('h1', 'Diplôme'),
        h('p', 'décerné à'),
        h('p.diploma-name', s.profile.name),
        h('p', 'pour avoir réussi le brevet'),
        h('p.diploma-title', `« ${d.title} »`),
        d.subject ? h('p.muted', d.subject) : null,
        h('p.diploma-score', `${d.score} / ${d.total} — mention ${d.mention}`),
        h('p.diploma-date', `Le ${date}`),
        h('p.diploma-sign', '📚 L’équipe de CAP Études'))),
    h('div.actions.center.no-print',
      h('button.btn.primary.big', { type: 'button', onclick: () => window.print() }, '🖨️ Imprimer / enregistrer en PDF'),
      h('a.btn.ghost', { href: '#/' }, '🏠 Accueil')),
    h('p.muted.small.center.no-print', 'Sur iPhone : touche « Imprimer », puis écarte deux doigts sur l’aperçu pour obtenir un PDF à partager.'));
}

export function diplomasSection() {
  const s = getState();
  return h('section.card',
    h('h2', `🎓 Mes diplômes (${s.diplomas.length})`),
    s.diplomas.length
      ? h('ul.list', s.diplomas.slice(0, 30).map((d, i) => h('li', h('span', `${d.date} · ${d.title} · ${d.score}/${d.total} (${d.mention})`), h('a.btn.ghost.small', { href: `#/diplome/${i}` }, 'Voir'))))
      : h('p.muted', 'Passe le brevet d’un chapitre (bouton « 🎓 Brevet ») : 8 bonnes réponses sur 10 et le diplôme est à toi !'));
}

// ---------------------------------------------------------------------------------------------
// Code parent
const UNLOCK_KEY = 'app6e.parent-ok';
export const parentUnlocked = () => { try { return sessionStorage.getItem(UNLOCK_KEY) === '1'; } catch { return false; } };
export const lockParent = () => { try { sessionStorage.removeItem(UNLOCK_KEY); } catch { /* ignore */ } };
const pinHash = (pin) => sha256('mission6e:' + pin);

export function viewPinGate(app, onOk) {
  // Première visite : aucun code n'existe encore, la famille crée le sien (puis le confirme).
  if (!getState().settings.pinHash) return viewPinSetup(app, onOk);
  let code = '';
  const dots = h('div.pin-dots');
  const msg = h('p.muted', 'Entre le code parent pour continuer.');
  const render = () => { clear(dots); for (let i = 0; i < Math.max(6, code.length); i++) dots.append(h('i', { class: i < code.length ? 'on' : '' })); };
  const tryCode = () => {
    if (pinHash(code) === getState().settings.pinHash) {
      try { sessionStorage.setItem(UNLOCK_KEY, '1'); } catch { /* ignore */ }
      onOk();
      return true;
    }
    return false;
  };
  const fail = () => {
    msg.textContent = 'Code incorrect. Réessaie.'; msg.className = 'error'; code = ''; render();
    dots.classList.add('wrong-soft'); setTimeout(() => dots.classList.remove('wrong-soft'), 400);
  };
  const press = (k) => {
    if (k === '✓') { if (!tryCode()) fail(); return; }
    if (k === '⌫') code = code.slice(0, -1); else if (code.length < 8) code += k;
    render();
    if (code.length >= 4) tryCode(); // déverrouille dès que le code est bon
  };
  mount(app, h('section.card.pin-gate',
    ico('🔒', 'hero'), h('h1', 'Espace parents'), msg, dots,
    h('div.pin-pad', ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✓'].map((k) => h('button.pin-key', { type: 'button', 'aria-label': k === '⌫' ? 'Effacer' : k === '✓' ? 'Valider' : k, onclick: () => press(k) }, k))),
    h('a.btn.ghost', { href: '#/' }, '← Retour')));
  render();
  const onKey = (e) => { if (!document.body.contains(dots)) return document.removeEventListener('keydown', onKey); if (/^\d$/.test(e.key)) press(e.key); if (e.key === 'Backspace') press('⌫'); if (e.key === 'Enter') press('✓'); };
  document.addEventListener('keydown', onKey);
}

/** Création du code parent (4 à 8 chiffres), saisi deux fois. */
function viewPinSetup(app, onOk) {
  let code = '', first = null;
  const dots = h('div.pin-dots');
  const title = h('h1', 'Créer le code parent');
  const msg = h('p.muted', 'Choisis un code de 4 à 8 chiffres. Il protège l’espace parents (suivi, réglages, liaison). Garde-le pour toi !');
  const render = () => { clear(dots); for (let i = 0; i < Math.max(6, code.length); i++) dots.append(h('i', { class: i < code.length ? 'on' : '' })); };
  const press = (k) => {
    if (k === '⌫') { code = code.slice(0, -1); render(); return; }
    if (k !== '✓') { if (code.length < 8) code += k; render(); return; }
    if (!/^\d{4,8}$/.test(code)) { msg.textContent = 'Le code doit contenir 4 à 8 chiffres.'; msg.className = 'error'; return; }
    if (first === null) {
      first = code; code = ''; render();
      title.textContent = 'Confirme le code';
      msg.textContent = 'Tape le même code une deuxième fois, puis valide ✓.'; msg.className = 'muted';
      return;
    }
    if (code !== first) {
      first = null; code = ''; render();
      title.textContent = 'Créer le code parent';
      msg.textContent = 'Les deux codes ne correspondent pas. Recommence.'; msg.className = 'error';
      return;
    }
    setSetting('pinHash', pinHash(code));
    try { sessionStorage.setItem(UNLOCK_KEY, '1'); } catch { /* ignore */ }
    toast('Code parent créé ✅', 'ok');
    onOk();
  };
  mount(app, h('section.card.pin-gate',
    ico('🔒', 'hero'), title, msg, dots,
    h('div.pin-pad', ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', '✓'].map((k) => h('button.pin-key', { type: 'button', 'aria-label': k === '⌫' ? 'Effacer' : k === '✓' ? 'Valider' : k, onclick: () => press(k) }, k))),
    h('a.btn.ghost', { href: '#/' }, '← Retour')));
  render();
  const onKey = (e) => { if (!document.body.contains(dots)) return document.removeEventListener('keydown', onKey); if (/^\d$/.test(e.key)) press(e.key); if (e.key === 'Backspace') press('⌫'); if (e.key === 'Enter') press('✓'); };
  document.addEventListener('keydown', onKey);
}

export function pinSettings() {
  const a = h('input.text', { type: 'password', inputmode: 'numeric', maxlength: 8, placeholder: 'Nouveau code (4 à 8 chiffres)', autocomplete: 'new-password' });
  const b = h('input.text', { type: 'password', inputmode: 'numeric', maxlength: 8, placeholder: 'Confirmer le nouveau code', autocomplete: 'new-password' });
  return h('div.pin-settings',
    h('label', '🔒 Changer le code parent'), a, b,
    h('div.actions',
      h('button.btn.secondary', { type: 'button', onclick: () => {
        if (!/^\d{4,8}$/.test(a.value)) return toast('Le code doit contenir 4 à 8 chiffres.', 'warn');
        if (a.value !== b.value) return toast('Les deux codes ne correspondent pas.', 'warn');
        setSetting('pinHash', pinHash(a.value)); a.value = b.value = ''; toast('Code parent modifié ✅', 'ok');
      } }, 'Enregistrer le code'),
      h('button.btn.ghost', { type: 'button', onclick: () => { lockParent(); location.hash = '#/'; } }, '🔒 Verrouiller maintenant')));
}

// ---------------------------------------------------------------------------------------------
// Rapport parents (7 derniers jours)
export function weeklyReport() {
  const log = activityLog();
  const days = Array.from({ length: 7 }, (_, i) => addDays(todayKey(), -6 + i));
  const rows = days.map((d) => ({ d, ...(log[d] || { answered: 0, correct: 0, ms: 0, xp: 0, subjects: {} }) }));
  const tot = rows.reduce((a, r) => ({ answered: a.answered + r.answered, correct: a.correct + r.correct, ms: a.ms + r.ms, xp: a.xp + r.xp }), { answered: 0, correct: 0, ms: 0, xp: 0 });
  const active = rows.filter((r) => r.answered > 0).length;
  const bySubject = {};
  rows.forEach((r) => Object.entries(r.subjects || {}).forEach(([k, v]) => { bySubject[k] = (bySubject[k] || 0) + v; }));
  const chapters = allChapters().filter((c) => notion(c.id).attempts > 0);
  const strong = chapters.filter((c) => notion(c.id).mastery >= 75).sort((a, b) => notion(b.id).mastery - notion(a.id).mastery);
  const weak = chapters.filter((c) => notion(c.id).mastery < 50).sort((a, b) => notion(a.id).mastery - notion(b.id).mastery);
  const minutes = Math.round(tot.ms / 60000);
  const rate = tot.answered ? Math.round((tot.correct / tot.answered) * 100) : 0;
  const advice = [];
  if (active < 3) advice.push('Encouragez des séances courtes mais régulières : 10 minutes, 4 à 5 jours par semaine, valent mieux qu’une longue séance.');
  if (weak.length) advice.push(`Proposez-lui de reprendre « ${weak[0].title} » : relire la leçon, puis une série « Revoir mes erreurs ».`);
  if (rate >= 80 && tot.answered > 20) advice.push('Excellent taux de réussite : il peut passer des brevets pour obtenir ses diplômes.');
  if (dueChapterIds().length) advice.push('Des révisions espacées l’attendent : la carte « Révision du jour » sur l’accueil.');
  if (!advice.length) advice.push('Continuez ainsi ! Félicitez ses efforts plus que ses résultats.');
  const subjName = (id) => SUBJECTS.find((x) => x.id === id)?.name || id;
  return { days: rows, tot, active, bySubject, strong, weak, minutes, rate, advice, subjName };
}

export function reportSection() {
  const r = weeklyReport();
  const s = getState();
  const max = Math.max(1, ...r.days.map((d) => d.answered));
  const dayName = (d) => new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'short' });
  const text = [
    `Bilan CAP Études de ${s.profile.name} (7 derniers jours)`,
    `- Jours d'entraînement : ${r.active} / 7`, `- Exercices : ${r.tot.answered} (réussite ${r.rate} %)`, `- Temps de travail estimé : ${r.minutes} min`,
    `- Points forts : ${r.strong.slice(0, 4).map((c) => c.title).join(', ') || '—'}`, `- À retravailler : ${r.weak.slice(0, 4).map((c) => c.title).join(', ') || '—'}`,
    `- Diplômes : ${s.diplomas.length} · Rédactions : ${s.redactions.length}`, '', 'Conseils :', ...r.advice.map((a) => '• ' + a),
  ].join('\n');
  return h('section.card.report',
    h('h2', `📊 Bilan de la semaine de ${s.profile.name}`),
    h('div.kpis', kpi('Jours actifs', `${r.active} / 7`), kpi('Exercices', r.tot.answered), kpi('Réussite', `${r.rate} %`), kpi('Temps', `${r.minutes} min`)),
    h('h3', 'Activité jour par jour'),
    h('div.week-bars', r.days.map((d) => h('div.week-bar', h('div.bar-col', h('i', { style: { height: Math.round((d.answered / max) * 100) + '%' } })), h('small', dayName(d.d)), h('small.muted', String(d.answered))))),
    Object.keys(r.bySubject).length ? h('p', h('strong', 'Par matière : '), Object.entries(r.bySubject).map(([k, v]) => `${r.subjName(k)} (${v})`).join(' · ')) : null,
    h('div.report-cols',
      h('div', h('h3', '💪 Points forts'), r.strong.length ? h('ul', r.strong.slice(0, 5).map((c) => h('li', `${c.emoji} ${c.title} — ${masteryLabel(notion(c.id).mastery, 1)}`))) : h('p.muted', 'Pas encore assez de données.')),
      h('div', h('h3', '🎯 À retravailler'), r.weak.length ? h('ul', r.weak.slice(0, 5).map((c) => h('li', `${c.emoji} ${c.title}${weaknesses(c.id).top[0] ? ' — ' + weaknesses(c.id).top[0] : ''}`))) : h('p.muted', 'Rien de préoccupant 👍'))),
    h('h3', '💡 Conseils'), h('ul', r.advice.map((a) => h('li', a))),
    h('div.actions.no-print',
      h('button.btn.secondary', { type: 'button', onclick: () => { document.documentElement.classList.add('print-report'); window.print(); setTimeout(() => document.documentElement.classList.remove('print-report'), 500); } }, '🖨️ Imprimer / PDF'),
      h('a.btn.secondary', { href: `mailto:?subject=${encodeURIComponent('Bilan CAP Études de ' + s.profile.name)}&body=${encodeURIComponent(text)}` }, '✉️ Envoyer par e-mail')));
}
function kpi(label, value) { return h('div.kpi', h('b', String(value)), h('span', label)); }


// ---------------------------------------------------------------------------------------------
// 📡 Application parents : liaison (QR code) + messages d'encouragement reçus
export function familySection() {
  const box = h('section.card.family');
  // Formulaire « compte parent » : identifiant + mot de passe (connexion directe sur le téléphone du parent).
  const accountForm = () => {
    const login = h('input.text', { type: 'email', placeholder: 'votre e-mail ou un identifiant', autocomplete: 'username', autocapitalize: 'none', maxlength: 80 });
    const pass = h('input.text', { type: 'password', placeholder: '8 caractères minimum', autocomplete: 'new-password', maxlength: 100 });
    const msg = h('p.small');
    const btn = h('button.btn.primary', { type: 'submit' }, '👤 Créer / relier mon compte parent');
    let canReset = false;
    const submit = async (reset) => {
      if (login.value.trim().length < 3) return toast('Choisissez un identifiant (votre e-mail par exemple).', 'warn');
      if (pass.value.length < 8) return toast('Mot de passe : 8 caractères minimum.', 'warn');
      btn.disabled = true; btn.textContent = 'Connexion…';
      try {
        const r = await accountLink(login.value, pass.value, reset);
        if (r.ok) { toast(r.reset ? 'Nouveau mot de passe enregistré ✅' : 'Compte parent relié ✅', 'ok', 4000); render(); return; }
        canReset = !!r.canReset;
        mount(msg, '⚠️ ' + r.error, canReset ? h('button.btn.ghost.small-btn', { type: 'button', onclick: () => { if (confirm('Remplacer le mot de passe de ce compte par celui que vous venez de saisir ? (Les autres enfants éventuellement rattachés devront être reliés à nouveau.)')) submit(true); } }, ' Mot de passe oublié ? Le remplacer') : null);
      } catch (err) { mount(msg, '⚠️ Connexion impossible (Internet ?) : ' + err.message); } finally { btn.disabled = false; btn.textContent = '👤 Créer / relier mon compte parent'; }
    };
    return h('form.account-form', { onsubmit: (e) => { e.preventDefault(); submit(false); } },
      h('label', 'Identifiant du parent'), login,
      h('label', 'Mot de passe'), pass,
      h('div.actions', btn), msg,
      h('p.small.muted', 'Même identifiant et même mot de passe pour plusieurs enfants : ils apparaîtront tous dans votre appli parents.'));
  };
  const where = () => {
    const d = deviceInfo();
    if (!d.ios) return null;
    return d.standalone
      ? h('p.small.ok-note', '✅ Vous êtes dans l’appli installée (icône sur l’écran d’accueil) : c’est bien ici que votre enfant travaille ? Alors la liaison est au bon endroit.')
      : h('p.small.warn-note', '⚠️ Vous êtes dans Safari. Sur iPhone, Safari et l’appli installée sur l’écran d’accueil ont des données séparées : si votre enfant utilise l’icône « CAP Études », faites la liaison depuis cette icône.');
  };
  const render = () => {
    const f = familyLink();
    if (!f.code || !f.account) {
      mount(box,
        h('h2', '📡 Application parents'),
        h('p', 'Suivez les progrès de votre enfant depuis votre propre téléphone, sans prendre le sien : activité du jour, temps de travail, réussite, points forts et faibles, diplômes, rédactions… et envoyez-lui des messages d’encouragement.'),
        where(),
        h('p', h('strong', 'Une seule fois, ici : '), 'créez votre compte parent. Ensuite, sur votre téléphone, ouvrez l’appli parents et connectez-vous avec le même identifiant et le même mot de passe.'),
        accountForm(),
        f.code ? qrDetails(f) : h('ul.small.muted',
          h('li', 'Seul un résumé de la progression est envoyé (jamais la clé IA ni le code parent).'),
          h('li', 'Vous pouvez délier à tout moment : les données en ligne sont alors effacées.')),
        f.code ? unlinkButton() : null);
      return;
    }
    const sync = f.lastSync ? `Dernier envoi : ${new Date(f.lastSync).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })}` : 'Pas encore envoyé';
    mount(box,
      h('h2', '📡 Application parents : reliée ✅'),
      h('p', '👤 Compte parent : ', h('strong', f.account)),
      h('p', 'Sur votre téléphone : ouvrez ', h('strong', 'CAP Études · Parents'), ' et connectez-vous avec cet identifiant et votre mot de passe.'),
      h('p', h('a', { href: PARENT_APP_URL, target: '_blank', rel: 'noopener' }, PARENT_APP_URL.replace('https://', ''))),
      h('p.small.muted', `${sync}${f.error ? ' · ⚠️ ' + f.error : ''}`),
      where(),
      qrDetails(f),
      h('div.actions',
        h('button.btn.secondary', { type: 'button', onclick: async () => { const r = await pushNow(); toast(r ? 'Progression envoyée ✅' : 'Envoi impossible pour le moment', r ? 'ok' : 'warn'); render(); } }, '🔄 Envoyer maintenant'),
        unlinkButton()));
  };
  const qrDetails = (f) => {
    const url = linkUrl(f.code);
    const qr = qrcode(0, 'M');
    qr.addData(url); qr.make();
    const qrBox = h('div.qr.family-qr');
    qrBox.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true, alt: 'QR code de liaison' });
    return h('details.family-alt',
      h('summary', 'Autre méthode : QR code ou code famille'),
      h('div.share-row', qrBox, h('div',
        h('p', 'Scannez ce QR code avec l’appareil photo du téléphone du parent, ou saisissez ce code dans l’appli parents :'),
        h('p.family-code', prettyCode(f.code)),
        h('p.small.muted', '⚠️ Gardez ce code pour vous : il donne accès au suivi.'))));
  };
  const unlinkButton = () => h('button.btn.ghost.danger', { type: 'button', onclick: async () => {
    if (!confirm('Délier l’application parents ? Le suivi à distance s’arrête et les données en ligne sont effacées.')) return;
    await unlink(); toast('Application parents déliée', 'ok'); render();
  } }, '✂️ Délier');
  render();
  return box;
}

/** Carte « message des parents » sur l'accueil de l'enfant. */
export function parentMessagesCard() {
  const msgs = unreadMessages();
  if (!msgs.length) return null;
  const m = msgs[msgs.length - 1];
  const card = h('section.card.parent-msg',
    ico('💌'),
    h('div',
      h('small', `Message de ${m.from || 'tes parents'}${msgs.length > 1 ? ` · ${msgs.length} nouveaux messages` : ''}`),
      h('p.msg-text', m.text),
      h('button.btn.primary', { type: 'button', onclick: () => { msgs.forEach((x) => markRead(x.id)); confetti(30); card.replaceWith(parentMessagesCard() || h('span')); } }, 'Merci ❤️')));
  return card;
}

// ---------------------------------------------------------------------------------------------
// 🛡️ Sauvegardes chiffrées (cloud personnel) — espace parents
export function backupSection() {
  const box = h('section.card.backup');
  const render = async () => {
    const cfg = backupConfig();
    const pass = h('input.text', { type: 'password', autocomplete: 'new-password', placeholder: 'Phrase secrète (8 caractères minimum)', 'aria-label': 'Phrase secrète de sauvegarde', maxlength: 100 });
    const fileIn = h('input', { type: 'file', accept: '.m6bak,application/octet-stream,application/json', hidden: true, onchange: async (e) => {
      const f = e.target.files[0];
      if (!f) return;
      const p = prompt('Phrase secrète de cette sauvegarde :');
      if (!p) return;
      try { await importEncryptedFile(await f.text(), p); toast('Progression restaurée ✅', 'ok'); location.hash = '#/'; } catch (err) { toast(err.message, 'warn', 6000); }
    } });
    const restoreFile = h('button.btn.ghost', { type: 'button', onclick: () => fileIn.click() }, '📂 Restaurer un fichier .m6bak');
    if (!cfg.enabled) {
      mount(box,
        h('h2', '🛡️ Sauvegardes chiffrées'),
        h('p', 'Une copie de la progression est chiffrée sur ce téléphone puis envoyée chaque jour dans votre espace famille. Sans votre phrase secrète, personne ne peut la lire (pas même le serveur).'),
        h('label', 'Choisissez une phrase secrète (à noter, elle sert à restaurer)'), pass,
        h('div.actions',
          h('button.btn.primary', { type: 'button', onclick: async (e) => {
            e.target.disabled = true;
            try { await setupBackup(pass.value); toast('Sauvegardes activées 🛡️', 'ok'); await backupNow().catch(() => {}); render(); } catch (err) { toast(err.message, 'warn'); e.target.disabled = false; }
          } }, '🛡️ Activer les sauvegardes'),
          restoreFile, fileIn));
      return;
    }
    let list = [];
    try { list = await listBackups(); } catch { /* hors ligne */ }
    mount(box,
      h('h2', '🛡️ Sauvegardes chiffrées : activées ✅'),
      h('p.small.muted', `Dernière sauvegarde : ${cfg.lastAt ? new Date(cfg.lastAt).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : 'jamais'}${cfg.lastError ? ' · ⚠️ ' + cfg.lastError : ''} · automatique chaque jour, 7 conservées.`),
      list.length ? h('ul.list', list.map((b) => h('li',
        h('span', `${new Date(b.at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })} · ${Math.round(b.size / 1024)} Ko`),
        h('button.btn.ghost.small-btn', { type: 'button', onclick: async () => {
          const p = prompt('Phrase secrète pour restaurer cette sauvegarde :');
          if (!p) return;
          if (!confirm('Remplacer la progression actuelle par cette sauvegarde ?')) return;
          try { await restoreBackup(b.id, p); toast('Progression restaurée ✅', 'ok'); location.hash = '#/'; } catch (err) { toast(err.message, 'warn', 6000); }
        } }, 'Restaurer')))) : h('p.small.muted', 'Aucune sauvegarde en ligne pour l’instant (l’appli doit être liée à l’espace parents).'),
      h('div.actions',
        h('button.btn.secondary', { type: 'button', onclick: async () => { try { await backupNow(); toast('Sauvegarde envoyée ✅', 'ok'); render(); } catch (err) { toast(err.message, 'warn'); } } }, '☁️ Sauvegarder maintenant'),
        h('button.btn.secondary', { type: 'button', onclick: async () => {
          try {
            const blob = await encryptedFile();
            const a = h('a', { href: URL.createObjectURL(blob), download: `mission6e-${new Date().toISOString().slice(0, 10)}.m6bak` });
            document.body.append(a); a.click(); a.remove();
            toast('Fichier chiffré prêt : enregistrez-le dans iCloud Drive ou Google Drive.', 'ok', 5000);
          } catch (err) { toast(err.message, 'warn'); }
        } }, '💾 Fichier chiffré (iCloud / Drive)'),
        restoreFile, fileIn,
        h('button.btn.ghost.danger', { type: 'button', onclick: () => { if (confirm('Désactiver les sauvegardes automatiques sur cet appareil ?')) { disableBackup(); render(); } } }, 'Désactiver')));
  };
  render();
  return box;
}

export { add, md };
