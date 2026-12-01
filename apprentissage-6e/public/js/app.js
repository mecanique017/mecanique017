// Application : routeur (#/...), en-tête, et toutes les vues.
import { h, md, clear, add, mount, toast, confetti } from './ui/dom.js';
import { avatarPicker } from './ui/avatar-picker.js';
import { DEFAULT_AVATAR, avatarName } from './content/avatars.js';
import { SHOP } from './core/rewards.js';
import { ico, chapterIco, iconPicker, iconGallery, applyIconStyle, ICON_STYLES, iconStyle, iconKey, SUBJECT_ICON } from './ui/icons3d.js';
import { runSeries } from './ui/player.js';
import {
  getState, onChange, setProfile, setSetting, notion, record, currentStreak, reviewItems, addCustomChapter, dueChapterIds, weekMission,
  dueReviewItems, dailyChallenge, recordDailyChallenge, DAILY_CHALLENGE, wasRecovered, storageHealth, recordListen, streakInfo, setGrade,
  removeCustomChapter, setCustomChapterIcon, checkBadges, exportData, importData, resetAll, poolCount, poolGet,
} from './core/state.js';
import { masteryLabel, DAILY_GOAL, levelFromMastery } from './core/gamification.js';
import {
  allChapters, getChapter, buildSeries, buildReviewSeries, suggestChapter, aiStatus, aiSeries, aiModule, weaknesses,
  purgeLegacyKeys, timedProvider, canChallenge, oneExercise, adaptiveLevel, dailyChallengeProvider,
} from './core/generator.js';
import { DOMAIN_ORDER, AI_SUBJECTS, SUBJECTS, GRADES, gradeInfo, UPCOMING_SUBJECTS } from './content/index.js';
import { todayKey } from './core/utils.js';
import { startFamilySync, onMessages } from './core/family.js';
import { viewProgression } from './ui/progression.js';
import { viewGraph } from './ui/graph-view.js';
import { gradePicker, gradeLabel, streakCard, questsCard, leagueCard, viewLeague, viewShop, equippedTitle, applySkin } from './ui/engage.js';
import { onPlayerChange, playerState } from './ui/speech-player.js';
import { autoBackup } from './core/backup.js';
import { logError, errorLog, clearErrorLog } from './core/errors.js';
import { isFoot, levelView, unit, buts, badgesView, applyTheme } from './core/theme.js';
import {
  avatarEl, reviewTodayCard, missionCard, buildTodaySeries, lockerSection, shareChallenge, viewFriendChallenge,
  lessonSpeech, readButton, viewRedaction, viewDiploma, diplomasSection, parentUnlocked, viewPinGate, pinSettings, reportSection, familySection, parentMessagesCard, backupSection,
} from './ui/extras.js';
import { viewJeux, viewPendu, viewCroises, viewTables, viewMemory, viewCarte, viewFiches, viewVacances, vacationPlan, finishVacationDay } from './ui/jeux.js';

const app = document.getElementById('app');
const header = document.getElementById('topbar');
const LEVEL_NAMES = { 1: 'Facile', 2: 'Moyen', 3: 'Difficile' };

// --- En-tête -----------------------------------------------------------------------
function renderHeader() {
  const s = getState();
  const lv = levelView(s.xp);
  const streak = currentStreak();
  const dailyPct = Math.min(100, Math.round((s.daily.date === todayKey() ? s.daily.xp : 0) / DAILY_GOAL * 100));
  mount(header, 
    h('a.brand', { href: '#/', 'aria-label': 'CAP Études, accueil' }, h('img.logo-img', { src: 'icons/favicon-64.png', alt: '', width: 32, height: 32 }), h('span', 'CAP Études')),
    h('div.stats',
      h('span.stat', { title: `Série : ${streak} jour(s) d’affilée` }, streak ? '🔥' : '🌑', h('b', String(streak))),
      h('span.stat.goal', { title: `Objectif du jour : ${DAILY_GOAL} XP`, style: { '--pct': dailyPct + '%' } }, '🎯', h('b', dailyPct + '%')),
      h('a.stat.level', { href: '#/succes', title: `${lv.title} – encore ${unit(lv.toNext)} pour ${isFoot() ? 'la division suivante' : 'le niveau suivant'}` },
        avatarEl(), h('span.lvl', lv.chip),
        h('span.xpbar', h('i', { style: { width: Math.round(lv.progress * 100) + '%' } })))),
  );
}
function navLink(href, icon, label, badge, also = []) {
  const hash = location.hash || '#/';
  const active = hash === href || (href !== '#/' && [href, ...also].some((p) => hash.startsWith(p)));
  return h('a', { href, class: active ? 'active' : '', 'aria-current': active ? 'page' : null }, ico(icon, 'tab'), h('span.lbl', label), badge ? h('span.pill', String(badge)) : null);
}

// --- Barre d'onglets (en bas, comme une appli) : 5 destinations claires, avec leur nom ---------
const tabbar = document.body.appendChild(h('nav.tabbar', { 'aria-label': 'Navigation principale' }));
function renderTabbar() {
  const s = getState();
  const playing = /^#\/(jouer|defi-ami)/.test(location.hash);
  tabbar.hidden = !s.profile.name || playing; // pas de distraction pendant une série
  document.body.classList.toggle('has-tabbar', !tabbar.hidden);
  mount(tabbar,
    navLink('#/', '🏠', 'Accueil', s.review.length || null, ['#/revoir']),
    navLink('#/matieres', '📚', 'Matières', null, ['#/matiere', '#/chapitre', '#/atelier', '#/redaction']),
    navLink('#/jeux', '🎮', 'Jeux', null, ['#/vacances']),
    navLink('#/succes', isFoot() ? '🏆' : '🏆', isFoot() ? 'Trophées' : 'Succès', null, ['#/diplome']),
    navLink('#/parent', '👪', 'Parents'));
}

// --- Composants ----------------------------------------------------------------------
function masteryBar(chapterId) {
  const n = notion(chapterId);
  return h('div.mastery', { title: `Maîtrise : ${n.mastery} %` },
    h('div.mbar', h('i', { style: { width: n.mastery + '%' } })),
    h('span', masteryLabel(n.mastery, n.attempts)));
}

function chapterCard(ch) {
  const n = notion(ch.id);
  return h('a.chapter', { href: `#/chapitre/${ch.id}`, style: { '--c': ch.color || '#7c5cff' } },
    chapterIco(ch),
    h('div',
      h('h3', ch.title),
      h('p.muted', n.attempts ? `${n.correct} / ${n.attempts} réussis` : 'Pas encore commencé'),
      masteryBar(ch.id)));
}

function loading(message) {
  const tips = ['L’IA invente des exercices rien que pour toi…', 'Elle vérifie l’orthographe deux fois…', 'Elle prépare des indices malins…', 'Encore quelques secondes…'];
  let i = 0;
  const p = h('p.muted', tips[0]);
  const timer = setInterval(() => { i = (i + 1) % tips.length; p.textContent = tips[i]; }, 3500);
  const el = h('div.card.loading', h('div.spinner'), h('h2', message), p);
  el.stop = () => clearInterval(timer);
  return el;
}

// --- Vues ------------------------------------------------------------------------------
/** ✏️ Mon profil : prénom et avatar (portraits 3D ou emojis), modifiables à tout moment. */
function viewProfile() {
  const s = getState();
  const name = h('input.text', { type: 'text', maxlength: 20, value: s.profile.name, 'aria-label': 'Ton prénom' });
  const owned = SHOP.filter((it) => it.category === 'avatar' && s.inventory.includes(it.id)).map((it) => it.visual);
  const saveName = () => {
    const v = name.value.trim();
    if (!v) { name.focus(); toast('Ton prénom ne peut pas être vide 🙂'); return; }
    if (v !== getState().profile.name) { setProfile({ name: v }); renderHeader(); toast('Prénom enregistré ✅', 'ok'); }
  };
  name.addEventListener('keydown', (e) => e.key === 'Enter' && saveName());
  mount(app,
    h('a.back', { href: '#/succes' }, '← Succès'),
    h('h1.page-title', '✏️ Mon profil'),
    h('section.card',
      h('label', 'Prénom'), h('div.row', name, h('button.btn.secondary', { type: 'button', onclick: saveName }, 'Enregistrer'))),
    h('section.card',
      h('h2', 'Mon avatar'),
      h('p.small.muted', 'Choisis un portrait dans les collections. Ton avatar s’affiche en haut de l’écran, dans les ligues et dans l’appli de tes parents.'),
      avatarPicker(s.avatar?.base || s.profile.avatar, (a) => { setProfile({ avatar: a }); renderHeader(); toast(`Nouvel avatar : ${avatarName(a)} ✅`, 'ok'); }, { extraEmojis: owned })),
    h('a.card.todo-row', { href: '#/boutique/tenue' }, ico('🛍️'), h('div', h('strong', 'Personnaliser dans la boutique'), h('small.muted', 'Tenues (couleur du cadre), accessoires, badges, titres et thèmes')), h('span.chev', '›')));
}

function viewOnboarding() {
  let avatar = DEFAULT_AVATAR;
  const input = h('input.text', { type: 'text', maxlength: 20, placeholder: 'Ton prénom', 'aria-label': 'Ton prénom' });
  // Avatars 3D par collections (animaux, héros, foot, aventuriers, grands esprits, emblèmes) + emojis.
  const grid = avatarPicker(avatar, (a) => { avatar = a; });
  const footBox = h('input', { type: 'checkbox' });
  let grade = '6e';
  const gradeBox = h('div.grade-chips.onboarding-grades', { role: 'radiogroup', 'aria-label': 'Ta classe' }, GRADES.map((g) => h('button.chip.grade-chip', {
    type: 'button', role: 'radio', 'aria-checked': String(g.id === grade), class: g.id === grade ? 'selected' : '',
    onclick: (e) => { grade = g.id; gradeBox.querySelectorAll('button').forEach((b) => { b.classList.remove('selected'); b.setAttribute('aria-checked', 'false'); }); e.currentTarget.classList.add('selected'); e.currentTarget.setAttribute('aria-checked', 'true'); },
  }, g.label)));
  const go = () => {
    const name = input.value.trim();
    if (!name) { input.focus(); toast('Écris ton prénom pour commencer 🙂'); return; }
    setProfile({ name, avatar });
    setGrade(grade);
    if (footBox.checked) setSetting('theme', 'foot');
    toast(`Bienvenue ${name} ! C’est parti 🚀`, 'ok');
    route();
  };
  input.addEventListener('keydown', (e) => e.key === 'Enter' && go());
  mount(app, h('section.card.onboarding',
    ico('🚀', 'hero'),
    h('h1', 'Bienvenue dans CAP Études !'),
    h('p', 'Ici, tu apprends les matières du collège et du lycée en jouant : des leçons courtes, des exercices variés, des points, des badges… et le droit de se tromper ! Chaque erreur t’aide à progresser.'),
    h('label', 'Comment t’appelles-tu ?'), input,
    h('label', 'Choisis ton avatar (tu pourras le changer quand tu veux) :'), grid,
    h('label', 'Ta classe :'), gradeBox,
    h('label.check.foot-choice', footBox, ' ⚽ Je suis fan de foot ! (active le mode foot : buts, divisions, tirs au but…)'),
    h('button.btn.primary.big', { type: 'button', onclick: go }, 'Commencer l’aventure')));
  input.focus();
}

/** Onglets de matières de l'accueil (+ « Mes modules » s'il y en a). */
function homeTabs() {
  const custom = getState().customChapters;
  const foot = isFoot();
  const tabs = SUBJECTS.filter((x) => !x.onlyFoot || foot).map((x) => ({ id: x.id, name: x.name, emoji: x.emoji, color: x.color, domains: x.domains }));
  if (foot) tabs.sort((a, b) => (b.id === 'foot') - (a.id === 'foot')); // l'onglet Foot en premier
  if (custom.length) tabs.push({ id: 'perso', name: 'Mes modules', emoji: '✨', color: '#f39c12', domains: ['Mes modules'] });
  return tabs;
}

const myOrder = () => gradeInfo(getState().profile.grade).order;
/** Chapitres d'une matière accessibles à l'élève : sa classe et les classes précédentes. */
const reachable = (c) => gradeInfo(c.grade || '6e').order <= myOrder();
function subjectStats(subjectId) {
  const list = allChapters().filter((c) => c.subject === subjectId && (c.custom || reachable(c)));
  const ms = list.map((c) => notion(c.id));
  const mastery = list.length ? Math.round(ms.reduce((a, n) => a + n.mastery, 0) / list.length) : 0;
  return { count: list.length, started: ms.filter((n) => n.attempts > 0).length, mastery };
}

/** Tuile de matière (accueil + page Matières). */
function subjectTile(t) {
  const st = t.id === 'perso' ? { count: getState().customChapters.length, started: 0, mastery: 0 } : subjectStats(t.id);
  const g = getState().profile.grade;
  const atGrade = t.id === 'perso' ? 0 : allChapters().filter((c) => c.subject === t.id && (c.grade || '6e') === g).length;
  return h('a.subject-tile', { href: `#/matiere/${t.id}`, style: { '--c': t.color } },
    ico(t.emoji),
    h('strong', t.name),
    t.id !== 'perso' && !atGrade ? h('span.tag.soft.tile-tag', 'Révisions') : null,
    h('div.mbar', h('i', { style: { width: st.mastery + '%' } })),
    h('small', t.id === 'perso' ? `${st.count} module${st.count > 1 ? 's' : ''}` : `${st.started} / ${st.count} chapitres`));
}

/** Ligne de la liste « À faire » de l'accueil. */
function todoRow(href, emoji, title, sub, extra) {
  return h('a.todo-row', { href }, ico(emoji), h('div', h('strong', title), sub ? h('small.muted', sub) : null, extra || null), h('span.chev', '›'));
}

function viewHome() {
  const s = getState();
  const lv = levelView(s.xp);
  const tabs = homeTabs();
  const last = tabs.find((t) => t.id === s.settings.subject && t.id !== 'perso');
  const sug = suggestChapter(last ? last.id : null);
  const hour = new Date().getHours();
  const hello = hour < 12 ? 'Bonjour' : hour < 18 ? 'Bon après-midi' : 'Bonsoir';
  const streak = currentStreak();
  const dailyXp = s.daily.date === todayKey() ? s.daily.xp : 0;
  const dailyPct = Math.min(100, Math.round((dailyXp / DAILY_GOAL) * 100));

  // « À faire » : seulement ce qui est utile aujourd'hui.
  const due = dueChapterIds().map(getChapter).filter(Boolean);
  const w = weekMission();
  const dueErr = dueReviewItems().length;
  const chal = dailyChallenge();
  const todo = [
    due.length || dueErr ? todoRow('#/jouer/__jour', '📅', 'Révision du jour', `${dueErr ? `${dueErr} erreur${dueErr > 1 ? 's' : ''} à retravailler` : ''}${dueErr && due.length ? ' + ' : ''}${due.length ? `${due.length} chapitre${due.length > 1 ? 's' : ''} à revoir` : ''} · 5 min`) : null,
    todoRow('#/jouer/__defi', chal.rewarded ? '✅' : '⚡', 'Défi du jour (60 s)', chal.plays ? `Ton meilleur score aujourd’hui : ${chal.best}${chal.rewarded ? ' · bonus gagné' : ` · ${DAILY_CHALLENGE.rewardScore} bonnes réponses pour le bonus`}` : `Les mêmes questions pour tout le monde aujourd’hui · +${DAILY_CHALLENGE.reward} ${isFoot() ? 'points' : 'XP'}`),
    s.review.length ? todoRow('#/revoir', '🔁', `Corriger mes erreurs (${s.review.length})`, 'Refais les exercices ratés') : null,
    todoRow('#/matieres', w.done ? '✅' : w.mission.emoji, isFoot() ? 'Objectif du coach' : 'Mission de la semaine', w.done ? 'Accomplie, bravo !' : w.mission.text,
      w.done ? null : h('div.mbar.thin', h('i', { style: { width: Math.round((w.progress / w.mission.target) * 100) + '%' } }))),
  ].filter(Boolean);

  mount(app,
    h('section.home-hello',
      h('div.hello-row',
        h('a.avatar-edit', { href: '#/profil', 'aria-label': 'Modifier mon profil et mon avatar', title: 'Modifier mon avatar' }, avatarEl(true)),
        h('div',
          h('h1', `${hello} ${s.profile.name} !`),
          equippedTitle() ? h('p.title-chip', equippedTitle()) : null,
          h('p.muted', `${gradeLabel()} · ${lv.label} · ${streak ? `🔥 ${streak} jour${streak > 1 ? 's' : ''}` : 'Allume ta flamme 🔥'} · 🧊 ${streakInfo().freezes} · `, h('a', { href: '#/boutique' }, `🪙 ${s.coins}`)))),
      h('div.daily', h('span', dailyPct >= 100 ? '🎯 Objectif du jour atteint !' : `🎯 Objectif du jour : ${dailyPct} %`), h('div.mbar', h('i', { style: { width: dailyPct + '%' } })))),
    parentMessagesCard(),
    sug.chapter ? h('a.card.start-card', { href: `#/chapitre/${sug.chapter.id}`, style: { '--c': sug.chapter.color } },
      h('small', `▶️ ${sug.reason}`),
      h('strong', `${sug.chapter.emoji} ${sug.chapter.title}`),
      h('span.btn.primary.big', 'C’est parti !')) : null,
    questsCard(),
    todo.length ? h('section.todo', h('h2', '✅ À faire'), h('div.todo-list', todo)) : null,
    h('section.todo', h('h2', '🏆 Ma ligue'), h('div.todo-list', leagueCard(), h('a.todo-row', { href: '#/graphe' }, ico('🗺️'), h('div', h('strong', 'Carte des notions'), h('small.muted', 'Ton chemin de la 6e à la Terminale')), h('span.chev', '›')))),
    h('section.home-subjects',
      h('div.section-head', h('h2', '📚 Mes matières'), h('a.small', { href: '#/matieres' }, 'Tout voir ›')),
      h('div.subject-grid', sortedTiles(tabs).map(subjectTile))),
    gradeInfo(s.profile.grade).cycle === 'lycee' ? h('p.small.muted.upcoming', `Bientôt au lycée : ${UPCOMING_SUBJECTS.map((u) => `${u.emoji} ${u.name}`).join(' · ')}`) : null,
    installCard(),
  );
}

/** Matières ayant des chapitres dans la classe de l'élève en premier. */
function sortedTiles(tabs) {
  const g = getState().profile.grade;
  const has = (t) => allChapters().some((c) => c.subject === t.id && (c.grade || '6e') === g);
  return [...tabs].sort((a, b) => Number(has(b)) - Number(has(a)));
}

/** Onglet « Matières » : toutes les matières + ateliers. */
function viewSubjects() {
  mount(app,
    h('h1.page-title', '📚 Matières'),
    h('section.card', h('h2', '🎒 Ma classe'), gradePicker(() => viewSubjects())),
    h('a.card.todo-row.graph-link', { href: '#/graphe' }, ico('🗺️'), h('div', h('strong', 'Carte des notions'), h('small.muted', 'Les prérequis entre chapitres, de la 6e à la Terminale')), h('span.chev', '›')),
    h('div.subject-grid', sortedTiles(homeTabs()).map(subjectTile)),
    h('h2.page-sub', '🛠️ Ateliers'),
    h('div.todo-list',
      todoRow('#/redaction', isFoot() ? '🎙️' : '✍️', isFoot() ? 'Atelier du commentateur' : 'Atelier d’écriture', 'Écris 5 lignes et reçois des conseils'),
      todoRow('#/atelier', '✨', 'Créer un module avec l’IA', 'Une leçon et des exercices sur mesure')));
}

/** Page d'une matière : ses chapitres, rangés par thème. */
function viewSubject(id) {
  const t = homeTabs().find((x) => x.id === id);
  if (!t) return notFound();
  setSetting('subject', t.id);
  const chapters = allChapters().filter((c) => c.subject === t.id);
  const order = [...t.domains, ...DOMAIN_ORDER.filter((d) => !t.domains.includes(d))];
  const byDomain = (list) => order.map((d) => [d, list.filter((c) => c.domain === d)]).filter(([, l]) => l.length)
    .map(([d, l]) => h('section.domain', h('h2', d), h('div.chapter-list', l.map(chapterRow))));
  // Rangement par classe : la classe de l'élève, puis les révisions, puis « pour aller plus loin ».
  const me = myOrder();
  const ord = (c) => gradeInfo(c.grade || '6e').order;
  const mine = chapters.filter((c) => c.custom || ord(c) === me);
  const before = chapters.filter((c) => !c.custom && ord(c) < me);
  const after = chapters.filter((c) => !c.custom && ord(c) > me);
  const gradesIn = (list) => [...new Set(list.map((c) => gradeInfo(c.grade || '6e').label))].join(', ');
  const st = t.id === 'perso' ? null : subjectStats(t.id);
  const sug = t.id === 'perso' ? {} : suggestChapter(t.id);
  mount(app,
    h('a.back', { href: '#/matieres' }, '← Matières'),
    h('section.subject-head', { style: { '--c': t.color } },
      ico(t.emoji),
      h('div',
        h('h1', t.name),
        st ? h('p.muted', `${st.started} / ${st.count} chapitres commencés · maîtrise ${st.mastery} %`) : null,
        st ? h('div.mbar', h('i', { style: { width: st.mastery + '%' } })) : null)),
    sug.chapter ? h('a.card.start-card.slim', { href: `#/chapitre/${sug.chapter.id}`, style: { '--c': sug.chapter.color } },
      h('small', `▶️ Conseillé · ${sug.reason}`), h('strong', `${sug.chapter.emoji} ${sug.chapter.title}`)) : null,
    t.id !== 'perso' ? h('div.subject-links', h('a.btn.ghost.small-btn', { href: `#/graphe/${t.id}` }, '🗺️ Carte des notions')) : null,
    mine.length ? h('div', t.id === 'perso' ? null : h('h2.grade-title', `🎒 Ma classe : ${gradeInfo(getState().profile.grade).label}`), ...byDomain(mine))
      : t.id === 'perso' ? null : h('p.muted', `Pas encore de chapitre de ${t.name} pour ta classe : révise les années précédentes ci-dessous, d’autres chapitres arrivent bientôt.`),
    before.length ? h('details.grade-group', { open: !mine.length || undefined }, h('summary', `🔁 Révisions des classes précédentes (${gradesIn(before)})`), ...byDomain(before)) : null,
    after.length ? h('details.grade-group', h('summary', `🚀 Pour aller plus loin (${gradesIn(after)})`), ...byDomain(after)) : null,
    t.id === 'perso' && !chapters.length ? h('p.muted', 'Aucun module pour l’instant.') : null,
    t.id === 'perso' ? h('a.btn.secondary', { href: '#/atelier' }, '✨ Créer un module') : null);
}

/** Chapitre en ligne compacte : emoji, titre, niveau de maîtrise. */
function chapterRow(ch) {
  const n = notion(ch.id);
  const label = masteryLabel(n.mastery, n.attempts);
  return h('a.chapter-row', { href: `#/chapitre/${ch.id}`, style: { '--c': ch.color || '#7c5cff' } },
    chapterIco(ch),
    h('div', h('strong', ch.title), ch.track === 'specialite' ? h('small.spe', 'Spécialité') : null, h('div.mbar.thin', h('i', { style: { width: n.mastery + '%' } }))),
    h('span.tag', { class: n.attempts ? (n.mastery >= 70 ? 'ok' : 'soft') : 'new' }, label));
}

/** Guide « Ajouter à l'écran d'accueil » (iPhone/iPad, dans Safari, si l'app n'est pas encore installée). */
function installCard() {
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = window.navigator.standalone || window.matchMedia?.('(display-mode: standalone)').matches;
  let dismissed = false;
  try { dismissed = localStorage.getItem('app6e.install-dismissed') === '1'; } catch { /* ignore */ }
  if (!ios || standalone || dismissed) return null;
  const card = h('section.card.install-card',
    ico('📲'),
    h('div',
      h('strong', 'Installe CAP Études sur ton écran d’accueil'),
      h('p.small', 'Dans Safari, touche ', h('span.share', '⬆︎ Partager'), ' puis « Sur l’écran d’accueil ». L’appli s’ouvrira en plein écran et marchera même sans internet.')),
    h('button.btn.ghost.icon', { type: 'button', 'aria-label': 'Masquer', onclick: () => {
      try { localStorage.setItem('app6e.install-dismissed', '1'); } catch { /* ignore */ }
      card.remove();
    } }, '✕'));
  return card;
}

function viewChapter(id) {
  const ch = getChapter(id);
  if (!ch) return notFound();
  const n = notion(ch.id);
  const level = levelFromMastery(n.mastery);
  const l = ch.lesson || {};
  const rev = reviewItems(ch.id).length;
  const w = weaknesses(ch.id);
  const aiZone = h('div.ai-zone');

  aiStatus().then((st) => {
    if (!st.ai) {
      add(aiZone, h('p.muted.small', '✨ Les exercices IA s’activent quand un parent ajoute une clé API (espace parents). Le mode hors ligne reste illimité !'));
      return;
    }
    add(aiZone, 
      h('button.btn.ai', { type: 'button', onclick: () => go(`#/jouer/${ch.id}?src=ai`) },
        ch.id === 'lecture' ? '✨ Nouveau texte inédit (IA)' : ch.id === 'dictees' ? '✨ Nouvelles dictées (IA)' : '✨ Exercices inédits (IA)'),
      (w.top.length || rev) && ch.id !== 'lecture' ? h('button.btn.ai.ghost', { type: 'button', onclick: () => go(`#/jouer/${ch.id}?src=targeted`) }, '🎯 Série ciblée sur mes erreurs (IA)') : null,
    );
  });

  mount(app, 
    h('a.back', { href: `#/matiere/${homeTabs().some((t) => t.id === ch.subject) ? ch.subject : 'perso'}` }, '← ' + (homeTabs().find((t) => t.id === ch.subject)?.name || 'Matières')),
    h('section.card.lesson', { style: { '--c': ch.color || '#7c5cff' } },
      h('header.lesson-head',
        chapterIco(ch, 'big'),
        h('div', h('small', ch.domain + (ch.subjectName && ch.subjectName !== 'Français' ? ` · ${ch.subjectName}` : '')), h('h1', ch.title), masteryBar(ch.id))),
      h('div.quick-start',
        h('button.btn.primary', { type: 'button', onclick: () => go(`#/jouer/${ch.id}`) }, '▶️ M’entraîner'),
        h('button.btn.ghost', { type: 'button', onclick: () => app.querySelector('.train')?.scrollIntoView({ behavior: 'smooth' }) }, 'Défis ↓'),
        readButton(() => lessonSpeech(ch))),
      l.intro ? h('p.intro', md(l.intro)) : null,
      h('div.rules', (l.rules || []).map((r, i) => h('div.rule',
        h('h3', h('span.num', String(i + 1)), r.title),
        h('p', md(r.text)),
        (r.examples || []).length ? h('ul.examples', r.examples.map((e) => h('li', md(e)))) : null))),
      (l.pitfalls || []).length ? h('div.pitfalls', h('h3', '⚠️ Pièges fréquents'), h('ul', l.pitfalls.map((p) => h('li', md(p))))) : null,
      l.tip ? h('div.tip', h('strong', '💡 Astuce : '), md(l.tip)) : null),
    h('section.card.train',
      h('h2', 'S’entraîner'),
      h('p.muted', `Difficulté adaptée à ta maîtrise : ${LEVEL_NAMES[level]}. ${ch.custom ? `Module personnalisé (${ch.exercises.length + poolGet(ch.id).length} exercices en réserve).` : 'Exercices générés à l’infini, jamais deux séries identiques !'}`),
      h('div.actions',
        h('button.btn.primary.big', { type: 'button', onclick: () => go(`#/jouer/${ch.id}`) }, '▶️ Lancer une série'),
        canChallenge(ch) ? h('button.btn.brevet', { type: 'button', onclick: () => go(`#/jouer/${ch.id}?src=brevet`) }, '🎓 Brevet', getState().diplomas.some((d) => d.chapterId === ch.id) ? h('small', ' · obtenu ✅') : null) : null,
        canChallenge(ch) && isFoot() ? h('button.btn.challenge.foot', { type: 'button', onclick: () => go(`#/jouer/${ch.id}?src=tab`) }, '🥅 Tirs au but') : null,
        canChallenge(ch) && isFoot() ? h('button.btn.challenge.foot', { type: 'button', onclick: () => go(`#/jouer/${ch.id}?src=match`) },
          '🏟️ Match 90 s', record(`${ch.id}:match`) ? h('small', ` · record ${buts(record(`${ch.id}:match`))}`) : null) : null,
        canChallenge(ch) && !isFoot() ? h('button.btn.challenge', { type: 'button', onclick: () => go(`#/jouer/${ch.id}?src=defi`) },
          '⚡ Défi 60 s', record(ch.id) ? h('small', ` · record ${record(ch.id)}`) : null) : null,
        rev ? h('button.btn.secondary', { type: 'button', onclick: () => go(`#/jouer/${ch.id}?src=review`) }, `🔁 Revoir mes erreurs (${rev})`) : null,
        h('span.levels', [1, 2, 3].map((lv) => h('button.btn.ghost.small', { type: 'button', title: `Forcer le niveau ${LEVEL_NAMES[lv]}`, onclick: () => go(`#/jouer/${ch.id}?niveau=${lv}`) }, '★'.repeat(lv))))),
      aiZone,
      ch.custom ? h('details.icon-change', h('summary', '🎨 Changer l’icône du module'),
        iconPicker(ch.icon || null, (k) => { setCustomChapterIcon(ch.id, k || iconKey(ch.emoji) || SUBJECT_ICON[ch.subjectName] || null); route(); })) : null,
      ch.custom ? h('button.btn.ghost.small.danger', { type: 'button', onclick: () => { if (confirm('Supprimer ce module ?')) { removeCustomChapter(ch.id); go('#/'); } } }, '🗑️ Supprimer ce module') : null),
  );
}

async function viewPlay(id, params) {
  const isAllReview = id === '__revoir';
  const isToday = id === '__jour';
  const ch = isAllReview ? { id: '__revoir', title: 'À revoir', emoji: '🔁' } : isToday ? { id: '__jour', title: 'Révision du jour', emoji: '📅' } : id === '__vac' ? { id: '__vac', title: 'Cahier de vacances', emoji: '☀️' } : id === '__defi' ? { id: '__defi', title: 'Défi du jour', emoji: '⚡' } : getChapter(id);
  if (!ch) return notFound();
  if (id === '__defi') {
    const dp = dailyChallengeProvider(todayKey(), { foot: isFoot() });
    if (!dp.chapters.length) { toast('Le défi du jour n’est pas disponible.', 'warn'); return go('#/'); }
    return runSeries(app, {
      chapter: { ...ch, title: `Défi du jour : ${dp.chapters.map((c) => c.emoji).join(' ')}` },
      timed: { seconds: DAILY_CHALLENGE.seconds, next: dp.next },
      subjectOf: (cid) => getChapter(cid)?.subject || '',
      mode: 'defi-jour',
      onFinish: (results) => {
        const r = recordDailyChallenge(results.filter((x) => x.correct).length);
        if (r.rewarded) toast(`⚡ Défi du jour réussi : +${DAILY_CHALLENGE.reward} ${isFoot() ? 'points' : 'XP'} !`, 'ok', 5000);
        else if (r.isRecord) toast(`Nouveau record du jour : ${r.best} !`, 'ok');
      },
      onExit: () => go('#/'), onLesson: () => go('#/progression'), onReplay: () => go('#/jouer/__defi', true),
    });
  }
  const src = params.get('src') || 'local';
  const level = Number(params.get('niveau')) || undefined;
  const subjectOf = (cid) => getChapter(cid)?.subject || '';
  // Défi lancé par un ami (lien partagé) : score à battre.
  const friend = params.get('ami') ? { name: params.get('ami').slice(0, 20), score: Math.max(0, Number(params.get('score')) || 0) } : null;
  let exercises;

  if (id === '__vac') {
    const d = Math.min(30, Math.max(1, Number(params.get('jour')) || 1));
    const plan = vacationPlan(d);
    exercises = plan.chapters.flatMap((c) => buildSeries(c, { count: 4 }).slice(0, 4).map((e) => ({ ...e, _chapterId: c.id })));
    const vch = { id: '__vac', title: `Cahier de vacances – jour ${d}`, emoji: '☀️' };
    return runSeries(app, {
      chapter: vch, exercises, subjectOf, mode: 'vacances',
      onFinish: () => finishVacationDay(d),
      onExit: () => go('#/vacances'), onLesson: () => go('#/vacances'), onReplay: () => go(`#/jeux/${plan.game.id}`),
    });
  }
  if (isToday) {
    exercises = buildTodaySeries(buildSeries);
    if (!exercises.length) { toast('Rien à réviser aujourd’hui : bravo ! 🎉', 'ok'); return go('#/'); }
    return runSeries(app, { chapter: ch, exercises, subjectOf, mode: 'jour', onExit: () => go('#/'), onLesson: () => go('#/'), onReplay: () => go('#/') });
  }
  if (src === 'brevet' && canChallenge(ch)) {
    return runSeries(app, {
      chapter: ch,
      exam: { total: 10, pass: 8, next: timedProvider(ch, Math.max(2, level || 2)) },
      mode: 'brevet',
      onExit: () => go(`#/chapitre/${ch.id}`),
      onLesson: () => go(`#/chapitre/${ch.id}`),
      onReplay: () => go(`#/jouer/${ch.id}?src=brevet`, true),
      onDiploma: () => go('#/diplome/0'),
    });
  }

  if (src === 'tab' && canChallenge(ch)) {
    return runSeries(app, {
      chapter: ch,
      penalty: { shots: 5, next: timedProvider(ch, level) },
      onExit: () => go(`#/chapitre/${ch.id}`),
      onLesson: () => go(`#/chapitre/${ch.id}`),
      onReplay: () => go(`#/jouer/${ch.id}?src=tab`, true),
    });
  }
  if (src === 'match' && canChallenge(ch)) {
    return runSeries(app, {
      chapter: ch,
      timed: { seconds: Math.min(120, Math.max(10, Number(params.get('duree')) || 90)), next: timedProvider(ch, level), match: true },
      friend,
      onShare: (score) => shareChallenge({ chapter: ch, mode: 'match', score }),
      onExit: () => go(`#/chapitre/${ch.id}`),
      onLesson: () => go(`#/chapitre/${ch.id}`),
      onReplay: () => go(`#/jouer/${ch.id}?src=match`, true),
    });
  }
  if (src === 'defi' && canChallenge(ch)) {
    return runSeries(app, {
      chapter: ch,
      timed: { seconds: Math.min(120, Math.max(10, Number(params.get('duree')) || 60)), next: timedProvider(ch, level) },
      friend,
      onShare: (score) => shareChallenge({ chapter: ch, mode: 'defi', score }),
      onExit: () => go(`#/chapitre/${ch.id}`),
      onLesson: () => go(`#/chapitre/${ch.id}`),
      onReplay: () => go(`#/jouer/${ch.id}?src=defi`, true),
    });
  }
  if (src === 'review' || isAllReview) {
    exercises = buildReviewSeries(isAllReview ? null : ch.id, 10);
    if (!exercises.length) { toast('Rien à revoir : bravo ! 🎉', 'ok'); return go(isAllReview ? '#/' : `#/chapitre/${ch.id}`); }
  } else if (src === 'ai' || src === 'targeted') {
    const box = loading(src === 'targeted' ? 'Je prépare une série ciblée sur tes erreurs…' : 'Je crée de nouveaux exercices…');
    mount(app, box);
    try {
      exercises = await aiSeries(ch, { count: 6, level, kind: src === 'targeted' ? 'targeted' : 'exercises' });
    } catch (e) {
      box.stop();
      toast(e.message + ' On continue avec le moteur hors ligne.', 'warn', 5000);
      exercises = buildSeries(ch, { level });
    }
    box.stop();
  } else {
    exercises = buildSeries(ch, { level });
  }
  if (!exercises.length) { toast('Aucun exercice disponible pour ce module.', 'warn'); return go(`#/chapitre/${ch.id}`); }

  const adaptiveOk = src === 'local' && !level && !isAllReview && ch.generators?.length && !ch.series;
  runSeries(app, {
    chapter: ch,
    exercises,
    subjectOf,
    adapt: adaptiveOk ? (lv) => oneExercise(ch, lv) : null,
    startLevel: adaptiveOk ? adaptiveLevel(ch.id) : null,
    mode: isAllReview || src === 'review' ? 'review' : 'series',
    onExit: () => go(isAllReview ? '#/' : `#/chapitre/${ch.id}`),
    onLesson: () => go(isAllReview ? '#/' : `#/chapitre/${ch.id}`),
    onReplay: () => (isAllReview ? go('#/revoir', true) : go(`#/jouer/${ch.id}${src === 'review' ? '?src=review' : src === 'local' ? '' : '?src=' + src}`, true)),
  });
}

function viewReview() {
  const items = reviewItems();
  if (!items.length) {
    mount(app, h('section.card.empty', ico('🌈', 'hero'), h('h1', 'Rien à revoir !'),
      h('p', 'Toutes tes erreurs ont été corrigées. Lance une nouvelle série pour continuer à progresser.'),
      h('a.btn.primary', { href: '#/' }, 'Retour à l’accueil')));
    return;
  }
  const by = {};
  items.forEach((r) => { by[r.chapterId] = (by[r.chapterId] || 0) + 1; });
  mount(app, h('section.card',
    h('h1', '🔁 À revoir'),
    h('p', 'Les exercices ratés reviennent ici. Réussis-les pour les faire disparaître : c’est la meilleure façon de ne plus refaire l’erreur !'),
    h('ul.list', Object.entries(by).map(([cid, n]) => {
      const c = getChapter(cid);
      return h('li', h('span', `${c?.emoji || '📘'} ${c?.title || cid}`), h('span.pill', String(n)),
        h('a.btn.ghost.small', { href: `#/jouer/${cid}?src=review` }, 'Revoir'));
    })),
    h('button.btn.primary.big', { type: 'button', onclick: () => go('#/jouer/__revoir') }, `Tout revoir (${Math.min(10, items.length)} exercices)`)));
}

function viewBadges() {
  const s = getState();
  const lv = levelView(s.xp);
  const BV = badgesView();
  mount(app, 
    h('section.card.level-card',
      h('a.avatar-edit', { href: '#/profil', 'aria-label': 'Modifier mon profil et mon avatar', title: 'Modifier mon avatar' }, avatarEl(true)),
      h('div', h('h1', `${s.profile.name} · ${lv.title}`),
        s.profile.club ? h('p', h('strong', `${isFoot() ? '⚽ Club' : '🏳️ Équipe'} : ${s.profile.club}`)) : null,
        h('p', isFoot() ? `${lv.label} · ${unit(s.xp)} · encore ${unit(lv.toNext)} pour monter de division` : `Niveau ${lv.level} · ${s.xp} XP · encore ${lv.toNext} XP pour le niveau ${lv.level + 1}`),
        h('div.xpbar.big', h('i', { style: { width: Math.round(lv.progress * 100) + '%' } })),
        h('a.btn.secondary.small-btn.profile-btn', { href: '#/profil' }, '✏️ Modifier mon profil'),
        h('p.muted', `🔥 Record de série : ${s.streak.best} jour(s) · ${s.stats.answered} exercices · ${s.stats.perfectSeries} série(s) parfaite(s)`))),
    h('section.card',
      h('h2', `🏆 ${isFoot() ? 'Trophées' : 'Badges'} (${s.badges.length} / ${BV.length})`),
      h('div.badges', BV.map((b) => {
        const got = s.badges.includes(b.id);
        return h('div.badge', { class: got ? 'unlocked' : 'locked' }, ico(got ? b.emoji : '🔒'), h('strong', b.name), h('small', b.desc));
      }))),
    h('a.card.todo-row.progress-link', { href: '#/boutique' }, ico('🛍️'), h('div', h('strong', 'La boutique'), h('small.muted', `Personnalise ton avatar · 🪙 ${s.coins} pièces`)), h('span.chev', '›')),
    h('a.card.todo-row.progress-link', { href: '#/progression' }, ico('📈'), h('div', h('strong', 'Ma progression'), h('small.muted', 'Activité, maîtrise par matière, erreurs fréquentes, défi du jour')), h('span.chev', '›')),
    diplomasSection(),
    lockerSection(() => { renderHeader(); viewBadges(); }),
  );
}

function viewAtelier() {
  const s = getState();
  const subject = h('select.text', AI_SUBJECTS.map((x) => h('option', { value: x }, x)));
  const request = h('textarea.text', { rows: 3, maxlength: 300, placeholder: 'Exemples : « les homophones c’est / s’est / ses / ces », « le complément du nom », « les fractions », « le passé composé »…' });
  const level = h('select.text', [1, 2, 3].map((l) => h('option', { value: l, selected: l === 2 }, LEVEL_NAMES[l])));
  const status = h('div');
  let pickedIcon = null; // null = automatique : icône de l'emoji proposé par l'IA, sinon celle de la matière
  const picker = iconPicker(null, (k) => { pickedIcon = k; });
  const btn = h('button.btn.ai.big', { type: 'button', onclick: create }, '✨ Créer mon module');
  const suggestions = [...(isFoot() ? ['les fractions avec le football', 'le passé composé en racontant un match', 'les records du sport et les grands nombres'] : []), 'les homophones c’est / s’est / sait', 'le complément du nom', 'les types de phrases', 'le passé composé', 'les mots invariables', 'la fable et sa morale'];

  async function create() {
    if (request.value.trim().length < 3) { request.focus(); toast('Décris ce que tu veux apprendre 🙂'); return; }
    btn.disabled = true;
    const box = loading('Je crée ta leçon et tes exercices…');
    mount(status, box);
    try {
      const ch = await aiModule({ subject: subject.value, request: request.value.trim(), level: Number(level.value) });
      ch.icon = pickedIcon || iconKey(ch.emoji) || SUBJECT_ICON[subject.value] || undefined;
      addCustomChapter(ch);
      const badges = checkBadges();
      if (badges.length) { confetti(); toast(`Nouveau badge : ${badges[0].emoji} ${badges[0].name}`, 'ok'); }
      toast('Module créé ! 🎉', 'ok');
      go(`#/chapitre/${ch.id}`);
    } catch (e) {
      mount(status, h('p.error', '😕 ', e.message));
    } finally {
      box.stop();
      btn.disabled = false;
    }
  }

  mount(app, h('section.card.atelier',
    h('h1', '✨ Atelier IA'),
    h('a.card.atelier-cta.inline', { href: '#/redaction' }, ico(isFoot() ? '🎙️' : '✍️'), h('div', h('strong', isFoot() ? 'Atelier du commentateur' : 'Atelier d’écriture'), h('p.muted', 'Écris un court texte et reçois un retour bienveillant.'))),
    h('p', 'Demande un module sur mesure : l’IA écrit une fiche de leçon et des exercices adaptés à la 6e. Le module est enregistré et tu peux en redemander à l’infini.'),
    h('div.ai-status'),
    h('label', 'Matière'), subject,
    h('label', 'Qu’aimerais-tu apprendre ou revoir ?'), request,
    h('div.suggestions', suggestions.map((t) => h('button.chip', { type: 'button', onclick: () => { request.value = t; subject.value = /fraction|nombres/.test(t) ? 'Mathématiques' : 'Français'; } }, t))),
    h('label', 'Difficulté'), level,
    h('details.icon-choose', h('summary', '🎨 Choisir l’icône du module (facultatif)'), picker),
    h('div.actions', btn),
    status),
  s.customChapters.length ? h('section.card', h('h2', 'Mes modules'), h('div.grid', s.customChapters.map(chapterCard))) : null);

  aiStatus().then((st) => {
    const zone = app.querySelector('.ai-status');
    if (!zone) return;
    if (!st.ai) {
      btn.disabled = true;
      add(zone, h('p.warn', '⚠️ La génération IA n’est pas encore configurée. Demande à un parent d’ajouter la clé API dans l’espace parents.'));
    }
  });
}

function viewParent() {
  if (!parentUnlocked()) return viewPinGate(app, () => viewParent());
  const s = getState();
  const chapters = allChapters();
  const name = h('input.text', { type: 'text', value: s.profile.name, maxlength: 20 });
  const fileInput = h('input', { type: 'file', accept: 'application/json', hidden: true, onchange: async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    try { importData(await f.text()); toast('Progression importée ✅', 'ok'); route(); } catch (err) { toast('Import impossible : ' + err.message, 'warn'); }
  } });
  const aiBox = h('div.ai-info', h('p.muted', 'Vérification…'));
  renderAiBox(aiBox);

  const recent = s.history.slice(0, 8);
  mount(app, 
    h('section.card',
      h('h1', '👪 Espace parents'),
      h('p.muted', 'Suivi de la progression, réglages et sauvegarde. Les données restent sur cet appareil (stockage local du navigateur).'),
      h('div.kpis',
        kpi('Exercices', s.stats.answered), kpi('Réussite', s.stats.answered ? Math.round(s.stats.correct / s.stats.answered * 100) + ' %' : '—'),
        kpi('XP', s.xp), kpi('Série record', s.streak.best + ' j'), kpi('À revoir', s.review.length))),
    h('section.card',
      h('h2', 'Maîtrise par notion'),
      h('table.table',
        h('thead', h('tr', h('th', 'Chapitre'), h('th', 'Exercices'), h('th', 'Maîtrise'), h('th', 'Points faibles'))),
        h('tbody', [...homeTabs()].flatMap((t) => [
          h('tr.group', h('td', { colspan: 4 }, `${t.emoji} ${t.name}`)),
          ...chapters.filter((c) => c.subject === t.id).map((c) => {
          const n = notion(c.id);
          const w = weaknesses(c.id).top.join(', ');
          return h('tr', h('td', `${c.emoji} ${c.title}`), h('td', `${n.correct}/${n.attempts}`), h('td', masteryBar(c.id)), h('td.small', w || '—'));
        })])))),
    recent.length ? h('section.card', h('h2', 'Dernières séries'), h('ul.list', recent.map((r) => {
      const c = getChapter(r.chapterId);
      return h('li', h('span', `${r.date} · ${c ? c.emoji + ' ' + c.title : 'À revoir'}`), h('span.pill', `${r.score}/${r.total} du 1er coup`));
    }))) : null,
    familySection(),
    backupSection(),
    reportSection(),
    h('section.card.share',
      h('h2', '📲 Partager / installer l’application'),
      h('div.share-row',
        h('img.qr', { src: 'icons/qr-code.png', alt: 'QR code vers CAP Études', width: 180, height: 180 }),
        h('div',
          h('p', 'Scanne ce QR code avec l’appareil photo d’un iPhone, d’un iPad ou d’un téléphone Android pour ouvrir CAP Études.'),
          h('p', h('strong', 'garage-mecanique17.fr/apprentissage-6e')),
          h('p.small.muted', 'Sur iPhone : dans Safari, Partager ⬆︎ → « Sur l’écran d’accueil » → Ajouter.')))),
    h('section.card',
      h('h2', 'Génération illimitée (IA)'), aiBox),
    h('section.card',
      h('h2', 'Réglages'),
      h('label', 'Prénom de l’élève'), h('div.row', name, h('button.btn.secondary', { type: 'button', onclick: () => { if (name.value.trim()) { setProfile({ name: name.value.trim() }); toast('Enregistré ✅', 'ok'); renderHeader(); } } }, 'Enregistrer')),
      h('label.check', h('input', { type: 'checkbox', checked: s.settings.tts !== false, onchange: (e) => setSetting('tts', e.target.checked) }), ' Lecture à voix haute des dictées (synthèse vocale)'),
      h('label.check', h('input', { type: 'checkbox', checked: !!s.settings.readAloud, onchange: (e) => setSetting('readAloud', e.target.checked) }), ' 🎙️ Lire automatiquement les consignes à voix haute (le bouton 🔊 reste toujours disponible)'),
      h('label.check', h('input', { type: 'checkbox', checked: isFoot(), onchange: (e) => { setSetting('theme', e.target.checked ? 'foot' : 'default'); applyTheme(); renderHeader(); } }), ' ⚽ Mode foot (buts, divisions, trophées, tirs au but, matchs et exercices sur le football)'),
      h('div.actions',
        h('button.btn.secondary', { type: 'button', onclick: download }, '💾 Exporter la progression'),
        h('button.btn.secondary', { type: 'button', onclick: () => fileInput.click() }, '📂 Importer'), fileInput,
        h('button.btn.ghost.danger', { type: 'button', onclick: () => { if (confirm('Effacer toute la progression ? Cette action est définitive.')) { resetAll(); go('#/', true); } } }, '🗑️ Tout réinitialiser')),
      pinSettings()),
    iconSettings(),
    healthSection(),
  );
}

/** 🎨 Charte graphique : style des icônes 3D (la couleur des pastilles suit le thème choisi dans la boutique). */
function iconSettings() {
  const cur = iconStyle();
  return h('section.card.icon-settings',
    h('h2', '🎨 Charte graphique : icônes'),
    h('p.small.muted', 'Les icônes 3D illustrent les matières, les chapitres, les jeux et les récompenses. La couleur des pastilles suit le thème (boutique ou mode foot).'),
    h('div.icon-style-choices', { role: 'radiogroup', 'aria-label': 'Style des icônes' }, ICON_STYLES.map(([id, label]) => h('label.icon-style', { 'data-style': id },
      h('input', { type: 'radio', name: 'icon-style', value: id, checked: cur === id, onchange: () => { setSetting('iconStyle', id); applyIconStyle(); renderTabbar(); route(); toast('Style des icônes enregistré ✅', 'ok'); } }),
      h('span.preview', ['equerre-compas', 'microscope', 'globe'].map((k) => (id === 'emoji' ? h('span.emoji', { 'aria-hidden': 'true' }, ['📐', '🔬', '🌍'][['equerre-compas', 'microscope', 'globe'].indexOf(k)]) : h('span.emoji.i3d', { 'aria-hidden': 'true' }, h('img', { src: `img/icons3d/${k}.webp`, alt: '', width: 48, height: 48 }))))),
      h('span', label)))),
    h('details', h('summary', 'Voir toutes les icônes disponibles'), iconGallery()));
}

/** 🩺 État de l'application : stockage, copie de secours, journal des erreurs d'interface. */
function healthSection() {
  const st = storageHealth();
  const errs = errorLog();
  const box = h('section.card',
    h('h2', '🩺 État de l’application'),
    h('ul.small',
      h('li', st.error ? `⚠️ Problème d’enregistrement : ${st.error}` : '✅ Enregistrement local : normal'),
      h('li', st.hasBackup ? '✅ Copie de secours locale : présente (mise à jour chaque jour)' : 'ℹ️ Copie de secours locale : créée à la prochaine activité'),
      h('li', `🔢 Format des données : version ${getState().version}`)),
    errs.length ? h('details',
      h('summary', `Journal des incidents (${errs.length})`),
      h('ul.small', errs.map((e) => h('li', `${new Date(e.at).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })} · ${e.where || 'accueil'} · ${e.message}`))),
      h('button.btn.ghost.small-btn', { type: 'button', onclick: () => { clearErrorLog(); box.replaceWith(healthSection()); } }, 'Vider le journal')) : h('p.small.muted', 'Aucun incident enregistré.'));
  return box;
}
/** Bloc « Génération IA » de l'espace parents : état + clé enregistrée sur l'appareil. */
async function renderAiBox(box) {
  const st = await aiStatus(true);
  const where = st.mode === 'server' ? 'via le serveur de l’ordinateur' : 'via le relais sécurisé du site';
  mount(box,
    st.ai
      ? h('p.ok-text', `✅ Génération IA active (${where}, modèle ${st.model}). ${poolCount()} exercices IA en réserve locale.`)
      : st.needsLink
        ? h('p.warn', '🔗 L’IA est disponible : reliez d’abord l’appli à l’espace parents (section « Application parents » ci-dessus) pour l’activer.')
        : h('p.warn', '⚠️ Génération IA indisponible pour le moment. Les exercices hors ligne restent illimités.'),
    h('p.small.muted', '🔒 Sécurité : la clé de l’IA est conservée uniquement sur le serveur. Elle n’est jamais enregistrée dans ce téléphone ni envoyée au navigateur. Chaque famille dispose d’un quota quotidien.'),
    h('details.small',
      h('summary', 'Sur ordinateur : utiliser le serveur Node'),
      h('ol',
        h('li', 'Copiez le fichier « .env.example » en « .env » à la racine du projet.'),
        h('li', 'Collez la clé : ANTHROPIC_API_KEY=sk-ant-…'),
        h('li', 'Lancez : npm start'))));
}

function kpi(label, value) { return h('div.kpi', h('b', String(value)), h('span', label)); }
function download() {
  const blob = new Blob([exportData()], { type: 'application/json' });
  const a = h('a', { href: URL.createObjectURL(blob), download: `progression-6e-${new Date().toISOString().slice(0, 10)}.json` });
  document.body.append(a); a.click(); a.remove();
}

function notFound() {
  mount(app, h('section.card.empty', h('h1', 'Oups, page introuvable'), h('a.btn.primary', { href: '#/' }, 'Retour à l’accueil')));
}

// --- Routeur -------------------------------------------------------------------------
function go(hash, force = false) {
  if (location.hash === hash && force) route();
  else location.hash = hash;
}

/** « Error boundary » : une vue qui plante n'emporte pas l'application, on affiche un écran de secours. */
function route() {
  try {
    routeUnsafe();
    focusPage();
  } catch (e) {
    showCrash(e);
  }
}
function showCrash(e) {
  logError(e, location.hash);
  console.error(e);
  try { renderHeader(); renderTabbar(); } catch { /* en-tête indisponible : on continue */ }
  mount(app, h('section.card.crash', { role: 'alert' },
    h('h1', { tabindex: '-1' }, '😵 Oups, cette page a eu un souci'),
    h('p', 'Pas de panique : ta progression est bien enregistrée. Tu peux revenir à l’accueil et continuer.'),
    h('div.actions',
      h('a.btn.primary', { href: '#/' }, '🏠 Retour à l’accueil'),
      h('button.btn.secondary', { type: 'button', onclick: () => location.reload() }, '🔄 Recharger'))));
  app.querySelector('h1')?.focus();
}
/** Accessibilité : à chaque changement de page, le lecteur d'écran est placé sur le titre. */
let firstRoute = true;
function focusPage() {
  if (firstRoute) { firstRoute = false; return; }
  if (/^#\/jouer/.test(location.hash)) return; // le moteur de séries gère son propre focus
  const t = app.querySelector('h1, h2');
  if (t) { t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); }
  document.title = `${t ? t.textContent.trim().slice(0, 50) + ' · ' : ''}CAP Études`;
}
function routeUnsafe() {
  applyTheme();
  applyIconStyle();
  applySkin();
  renderHeader();
  renderTabbar();
  window.scrollTo(0, 0);
  window.speechSynthesis?.cancel();
  app.onkeydown = null;
  if (!getState().profile.name) return viewOnboarding();
  const [path, query] = (location.hash.slice(1) || '/').split('?');
  const params = new URLSearchParams(query || '');
  const parts = path.split('/').filter(Boolean);
  switch (parts[0]) {
    case undefined: return viewHome();
    case 'matieres': return viewSubjects();
    case 'progression': return viewProgression(app);
    case 'graphe': return viewGraph(app, parts[1]);
    case 'boutique': return viewShop(app, parts[1] || 'accessoire', () => renderHeader());
    case 'ligue': return viewLeague(app);
    case 'matiere': return viewSubject(parts[1]);
    case 'chapitre': return viewChapter(parts[1]);
    case 'jouer': return viewPlay(parts[1], params);
    case 'revoir': return viewReview();
    case 'succes': return viewBadges();
    case 'profil': return viewProfile();
    case 'atelier': return viewAtelier();
    case 'parent': return viewParent();
    case 'jeux': {
      const g = parts[1];
      if (g === 'pendu') return viewPendu(app);
      if (g === 'croises') return viewCroises(app);
      if (g === 'tables') return viewTables(app);
      if (g === 'memory') return viewMemory(app);
      if (g === 'carte') return viewCarte(app);
      if (g === 'fiches') return viewFiches(app, parts[2]);
      return viewJeux(app);
    }
    case 'vacances': return viewVacances(app);
    case 'redaction': return viewRedaction(app);
    case 'diplome': return viewDiploma(app, parts[1]);
    case 'defi-ami': return viewFriendChallenge(app, params, go);
    default: return notFound();
  }
}

window.addEventListener('hashchange', route);
// Mode hors ligne / installation : enregistrement du service worker (ignoré si non supporté).
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => { /* l'app fonctionne aussi sans */ });
}
onChange((_, ev) => {
  if (ev.type !== 'profile') renderHeader();
  if (ev.type === 'mission-done') { confetti(); toast(`🗓️ ${isFoot() ? 'Objectif du coach' : 'Mission de la semaine'} accomplie : bravo !`, 'ok', 5000); }
});
// Erreurs non rattrapées (promesses, scripts) : journalisées, l'appli reste utilisable.
window.addEventListener('error', (e) => logError(e.error || e.message, location.hash));
window.addEventListener('unhandledrejection', (e) => logError(e.reason, location.hash));
// Sécurité : suppression de toute clé API laissée par une ancienne version (l'IA passe par le serveur).
purgeLegacyKeys();
// Demande au navigateur de ne pas effacer les données de l'appli (progression, journal) en cas de manque de place.
navigator.storage?.persist?.().catch(() => {});
if (wasRecovered()) setTimeout(() => toast('Ta progression a été restaurée depuis la copie de secours ✅', 'ok', 6000), 800);
onChange((_, ev) => { if (ev.type === 'storage-error') toast('⚠️ Mémoire du téléphone pleine : libère de la place pour que ta progression soit bien enregistrée.', 'warn', 8000); });
// Quête « écouter des explications » : chaque nouvelle lecture audio compte.
let wasIdle = true;
onPlayerChange(() => { const st = playerState().status; if (wasIdle && st === 'playing') recordListen(); wasIdle = st === 'idle'; });
onChange((_, ev) => { if (ev.type === 'quest-done') toast(`🎯 Quête terminée : ${ev.quests.map((q) => q.title).join(', ')} ! Récupère ta récompense sur l’accueil.`, 'ok', 5000); if (ev.type === 'streak-frozen') toast(`🧊 Ta série est sauvée : ${ev.days} gel${ev.days > 1 ? 's' : ''} utilisé${ev.days > 1 ? 's' : ''} !`, 'ok', 5000); });
// Synchronisation avec l'application parents + messages d'encouragement reçus.
startFamilySync();
// Sauvegarde chiffrée automatique (une fois par jour si activée et liée).
setTimeout(() => autoBackup(), 8000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') autoBackup(); });
onMessages((msgs) => {
  if (!msgs.length) return;
  toast(`💌 Nouveau message de ${msgs[msgs.length - 1].from || 'tes parents'} !`, 'ok', 5000);
  if (!location.hash || location.hash === '#/') route();
});
route();
