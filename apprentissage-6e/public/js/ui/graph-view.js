// Carte des notions (graphe de connaissances) : SVG interactif, sans bibliothèque, accessible.
// Colonnes = classes (6e → Terminale) ; flèches = prérequis ; couleurs = statut de l'élève.
// Clavier : chaque notion est un lien focusable ; une liste équivalente est fournie pour les lecteurs d'écran.
import { h, mount } from './dom.js';
import { getState, notion } from '../core/state.js';
import { allChapters } from '../core/generator.js';
import { SUBJECTS, gradeInfo } from '../content/index.js';
import { layoutGraph, nodeStatus, nextSteps, neighbours } from '../core/graph.js';
import { chapterIco, iconKey, iconUrl, iconStyle } from './icons3d.js';

const SVG = 'http://www.w3.org/2000/svg';
const STATUS = {
  maitrise: { label: 'Maîtrisée', emoji: '🏆' },
  'en-cours': { label: 'En cours', emoji: '📈' },
  disponible: { label: 'Disponible', emoji: '🔓' },
  verrouille: { label: 'Prérequis à revoir', emoji: '🔒' },
};
function svg(tag, attrs = {}, ...children) {
  const el = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) el.setAttribute(k, String(v));
  for (const c of children.flat()) if (c != null) el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  return el;
}
/** Coupe un titre en 2 lignes de ~22 caractères. */
function wrap(text, max = 18) {
  const words = text.split(' ');
  const lines = [''];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if ((cur + ' ' + w).trim().length > max && cur) { if (lines.length === 2) { lines[1] = (lines[1] + ' ' + w).trim(); continue; } lines.push(w); } else lines[lines.length - 1] = (cur + ' ' + w).trim();
  }
  return lines.map((l) => (l.length > max + 3 ? l.slice(0, max + 2) + '…' : l));
}

/** Icône du nœud : image 3D (si disponible et activée), sinon emoji. */
function gIcon(c, n) {
  const key = iconKey(c.icon || c.emoji);
  if (key && iconStyle() !== 'emoji') return svg('image', { href: iconUrl(key), x: n.x + 6, y: n.y + 6, width: 30, height: 30, class: 'gicon', 'aria-hidden': 'true' });
  return svg('text', { x: n.x + 12, y: n.y + 24, class: 'gemoji' }, c.emoji || '📘');
}

export function viewGraph(app, subjectId = 'maths') {
  const s = getState();
  const grade = s.profile.grade || '6e';
  const subjects = SUBJECTS.filter((x) => !x.onlyFoot);
  const subject = subjects.find((x) => x.id === subjectId) || subjects[0];
  const chapters = allChapters().filter((c) => c.subject === subject.id && !c.custom);
  const byId = new Map(chapters.map((c) => [c.id, c]));
  const progressOf = (id) => (s.notions[id] ? notion(id) : undefined);
  const status = new Map(chapters.map((c) => [c.id, nodeStatus(c, progressOf, grade, byId)]));
  const L = layoutGraph(chapters);
  const pos = new Map(L.nodes.map((n) => [n.id, n]));
  const next = nextSteps(chapters, progressOf, grade, 3);

  // Arêtes : courbes de Bézier de la droite du prérequis vers la gauche de la notion.
  const edges = L.edges.map((e) => {
    const a = pos.get(e.from), b = pos.get(e.to);
    const x1 = a.x + a.w, y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2;
    const dx = Math.max(30, (x2 - x1) / 2);
    const done = status.get(e.from).status === 'maitrise';
    return svg('path', { d: `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`, class: `edge ${done ? 'done' : ''}`, 'data-from': e.from, 'data-to': e.to, 'marker-end': 'url(#arrow)' });
  });
  const nodes = L.nodes.map((n) => {
    const c = byId.get(n.id);
    const st = status.get(n.id);
    const m = Math.round(notion(n.id).mastery || 0);
    const lines = wrap(c.title);
    const label = `${c.title} (${gradeInfo(c.grade).label}${c.track === 'specialite' ? ', spécialité' : ''}) : ${STATUS[st.status].label}${m ? `, maîtrise ${m} %` : ''}`;
    const g = svg('a', { href: `#/chapitre/${c.id}`, class: `gnode ${st.status}${next.includes(c) ? ' next' : ''}`, 'data-id': c.id, 'aria-label': label },
      svg('title', {}, label),
      svg('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 14 }),
      gIcon(c, n),
      ...lines.map((l, i) => svg('text', { x: n.x + 38, y: n.y + 23 + i * 17, class: 'gtitle' }, l)),
      svg('rect', { x: n.x + 10, y: n.y + n.h - 11, width: n.w - 20, height: 5, rx: 2.5, class: 'gbar-bg' }),
      svg('rect', { x: n.x + 10, y: n.y + n.h - 11, width: Math.max(0, ((n.w - 20) * m) / 100), height: 5, rx: 2.5, class: 'gbar' }),
      svg('text', { x: n.x + n.w - 10, y: n.y + 20, class: 'gstatus', 'text-anchor': 'end', 'aria-hidden': 'true' }, STATUS[st.status].emoji));
    // Survol / focus : on met en évidence les prérequis et ce que la notion débloque.
    const hl = (on) => {
      const nb = neighbours(c.id, chapters);
      svgRoot.classList.toggle('focusing', on);
      svgRoot.querySelectorAll('.gnode').forEach((el) => el.classList.toggle('lit', on && [c.id, ...nb.before, ...nb.after].includes(el.dataset.id)));
      svgRoot.querySelectorAll('.edge').forEach((el) => el.classList.toggle('lit', on && (el.dataset.to === c.id || el.dataset.from === c.id)));
    };
    g.addEventListener('mouseenter', () => hl(true)); g.addEventListener('mouseleave', () => hl(false));
    g.addEventListener('focus', () => hl(true)); g.addEventListener('blur', () => hl(false));
    return g;
  });
  const bands = L.bands.map((b) => svg('g', {},
    svg('rect', { x: b.x, y: 4, width: b.w, height: L.height + 4, rx: 18, class: `band ${b.grade === grade ? 'mine' : ''} ${gradeInfo(b.grade).cycle}` }),
    svg('text', { x: b.x + 14, y: 28, class: 'band-label' }, `${gradeInfo(b.grade).label}${b.grade === grade ? ' (ta classe)' : ''}`)));
  const svgRoot = svg('svg', { width: L.width, height: L.height + 12, viewBox: `0 0 ${L.width} ${L.height + 12}`, role: 'group', 'aria-label': `Carte des notions de ${subject.name}` },
    svg('defs', {}, svg('marker', { id: 'arrow', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, svg('path', { d: 'M 0 0 L 10 5 L 0 10 z', class: 'arrowhead' }))),
    ...bands, ...edges, ...nodes);
  const scroller = h('div.graph-scroll', { tabindex: '0', 'aria-label': 'Carte des notions (faire défiler horizontalement)' }, svgRoot);

  mount(app,
    h('a.back', { href: '#/matieres' }, '← Matières'),
    h('h1.page-title', '🗺️ Carte des notions'),
    h('p.muted', 'Chaque notion s’appuie sur celles qui la précèdent : maîtrise les flèches de gauche pour débloquer celles de droite, de la 6e jusqu’à la Terminale.'),
    h('div.chips.graph-subjects', { role: 'tablist', 'aria-label': 'Matière' }, subjects.map((x) => h('a.chip', {
      href: `#/graphe/${x.id}`, role: 'tab', 'aria-selected': String(x.id === subject.id), class: x.id === subject.id ? 'selected' : '',
    }, `${x.emoji} ${x.name}`))),
    next.length ? h('section.card.next-steps',
      h('h2', '🧭 Prochaines étapes conseillées'),
      h('div.todo-list', next.map((c) => h('a.todo-row', { href: `#/chapitre/${c.id}` },
        chapterIco(c), h('div', h('strong', c.title), h('small.muted', `${gradeInfo(c.grade).label} · ${STATUS[status.get(c.id).status].label}`)), h('span.chev', '›'))))) : null,
    h('ul.graph-legend', { 'aria-label': 'Légende' }, Object.entries(STATUS).map(([k, v]) => h('li', { class: k }, h('i'), `${v.emoji} ${v.label}`))),
    scroller,
    h('details.graph-list',
      h('summary', 'Voir la liste des notions (texte)'),
      h('ul', chapters.map((c) => {
        const st = status.get(c.id);
        return h('li', h('a', { href: `#/chapitre/${c.id}` }, `${c.emoji} ${c.title}`), ` — ${gradeInfo(c.grade).label} · ${STATUS[st.status].label}`,
          st.missing.length ? h('small.muted', ` (à revoir avant : ${st.missing.map((id) => byId.get(id)?.title).filter(Boolean).join(', ')})`) : null);
      }))));
  // Fait défiler jusqu'à la classe de l'élève.
  const band = L.bands.find((b) => b.grade === grade);
  if (band) requestAnimationFrame(() => { scroller.scrollLeft = Math.max(0, band.x - 16); });
}
