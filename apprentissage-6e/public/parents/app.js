// CAP Études · Parents — application sœur pour suivre la progression de son enfant à distance.
// Lit le résumé envoyé par l'appli de l'enfant (code famille secret) et permet d'envoyer des encouragements.
// Vanilla JS (modules ES), aucune dépendance de build. Données locales : liste des enfants + dernier résumé (hors ligne).
import { registerServiceWorker } from '../js/ui/sw-update.js';
import { h, mount, add, toast } from '../js/ui/dom.js';
import { rpc, cleanCode, prettyCode, linkUrl, isValidCode } from '../js/core/family-api.js';
import qrcode from '../js/vendor/qrcode.js';
import { mergeSnapshots } from '../js/core/merge.js';
import { avatarVisual, avatarField, openAvatarModal } from '../js/ui/avatar-picker.js';
import { DEFAULT_AVATARS, sanitizeAvatar, avatarName } from '../js/content/avatars.js';

/** Noms des matières (l'appli parents ne charge pas tout le contenu pédagogique). */
const SUBJECT_NAMES = {
  francais: 'Français', maths: 'Maths', sciences: 'Sciences', 'histoire-geo': 'Histoire-Géo', anglais: 'Anglais',
  'physique-chimie': 'Physique-chimie', svt: 'SVT', civisme: 'Civisme', culture: 'Culture générale', perso: 'Modules perso',
};

/** Avatar de l'enfant : portrait 3D (« p:… ») ou emoji. */
const kidAvatar = (a) => h('span.kid-av', { 'aria-hidden': 'true' }, avatarVisual(a || '🧒', '../'));

/** Résumé fusionné de tous les appareils de l'enfant (Safari, appli installée, tablette…). */
const GRADE_LABELS = { '6e': '6e', '5e': '5e', '4e': '4e', '3e': '3e', '2nde': 'Seconde', '1re': 'Première', Tle: 'Terminale' };
const view = (data) => mergeSnapshots(data?.devices, data?.snapshot) || data?.snapshot || {};

const app = document.getElementById('app');
const KEY = 'm6parents.v1';
const CACHE = 'm6parents.cache.';
const REFRESH_MS = 60 * 1000;

// --- Stockage local ---------------------------------------------------------------------------
const load = () => { try { return { children: [], current: null, from: '', ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return { children: [], current: null, from: '' }; } };
let db = load();
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch { /* navigation privée */ } };

// --- Avatar du parent (enregistré sur cet appareil ; avatar par défaut si aucun choix) -------------
const parentAvatar = () => sanitizeAvatar(db.avatar, DEFAULT_AVATARS.parent);
function setParentAvatar(ref) {
  db.avatar = sanitizeAvatar(ref, DEFAULT_AVATARS.parent);
  persist(); renderTopbarAvatar();
  toast(`Avatar : ${avatarName(db.avatar)} ✅`, 'ok', 2000);
}
/** Avatar du parent dans l'en-tête : un appui ouvre la modale de choix. */
function renderTopbarAvatar() {
  const bar = document.querySelector('.topbar');
  if (!bar) return;
  bar.querySelector('.parent-av')?.remove();
  bar.append(h('button.parent-av', {
    type: 'button', 'aria-label': `Mon avatar de parent : ${avatarName(parentAvatar())}. Changer`, title: 'Changer mon avatar',
    onclick: async () => { const r = await openAvatarModal({ value: parentAvatar(), role: 'parent', base: '../', title: 'Mon avatar de parent' }); if (r) { setParentAvatar(r); render(); } },
  }, h('span.avatar-jersey.has-portrait', avatarVisual(parentAvatar(), '../', { size: 96 }))));
}
const parentAvatarField = (label) => avatarField({ value: parentAvatar(), role: 'parent', base: '../', label, onChange: setParentAvatar });
const cacheGet = (code) => { try { return JSON.parse(localStorage.getItem(CACHE + code)); } catch { return null; } };
const cacheSet = (code, v) => { try { localStorage.setItem(CACHE + code, JSON.stringify(v)); } catch { /* plein */ } };
const currentChild = () => db.children.find((c) => c.code === db.current) || db.children[0] || null;

// --- Outils -------------------------------------------------------------------------------------
const todayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const addDays = (key, n) => { const d = new Date(key + 'T12:00:00'); d.setDate(d.getDate() + n); return todayKey(d); };
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const dayName = (d) => new Date(d + 'T12:00:00').toLocaleDateString('fr-FR', { weekday: 'short' });
const dateFr = (d) => (d ? new Date(d.length === 10 ? d + 'T12:00:00' : d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) : '');
function ago(iso) {
  if (!iso) return 'jamais';
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 90) return 'à l’instant';
  if (s < 3600) return `il y a ${Math.round(s / 60)} min`;
  if (s < 86400) return `il y a ${Math.round(s / 3600)} h`;
  const d = Math.round(s / 86400);
  return d === 1 ? 'hier' : `il y a ${d} jours`;
}
const MASTERY = [[90, 'Maîtrisé', '#00a37a'], [70, 'Solide', '#2f9e44'], [40, 'En progrès', '#d9822b'], [1, 'Débutant', '#d64545'], [0, 'À découvrir', '#9a98b5']];
const masteryOf = (m, attempts) => (attempts ? MASTERY.find(([min]) => m >= min) || MASTERY[3] : MASTERY[4]);
const kpi = (label, value, sub) => h('div.kpi', h('b', String(value)), h('span', label), sub ? h('small.muted', sub) : null);
const bar = (p, color) => h('div.pbar', h('i', { style: { width: Math.max(0, Math.min(100, p)) + '%', background: color || '' } }));
const sumLog = (log, days) => days.reduce((a, d) => { const r = log[d]; if (r) { a.answered += r.answered || 0; a.correct += r.correct || 0; a.ms += r.ms || 0; a.xp += r.xp || 0; if (r.answered || r.xp) a.active++; } return a; }, { answered: 0, correct: 0, ms: 0, xp: 0, active: 0 });

// --- Ajout d'un enfant -------------------------------------------------------------------------
async function addChild(rawCode) {
  const code = cleanCode(rawCode);
  if (/^\d{4,8}$/.test(code)) throw new Error('Ceci ressemble au code parent (celui qui ouvre l’espace Parents). Le code famille fait 20 lettres et chiffres : il s’affiche sur le téléphone de l’enfant après « 🔗 Lier l’application parents ».');
  if (!isValidCode(code)) throw new Error('Code incomplet : il doit contenir 20 caractères.');
  const data = await rpc('m6_pull', { p_code: code });
  if (!data) throw new Error('Aucun enfant trouvé avec ce code. Vérifiez-le dans l’appli de l’enfant (Parents → Application parents).');
  const p = data.snapshot?.profile || {};
  if (!db.children.some((c) => c.code === code)) db.children.push({ code, name: p.name || 'Mon enfant', avatar: p.avatar || '🧒', addedAt: new Date().toISOString() });
  db.current = code;
  persist();
  cacheSet(code, { ...data, fetchedAt: new Date().toISOString() });
  return p.name || 'Mon enfant';
}

// --- Connexion par compte parent (identifiant + mot de passe) -------------------------------------
async function login(id, password) {
  const r = await rpc('m6_login', { p_login: id, p_password: password });
  if (!r?.ok) throw new Error(r?.error || 'Connexion impossible');
  const codes = r.codes || [];
  if (!codes.length) throw new Error('Compte reconnu, mais aucun enfant n’y est rattaché. Sur le téléphone de l’enfant : 👪 Parents → 📡 Application parents → créez/reliez le compte avec ces identifiants.');
  const names = [];
  for (const c of codes) { try { names.push(await addChild(c)); } catch { /* enfant délié entre-temps */ } }
  db.login = String(id).trim().toLowerCase();
  db.current = cleanCode(codes[0]);
  persist();
  return names;
}

function loginForm(onDone) {
  const id = h('input.text', { type: 'email', placeholder: 'votre e-mail ou identifiant', autocomplete: 'username', autocapitalize: 'none', value: db.login || '', maxlength: 80 });
  const pass = h('input.text', { type: 'password', placeholder: 'mot de passe', autocomplete: 'current-password', maxlength: 100 });
  const btn = h('button.btn.primary.wide', { type: 'submit' }, 'Se connecter');
  return h('form.login-form', { onsubmit: async (e) => {
    e.preventDefault();
    btn.disabled = true; btn.textContent = 'Connexion…';
    try { const names = await login(id.value, pass.value); toast(`Connecté ✅ ${names.join(', ')}`, 'ok', 4000); onDone?.(); render(); } catch (err) { toast(err.message, 'warn', 9000); } finally { btn.disabled = false; btn.textContent = 'Se connecter'; }
  } }, h('label', 'Identifiant'), id, h('label', 'Mot de passe'), pass, h('div.actions', btn));
}

// --- Chargement --------------------------------------------------------------------------------
let loading = false;
async function refresh(silent = false) {
  const child = currentChild();
  if (!child || loading) return;
  loading = true;
  try {
    const data = await rpc('m6_pull', { p_code: child.code });
    if (!data) { if (!silent) toast('Ce lien a été supprimé depuis l’appli de l’enfant.', 'warn', 5000); return; }
    cacheSet(child.code, { ...data, fetchedAt: new Date().toISOString() });
    const p = data.snapshot?.profile;
    if (p && (p.name !== child.name || p.avatar !== child.avatar) && !child.renamed) { child.name = p.name; child.avatar = p.avatar; persist(); }
    if (!silent) toast('À jour ✅', 'ok', 1500);
  } catch (e) {
    if (!silent) toast(navigator.onLine === false ? 'Hors ligne : affichage des dernières données.' : 'Actualisation impossible : ' + e.message, 'warn');
  } finally { loading = false; render(); }
}

// --- Vues --------------------------------------------------------------------------------------
function render() {
  if (db.current === '__add') return viewAdd(); // bouton « ＋ Enfant »
  const child = currentChild();
  if (!child) return viewWelcome();
  const data = cacheGet(child.code);
  if (!data) { mount(app, h('section.card', h('p', 'Chargement…'))); refresh(true); return; }
  viewDashboard(child, data);
}

function addForm(onDone) {
  const input = h('input.text', { type: 'text', placeholder: 'ABCD-EFGH-JKMN-PQRS-TUVW', autocapitalize: 'characters', autocomplete: 'off', spellcheck: 'false', maxlength: 40 });
  const btn = h('button.btn.primary', { type: 'submit' }, 'Ajouter');
  return h('form.add-form', { onsubmit: async (e) => {
    e.preventDefault();
    btn.disabled = true; btn.textContent = 'Vérification…';
    try { const name = await addChild(input.value); toast(`${name} ajouté(e) ✅`, 'ok'); onDone?.(); render(); } catch (err) { toast(err.message, 'warn', 9000); } finally { btn.disabled = false; btn.textContent = 'Ajouter'; }
  } }, h('label', 'Code famille (20 caractères, affiché sur le téléphone de l’enfant)'), h('div.row', input, btn),
    h('p.small.muted', 'Ce n’est pas le code parent à 6 chiffres : le code famille ressemble à ABCD-EFGH-JKMN-PQRS-TUVW.'));
}

function viewWelcome() {
  mount(app,
    h('section.hero.parents-hero',
      h('div',
        h('h1', '👪 CAP Études · Parents'),
        h('p', 'Suivez les progrès de votre enfant depuis votre téléphone, sans prendre le sien.'))),
    h('section.card',
      h('h2', '🔐 Se connecter'),
      h('div.parent-avatar-setup', h('p.small.muted', 'Votre avatar (attribué par défaut, modifiable à tout moment) :'), parentAvatarField('Votre avatar')),
      loginForm(),
      h('p.small.muted', 'Pas encore de compte ? Il se crée une seule fois sur le téléphone de l’enfant : CAP Études → 👪 Parents → 📡 Application parents → « Créer / relier mon compte parent ».')),
    h('section.card',
      h('details',
        h('summary', 'Autre méthode : code famille ou QR code'),
        h('p', 'Si le téléphone de l’enfant affiche un QR code, scannez-le avec l’appareil photo. Ou saisissez le code famille :'),
        addForm())),
    h('section.card.muted-card',
      h('h3', '🔒 Confidentialité'),
      h('ul.small',
        h('li', 'Mot de passe chiffré (bcrypt) ; 10 essais ratés bloquent le compte 15 minutes.'),
        h('li', 'Seul un résumé de la progression est partagé. Le lien peut être supprimé à tout moment depuis l’appli de l’enfant.'),
        h('li', 'Installez cette appli : Safari → Partager ⬆︎ → « Sur l’écran d’accueil ».'))));
}

function childSwitcher(child) {
  return h('nav.kids',
    db.children.map((c) => h('button.kid', { type: 'button', 'aria-pressed': String(c.code === child.code), onclick: () => { db.current = c.code; persist(); render(); refresh(true); } }, kidAvatar(c.avatar), ` ${c.name}`)),
    h('button.kid.add', { type: 'button', onclick: () => { db.current = '__add'; render(); } }, '＋ Enfant'));
}

function advice(s, week, weak) {
  const out = [];
  const t = todayKey();
  const inactive = s.lastLogDay ? Math.round((new Date(t) - new Date(s.lastLogDay)) / 86400000) : null;
  if (inactive !== null && inactive >= 3) out.push(`Pas d’entraînement depuis ${inactive} jours : un petit message d’encouragement peut relancer la machine.`);
  if (week.active < 3) out.push('Visez des séances courtes mais régulières : 10 minutes, 4 à 5 jours par semaine.');
  if (weak.length) out.push(`À reprendre ensemble : « ${weak[0].title} » (relire la leçon, puis « Revoir mes erreurs »).`);
  if (s.review > 10) out.push(`${s.review} exercices ratés attendent dans « À revoir » : idéal pour une séance rapide.`);
  if (s.due?.length) out.push(`Révisions prévues aujourd’hui : ${s.due.slice(0, 3).join(', ')}.`);
  if (pct(week.correct, week.answered) >= 80 && week.answered > 20) out.push('Excellent taux de réussite : proposez-lui de passer un brevet pour décrocher un diplôme 🎓.');
  if (!out.length) out.push('Tout va bien ! Félicitez ses efforts plus que ses résultats.');
  return out;
}

let range = 7;
function viewDashboard(child, data) {
  const s = view(data);
  const log = s.log || {};
  const t = todayKey();
  const days = Array.from({ length: range }, (_, i) => addDays(t, -(range - 1) + i));
  const week = sumLog(log, days.slice(-7));
  const today = log[t] || { answered: 0, correct: 0, ms: 0, xp: 0, subjects: {} };
  const chapters = s.chapters || [];
  const worked = chapters.filter((c) => c.attempts > 0);
  const strong = worked.filter((c) => c.mastery >= 75).sort((a, b) => b.mastery - a.mastery);
  const weak = worked.filter((c) => c.mastery < 50).sort((a, b) => a.mastery - b.mastery);
  const subjName = Object.fromEntries((s.subjects || []).map((x) => [x.id, `${x.emoji} ${x.name}`]));
  const max = Math.max(1, ...days.map((d) => log[d]?.answered || 0));
  const inactiveDays = s.lastLogDay ? Math.round((new Date(t) - new Date(s.lastLogDay)) / 86400000) : null;
  const bySubject = {};
  days.slice(-7).forEach((d) => Object.entries(log[d]?.subjects || {}).forEach(([k, v]) => { bySubject[k] = (bySubject[k] || 0) + v; }));
  const daily = s.daily || { xp: 0, goal: 60 };
  const unitName = 'XP';

  mount(app,
    childSwitcher(child),
    h('section.hero.parents-hero',
      h('div',
        h('h1', kidAvatar(child.avatar), ` ${child.name}`),
        h('p', `${GRADE_LABELS[s.profile?.grade] || ''}${s.profile?.grade ? ' · ' : ''}Niveau ${s.level?.n ?? 1} · ${s.level?.title || ''} · ${s.xp ?? 0} ${unitName}${s.coins != null ? ` · 🪙 ${s.coins}` : ''}`),
        h('p.muted', `🟢 Dernière activité : ${ago(s.lastActive || s.sentAt)} · actualisé ${ago(data.fetchedAt)}`)),
      h('button.btn.secondary', { type: 'button', onclick: () => refresh(false) }, '🔄 Actualiser')),
    !(s.stats?.answered) && !(s.xp) ? h('section.card.alert',
      h('strong', '🔎 Aucun exercice reçu pour l’instant.'),
      h('p', s.device?.ios && !s.device?.standalone
        ? 'La liaison a été faite dans Safari. Or sur iPhone, Safari et l’appli installée sur l’écran d’accueil ne partagent pas leurs données. Si votre enfant travaille avec l’icône « CAP Études », ouvrez cette icône → 👪 Parents → 📡 Application parents et reliez-la à votre compte (même identifiant et mot de passe).'
        : 'Vérifiez sur le téléphone de l’enfant que la liaison a été faite dans l’appli qu’il utilise vraiment (l’icône sur l’écran d’accueil) : 👪 Parents → 📡 Application parents. Les exercices apparaîtront ici quelques secondes après sa prochaine série.'),
      s.device ? h('p.small.muted', `Appareil relié : ${s.device.kind} · ${s.device.standalone ? 'appli installée' : 'navigateur (Safari)'}`) : null) : null,
    s.deviceCount > 1 ? h('section.card.muted-card', h('p.small', `📱 Données fusionnées de ${s.deviceCount} appareils : `,
      s.devicesInfo.map((d) => `${d.kind} (${d.standalone ? 'appli installée' : 'navigateur'}, ${d.answered} exercices)`).join(' · '))) : null,
    inactiveDays !== null && inactiveDays >= 2 ? h('section.card.alert', `⚠️ Pas d’entraînement depuis ${inactiveDays} jours.`, h('a', { href: '#messages' }, ' Envoyer un encouragement →')) : null,
    h('section.card',
      h('h2', '☀️ Aujourd’hui'),
      h('div.kpis',
        kpi('Objectif du jour', `${pct(daily.xp, daily.goal)} %`, daily.reached ? '✅ atteint' : `${daily.xp} / ${daily.goal} ${unitName}`),
        kpi('Exercices', today.answered || 0),
        kpi('Réussite', today.answered ? pct(today.correct, today.answered) + ' %' : '—'),
        kpi('Temps', `${Math.round((today.ms || 0) / 60000)} min`),
        kpi('Série', `🔥 ${s.streak?.current ?? 0} j`, `record ${s.streak?.best ?? 0} j`)),
      bar(pct(daily.xp, daily.goal), daily.reached ? 'var(--ok)' : ''),
      daily.below8?.length ? h('p.small', `⚠️ Moyenne du jour sous 8/20 en : ${daily.below8.map((b) => `${SUBJECT_NAMES[b.subject] || b.subject} (${String(b.note).replace('.', ',')}/20)`).join(', ')}. L’objectif du jour sera validé quand chaque matière travaillée aura au moins 8/20.`) : null),
    h('section.card',
      h('div.title-row', h('h2', range === 7 ? '📅 Les 7 derniers jours' : '📅 Les 30 derniers jours'),
        h('button.btn.ghost.small-btn', { type: 'button', onclick: () => { range = range === 7 ? 30 : 7; render(); } }, range === 7 ? 'Voir 30 jours' : 'Voir 7 jours')),
      range === 7 ? h('div.kpis',
        kpi('Jours actifs', `${week.active} / 7`), kpi('Exercices', week.answered),
        kpi('Réussite', week.answered ? pct(week.correct, week.answered) + ' %' : '—'), kpi('Temps', `${Math.round(week.ms / 60000)} min`)) : null,
      h('div.week-bars', { class: range === 30 ? 'dense' : '' }, days.map((d) => h('div.week-bar', { title: `${d} : ${log[d]?.answered || 0} exercices` },
        h('div.bar-col', h('i', { style: { height: Math.round(((log[d]?.answered || 0) / max) * 100) + '%' } })),
        h('small', range === 7 ? dayName(d) : d.slice(8)), range === 7 ? h('small.muted', String(log[d]?.answered || 0)) : null))),
      Object.keys(bySubject).length ? h('p', h('strong', 'Par matière (7 j) : '), Object.entries(bySubject).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${subjName[k] || k} (${v})`).join(' · ')) : null),
    s.mission ? h('section.card',
      h('h2', `🗓️ Mission de la semaine ${s.mission.done ? '✅' : ''}`),
      h('p', `${s.mission.emoji} ${s.mission.text}`), bar(pct(s.mission.progress, s.mission.target), s.mission.done ? 'var(--ok)' : ''),
      h('p.small.muted', `${Math.min(s.mission.progress, s.mission.target)} / ${s.mission.target}`)) : null,
    h('section.card',
      h('h2', '💡 Conseils'), h('ul', advice(s, week, weak).map((a) => h('li', a))),
      h('div.report-cols',
        h('div', h('h3', '💪 Points forts'), strong.length ? h('ul', strong.slice(0, 5).map((c) => h('li', `${c.emoji} ${c.title} — ${masteryOf(c.mastery, 1)[1]}`))) : h('p.muted', 'Pas encore assez de données.')),
        h('div', h('h3', '🎯 À retravailler'), weak.length ? h('ul', weak.slice(0, 5).map((c) => h('li', `${c.emoji} ${c.title}${c.weak?.[0] ? ' — ' + c.weak[0] : ''}`))) : h('p.muted', 'Rien de préoccupant 👍')))),
    h('section.card',
      h('h2', '📚 Maîtrise par matière'),
      (s.subjects || []).map((sub) => {
        const list = chapters.filter((c) => c.subject === sub.id);
        if (!list.length) return null;
        const w = list.filter((c) => c.attempts > 0);
        const avg = w.length ? Math.round(w.reduce((a, c) => a + c.mastery, 0) / list.length) : 0;
        return h('details.subject',
          h('summary', h('span', `${sub.emoji} ${sub.name}`), h('span.muted.small', `${w.length}/${list.length} chapitres travaillés`), bar(avg)),
          h('table.table', h('tbody', list.map((c) => {
            const [, label, color] = masteryOf(c.mastery, c.attempts);
            return h('tr', h('td', `${c.emoji} ${c.title}`), h('td.small', c.attempts ? `${c.correct}/${c.attempts}` : '—'), h('td', h('span.tag', { style: { background: color } }, label)), h('td.small.muted', c.weak?.join(', ') || ''));
          }))));
      })),
    (s.history || []).length ? h('section.card',
      h('h2', '🕒 Dernières séries'),
      h('ul.list', s.history.slice(0, 10).map((r) => h('li', h('span', `${dateFr(r.date)} · ${r.title || ''}`), h('span.pill', `${r.score}/${r.total}`))))) : null,
    h('section.card',
      h('h2', '🔁 Révisions'),
      h('p', `${s.review ?? 0} exercice(s) raté(s) à revoir · ${s.due?.length || 0} révision(s) prévue(s) aujourd’hui.`),
      s.due?.length ? h('p.small.muted', s.due.join(' · ')) : null),
    (s.diplomas || []).length || (s.badges || []).length ? h('section.card',
      h('h2', '🏆 Diplômes et badges'),
      (s.diplomas || []).length ? h('ul.list', s.diplomas.slice(0, 10).map((d) => h('li', h('span', `🎓 ${d.title} (${d.subject})`), h('span.pill', `${d.mention} · ${dateFr(d.date)}`)))) : h('p.muted', 'Pas encore de diplôme.'),
      (s.badges || []).length ? h('p.badges-line', s.badges.map((b) => h('span.badge-chip', { title: b.name }, `${b.emoji} ${b.name}`))) : null) : null,
    (s.redactions || []).length ? h('section.card',
      h('h2', '✍️ Rédactions'),
      s.redactions.map((r) => h('details.redac',
        h('summary', `${dateFr(r.date)} · ${r.topic || 'Rédaction'}`),
        h('p.redac-text', r.text),
        r.encouragement ? h('p.small', h('strong', 'Retour de l’appli : '), r.encouragement) : null,
        r.conseil ? h('p.small.muted', '💡 ' + r.conseil) : null))) : null,
    messagesSection(child, data),
    settingsSection(child),
  );
}

const PRESETS = ['Bravo pour ton travail ! 👏', 'Je suis fier(e) de toi ❤️', 'N’oublie pas ta petite séance de 10 minutes aujourd’hui 😉', 'Super série, continue comme ça ! 🔥', 'Bravo pour ton diplôme ! 🎓', 'Courage, tu vas y arriver 💪'];
function messagesSection(child, data) {
  const from = h('input.text', { type: 'text', value: db.from || '', placeholder: 'Papa, Maman…', maxlength: 30 });
  const text = h('textarea.text', { rows: 3, maxlength: 280, placeholder: 'Écrivez un petit mot… Il s’affichera sur l’accueil de son appli.' });
  const read = new Set(view(data).readMessages || []);
  const sent = (data.messages || []).slice().reverse();
  const send = async (msg) => {
    const m = (msg ?? text.value).trim();
    if (!m) return toast('Écrivez un message 🙂', 'warn');
    db.from = from.value.trim(); persist();
    try {
      const messages = await rpc('m6_message', { p_code: child.code, p_text: m, p_from: db.from || 'Papa/Maman' });
      cacheSet(child.code, { ...cacheGet(child.code), messages });
      toast('Message envoyé 💌', 'ok');
      render();
    } catch (e) { toast('Envoi impossible : ' + e.message, 'warn'); }
  };
  return h('section.card', { id: 'messages' },
    h('h2', '💌 Encourager'),
    h('p.small.muted', 'Le message apparaît sur l’accueil de son application à la prochaine ouverture.'),
    h('div.presets', PRESETS.map((p) => h('button.chip', { type: 'button', onclick: () => send(p) }, p))),
    h('label', 'Signé'), from,
    h('label', 'Message personnalisé'), text,
    h('div.actions', h('button.btn.primary', { type: 'button', onclick: () => send() }, 'Envoyer 💌')),
    sent.length ? h('div', h('h3', 'Messages envoyés'), h('ul.list', sent.slice(0, 8).map((m) => h('li', h('span', `${m.text} — ${m.from}`), h('span.pill', read.has(m.id) ? '✓ lu' : ago(m.at)))))) : null);
}

function settingsSection(child) {
  const name = h('input.text', { type: 'text', value: child.name, maxlength: 20 });
  const qr = qrcode(0, 'M');
  qr.addData(linkUrl(child.code)); qr.make();
  const qrBox = h('div.qr.family-qr');
  qrBox.innerHTML = qr.createSvgTag({ cellSize: 5, margin: 2, scalable: true, alt: 'QR code pour l’autre parent' });
  return h('section.card',
    h('h2', '⚙️ Réglages'),
    h('label', 'Mon avatar de parent'), parentAvatarField('Avatar actuel'),
    h('label', 'Nom affiché de l’enfant'), h('div.row', name, h('button.btn.secondary', { type: 'button', onclick: () => { child.name = name.value.trim() || child.name; child.renamed = true; persist(); render(); } }, 'Enregistrer')),
    h('details',
      h('summary', '👫 Ajouter l’autre parent'),
      h('div.share-row', qrBox, h('div',
        h('p', 'Faites scanner ce QR code par l’autre parent, ou envoyez-lui le lien.'),
        h('p.family-code', prettyCode(child.code)),
        navigator.share ? h('button.btn.secondary', { type: 'button', onclick: () => navigator.share({ title: 'CAP Études · Parents', text: `Suivre ${child.name} dans CAP Études :`, url: linkUrl(child.code) }).catch(() => {}) }, '📤 Partager le lien') : null))),
    h('div.actions',
      h('button.btn.ghost.danger', { type: 'button', onclick: () => {
        if (!confirm(`Retirer ${child.name} de cette application ? (Le suivi reste actif pour les autres appareils.)`)) return;
        db.children = db.children.filter((c) => c.code !== child.code);
        db.current = db.children[0]?.code || null;
        try { localStorage.removeItem(CACHE + child.code); } catch { /* */ }
        persist(); render();
      } }, '🗑️ Retirer cet enfant'),
      h('button.btn.ghost', { type: 'button', onclick: () => {
        if (!confirm('Se déconnecter de cet appareil ? (Rien n’est effacé chez l’enfant.)')) return;
        db.children.forEach((c) => { try { localStorage.removeItem(CACHE + c.code); } catch { /* */ } });
        db = { children: [], current: null, from: db.from, login: db.login, avatar: db.avatar };
        persist(); render();
      } }, '🚪 Se déconnecter')),
    db.login ? h('p.small.muted', `Connecté en tant que ${db.login}`) : null);
}

function viewAdd() {
  mount(app,
    db.children.length ? childSwitcher({ code: '__add' }) : null,
    h('section.card', h('h2', '＋ Ajouter un enfant'),
      h('p', 'Sur le téléphone de l’enfant, reliez-le à votre compte parent (👪 Parents → 📡 Application parents), puis reconnectez-vous ici :'),
      loginForm(),
      h('details', h('summary', 'Autre méthode : code famille'), addForm())));
}

// --- Démarrage ---------------------------------------------------------------------------------
async function handleHash() {
  const m = location.hash.match(/lier=([A-Za-z0-9-]+)/);
  if (!m) return false;
  history.replaceState(null, '', location.pathname); // retire le code de l'adresse
  mount(app, h('section.card', h('p', 'Liaison en cours…')));
  try { const name = await addChild(m[1]); toast(`${name} ajouté(e) ✅`, 'ok', 4000); } catch (e) { toast(e.message, 'warn', 6000); }
  return true;
}

window.addEventListener('hashchange', async () => { if (await handleHash()) render(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refresh(true); });
setInterval(() => { if (document.visibilityState === 'visible') refresh(true); }, REFRESH_MS);
registerServiceWorker('sw.js');

(async () => {
  renderTopbarAvatar();
  await handleHash();
  render();
  window.__capBooted?.(); // démarrage réussi (garde-fou ../js/boot.js)
  refresh(true);
})();
