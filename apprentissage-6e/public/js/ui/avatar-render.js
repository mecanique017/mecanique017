// Dessin d'un avatar personnalisé en SVG (portrait buste, rendu « jeu vidéo » : dégradés, reflets, ombres).
// Entrée : une configuration du créateur (content/avatar-builder.js) ; sortie : un élément <svg> autonome.
// Aucune image externe : l'avatar s'affiche partout, hors ligne, et pèse quelques kilo-octets.
import { normalizeConfig, colorOf } from '../content/avatar-builder.js';

const NS = 'http://www.w3.org/2000/svg';
let uid = 0;

function el(tag, attrs = {}, ...children) {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null && v !== false) e.setAttribute(k, String(v));
  for (const c of children.flat()) if (c) e.append(c);
  return e;
}

// ─── Couleurs ─────────────────────────────────────────────────────────────────
const hex2rgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const rgb2hex = (r, g, b) => '#' + [r, g, b].map((x) => Math.max(0, Math.min(255, Math.round(x))).toString(16).padStart(2, '0')).join('');
/** Éclaircit (amt > 0) ou assombrit (amt < 0) une couleur. */
const shade = (h, amt) => { const [r, g, b] = hex2rgb(h); const t = amt > 0 ? 255 : 0, p = Math.abs(amt); return rgb2hex(r + (t - r) * p, g + (t - g) * p, b + (t - b) * p); };
const mix = (a, b, t) => { const x = hex2rgb(a), y = hex2rgb(b); return rgb2hex(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t); };
const lum = (h) => { const [r, g, b] = hex2rgb(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };

// ─── Géométrie du visage ──────────────────────────────────────────────────────
const CX = 100, CY = 96;
/** Demi-contour (côté droit) de chaque forme de visage, du haut du crâne au menton. */
const SHAPES = {
  ovale: [[0, -52], [30, -46], [38, -20], [37, 8], [31, 32], [18, 48], [0, 53]],
  rond: [[0, -51], [33, -44], [41, -18], [41, 10], [35, 33], [20, 46], [0, 50]],
  carre: [[0, -52], [33, -46], [39, -20], [39, 10], [37, 33], [27, 47], [0, 51]],
  coeur: [[0, -51], [35, -44], [40, -20], [36, 8], [27, 31], [13, 47], [0, 53]],
  long: [[0, -55], [29, -49], [35, -22], [34, 10], [29, 36], [17, 52], [0, 57]],
};
/** Contour fermé lissé (Catmull-Rom → Bézier). */
function smooth(points) {
  const n = points.length;
  let d = `M${points[0][0].toFixed(1)},${points[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const p0 = points[(i - 1 + n) % n], p1 = points[i], p2 = points[(i + 1) % n], p3 = points[(i + 2) % n];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d + 'Z';
}
function headPoints(shape) {
  const half = SHAPES[shape] || SHAPES.ovale;
  const right = half.map(([x, y]) => [CX + x, CY + y]);
  const left = half.slice(1, -1).reverse().map(([x, y]) => [CX - x, CY + y]);
  return [...right, ...left];
}

// ─── Arrière-plans ────────────────────────────────────────────────────────────
function background(id, kind, defs) {
  const lin = (stops, x2 = 0, y2 = 1) => el('linearGradient', { id, x1: 0, y1: 0, x2, y2 }, stops.map(([o, c]) => el('stop', { offset: o, 'stop-color': c })));
  const g = el('g');
  const bgs = {
    ciel: [[0, '#9fd8ff'], [1, '#3f7be0']], menthe: [[0, '#a8f5d6'], [1, '#22a982']], lavande: [[0, '#e2d3ff'], [1, '#7b5ce6']],
    coucher: [[0, '#ffd27a'], [0.55, '#ff6f61'], [1, '#6c3ac9']], fresque: [[0, '#fff6e5'], [1, '#ffd3a1']], neon: [[0, '#1a0f3d'], [1, '#07071a']], espace: [[0, '#16205a'], [1, '#04061a']], or: [[0, '#fff1b8'], [1, '#d39a12']],
  };
  defs.append(lin(bgs[kind] || bgs.ciel));
  g.append(el('rect', { width: 200, height: 200, fill: `url(#${id})` }));
  if (kind === 'neon') {
    g.append(el('circle', { cx: 40, cy: 50, r: 46, fill: '#ff2bd6', opacity: 0.35 }), el('circle', { cx: 165, cy: 150, r: 55, fill: '#19e6ff', opacity: 0.3 }));
    for (let i = 0; i < 6; i++) g.append(el('line', { x1: 0, y1: 150 + i * 10, x2: 200, y2: 150 + i * 10, stroke: '#19e6ff', 'stroke-opacity': 0.25 }));
  }
  if (kind === 'espace') {
    const stars = [[20, 30], [60, 18], [150, 28], [180, 70], [30, 120], [170, 120], [120, 14], [85, 40], [12, 80], [190, 20]];
    stars.forEach(([x, y], i) => g.append(el('circle', { cx: x, cy: y, r: i % 3 ? 1 : 1.8, fill: '#fff', opacity: 0.85 })));
    g.append(el('circle', { cx: 170, cy: 40, r: 14, fill: '#7d8cff', opacity: 0.8 }), el('ellipse', { cx: 170, cy: 40, rx: 22, ry: 5, fill: 'none', stroke: '#c9d0ff', 'stroke-width': 2, opacity: 0.7 }));
  }
  if (kind === 'or') for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    g.append(el('path', { d: `M100,90 L${100 + Math.cos(a) * 160},${90 + Math.sin(a) * 160} L${100 + Math.cos(a + 0.18) * 160},${90 + Math.sin(a + 0.18) * 160}Z`, fill: '#fff', opacity: 0.18 }));
  }
  if (kind === 'fresque') { // fresque du vivre-ensemble : des silhouettes de toutes les couleurs, côte à côte
    const cols = ['#e4559a', '#2c5fd6', '#f2b705', '#2f9e62', '#f07a24', '#7a4fd6', '#1aa6b7', '#d63a3a'];
    cols.forEach((col, i) => {
      const x = 8 + i * 26, y = 118 + (i % 2) * 10;
      g.append(el('circle', { cx: x + 10, cy: y, r: 9, fill: col, opacity: 0.55 }), el('path', { d: `M${x},${y + 40} Q${x},${y + 12} ${x + 10},${y + 12} Q${x + 20},${y + 12} ${x + 20},${y + 40}Z`, fill: col, opacity: 0.5 }));
    });
    for (let i = 0; i < 14; i++) g.append(el('circle', { cx: (i * 37) % 200, cy: 12 + ((i * 53) % 90), r: 2 + (i % 3), fill: cols[i % cols.length], opacity: 0.45 }));
  }
  if (kind === 'coucher') g.append(el('circle', { cx: 100, cy: 165, r: 40, fill: '#ffe08a', opacity: 0.5 }));
  return g;
}

// ─── Cheveux ──────────────────────────────────────────────────────────────────
/** Calotte de cheveux : du haut du crâne (top) jusqu'aux tempes, avec une ligne frontale (front). */
function cap(hw, top = 32, front = 60, side = 3, bottom = 92) {
  return `M${CX - hw - side},${bottom} C${CX - hw - side - 4},${top + 26} ${CX - hw + 4},${top} ${CX},${top} C${CX + hw - 4},${top} ${CX + hw + side + 4},${top + 26} ${CX + hw + side},${bottom}`
    + ` C${CX + hw - 1},${front + 18} ${CX + hw - 9},${front + 6} ${CX + 20},${front + 2} Q${CX},${front - 2} ${CX - 20},${front + 2} C${CX - hw + 9},${front + 6} ${CX - hw + 1},${front + 18} ${CX - hw - side},${bottom}Z`;
}
function bumps(g, cx, cy, r, count, rb, fill, start = Math.PI, end = 2 * Math.PI) {
  for (let i = 0; i <= count; i++) {
    const a = start + ((end - start) * i) / count;
    g.append(el('circle', { cx: cx + Math.cos(a) * r, cy: cy + Math.sin(a) * r, r: rb, fill }));
  }
}
/** Renvoie { back, front } pour une coiffure. */
function hair(style, color, hw, ids) {
  const back = el('g'), front = el('g');
  const fill = `url(#${ids.hair})`;
  const dark = shade(color, -0.35), light = shade(color, 0.3);
  const shine = (d) => el('path', { d, fill: 'none', stroke: light, 'stroke-width': 3, 'stroke-linecap': 'round', opacity: 0.45 });
  const strands = (x0, x1, y0, y1, n, w, rope) => {
    for (let i = 0; i < n; i++) {
      const x = x0 + ((x1 - x0) * i) / Math.max(1, n - 1);
      back.append(el('rect', { x: x - w / 2, y: y0 + (i % 2) * 4, width: w, height: y1 - y0, rx: w / 2, fill, stroke: dark, 'stroke-width': 0.8 }));
      for (let y = y0 + 10; y < y1; y += rope ? 9 : 7) back.append(el('path', { d: `M${x - w / 2 + 1},${y} q${w / 2 - 1},${rope ? 3 : 4} ${w - 2},0`, fill: 'none', stroke: dark, 'stroke-width': rope ? 1.4 : 1, opacity: 0.7 }));
    }
  };
  switch (style) {
    case 'rase':
      front.append(el('path', { d: cap(hw, 41, 57, 0, 88), fill: color, opacity: 0.78 }));
      break;
    case 'court':
      front.append(el('path', { d: cap(hw, 30, 60), fill }), shine(`M${CX - 22},${40} Q${CX},${33} ${CX + 20},${38}`));
      front.append(el('path', { d: `M${CX - 14},${36} Q${CX - 6},${48} ${CX - 2},${60}`, stroke: dark, 'stroke-width': 1.4, fill: 'none', opacity: 0.6 }));
      break;
    case 'degrade':
      front.append(el('path', { d: cap(hw, 40, 60, 1, 90), fill: color, opacity: 0.55 }));
      front.append(el('path', { d: `M${CX - hw + 6},${62} C${CX - hw + 4},${30} ${CX + hw - 4},${30} ${CX + hw - 6},${62} Q${CX},${54} ${CX - hw + 6},${62}Z`, fill }), shine(`M${CX - 16},${38} Q${CX},${31} ${CX + 16},${37}`));
      break;
    case 'boucles-courtes':
      front.append(el('path', { d: cap(hw + 2, 32, 60, 4), fill }));
      bumps(front, CX, 64, hw + 4, 11, 7, fill, Math.PI * 1.02, Math.PI * 1.98);
      bumps(front, CX, 66, hw - 6, 8, 5, light, Math.PI * 1.15, Math.PI * 1.85);
      front.lastChild && [...front.children].slice(-9).forEach((c) => c.setAttribute('opacity', '0.25'));
      break;
    case 'crepus-courts':
      front.append(el('path', { d: cap(hw + 6, 26, 60, 8), fill }));
      bumps(front, CX, 66, hw + 10, 14, 6.5, fill, Math.PI * 1.02, Math.PI * 1.98);
      break;
    case 'afro':
      back.append(el('circle', { cx: CX, cy: 72, r: hw + 30, fill }));
      bumps(back, CX, 72, hw + 30, 22, 9, fill, 0, Math.PI * 2);
      front.append(el('path', { d: cap(hw + 4, 30, 59, 6), fill }));
      front.append(el('path', { d: `M${CX - 36},${40} Q${CX},${22} ${CX + 36},${40}`, stroke: light, 'stroke-width': 5, fill: 'none', opacity: 0.25, 'stroke-linecap': 'round' }));
      break;
    case 'macarons':
      for (const s of [-1, 1]) { back.append(el('circle', { cx: CX + s * (hw + 6), cy: 40, r: 22, fill })); bumps(back, CX + s * (hw + 6), 40, 22, 14, 5, fill, 0, Math.PI * 2); }
      front.append(el('path', { d: cap(hw, 38, 59, 1), fill }), el('path', { d: `M${CX},${40} L${CX},${58}`, stroke: dark, 'stroke-width': 1.5 }));
      break;
    case 'tresses':
      strands(CX - hw - 6, CX - hw + 8, 70, 188, 3, 7, false);
      strands(CX + hw - 8, CX + hw + 6, 70, 188, 3, 7, false);
      front.append(el('path', { d: cap(hw + 1, 34, 59, 3, 100), fill }));
      for (let i = -2; i <= 2; i++) front.append(el('path', { d: `M${CX + i * 12},${36} Q${CX + i * 14},${48} ${CX + i * 13},${60}`, stroke: dark, 'stroke-width': 1.2, fill: 'none', opacity: 0.7 }));
      break;
    case 'locs':
      strands(CX - hw - 8, CX - hw + 10, 66, 170, 3, 9, true);
      strands(CX + hw - 10, CX + hw + 8, 66, 170, 3, 9, true);
      front.append(el('path', { d: cap(hw + 3, 30, 60, 5, 98), fill }));
      for (const x of [CX - hw + 5, CX + hw - 5]) front.append(el('rect', { x: x - 4.5, y: 58, width: 9, height: 34, rx: 4.5, fill, stroke: dark, 'stroke-width': 0.8 }));
      break;
    case 'nattes-collees':
      front.append(el('path', { d: cap(hw, 38, 58, 1), fill }));
      for (let i = -3; i <= 3; i++) front.append(el('path', { d: `M${CX + i * 9},${60} Q${CX + i * 11},${46} ${CX + i * 7},${38}`, stroke: dark, 'stroke-width': 2.2, fill: 'none', 'stroke-linecap': 'round' }));
      break;
    case 'carre':
      back.append(el('path', { d: `M${CX - hw - 10},${130} C${CX - hw - 16},${60} ${CX - hw},${28} ${CX},${28} C${CX + hw},${28} ${CX + hw + 16},${60} ${CX + hw + 10},${130} Q${CX},${136} ${CX - hw - 10},${130}Z`, fill }));
      front.append(el('path', { d: `M${CX - hw - 4},${100} C${CX - hw - 6},${50} ${CX - 10},${30} ${CX + 6},${34} C${CX + hw + 4},${36} ${CX + hw + 6},${70} ${CX + hw + 4},${100} C${CX + hw - 2},${74} ${CX + 20},${58} ${CX - 4},${62} C${CX - 20},${66} ${CX - hw + 2},${80} ${CX - hw - 4},${100}Z`, fill }), shine(`M${CX - 20},${40} Q${CX},${33} ${CX + 20},${40}`));
      break;
    case 'long-lisse':
    case 'long-ondule': {
      const w = style === 'long-ondule';
      const side = (s) => `M${CX + s * (hw + 4)},${60} C${CX + s * (hw + 16)},${110} ${CX + s * (hw + (w ? 24 : 18))},${150} ${CX + s * (hw + (w ? 14 : 16))},${195} L${CX + s * (hw - 6)},${195} C${CX + s * (hw - 2)},${150} ${CX + s * (hw - 4)},${110} ${CX + s * (hw - 2)},${60}Z`;
      back.append(el('path', { d: `M${CX - hw - 8},${70} C${CX - hw - 12},${30} ${CX + hw + 12},${30} ${CX + hw + 8},${70} L${CX + hw + 14},${190} L${CX - hw - 14},${190}Z`, fill }));
      back.append(el('path', { d: side(-1), fill }), el('path', { d: side(1), fill }));
      front.append(el('path', { d: `M${CX - hw - 4},${118} C${CX - hw - 8},${50} ${CX - 16},${28} ${CX},${30} C${CX + 16},${28} ${CX + hw + 8},${50} ${CX + hw + 4},${118} C${CX + hw - 2},${80} ${CX + 12},${60} ${CX + 1},${50} C${CX - 12},${60} ${CX - hw + 2},${80} ${CX - hw - 4},${118}Z`, fill }));
      if (w) for (const s of [-1, 1]) front.append(el('path', { d: `M${CX + s * (hw + 1)},${80} q${s * 5},10 0,20 q${-s * 5},10 0,20`, stroke: dark, 'stroke-width': 1.4, fill: 'none', opacity: 0.6 }));
      front.append(shine(`M${CX - 8},${36} Q${CX - 24},${44} ${CX - 30},${64}`));
      break;
    }
    case 'queue':
      back.append(el('path', { d: `M${CX + hw - 4},${58} C${CX + hw + 24},${50} ${CX + hw + 22},${110} ${CX + hw + 12},${150} C${CX + hw + 4},${120} ${CX + hw + 2},${90} ${CX + hw - 6},${72}Z`, fill }));
      front.append(el('path', { d: cap(hw, 34, 59, 2), fill }), shine(`M${CX - 20},${42} Q${CX},${35} ${CX + 22},${42}`));
      front.append(el('rect', { x: CX + hw - 2, y: 56, width: 7, height: 9, rx: 3, fill: '#ff5fa8' }));
      break;
    case 'chignon':
      back.append(el('circle', { cx: CX, cy: 30, r: 18, fill }));
      front.append(el('path', { d: cap(hw, 36, 59, 2), fill }), el('circle', { cx: CX, cy: 28, r: 15, fill }), shine(`M${CX - 8},${20} Q${CX},${16} ${CX + 8},${20}`));
      break;
    case 'banane':
      front.append(el('path', { d: cap(hw, 34, 60, 1), fill }));
      front.append(el('path', { d: `M${CX - hw + 4},${58} C${CX - hw},${18} ${CX + 10},${8} ${CX + hw - 2},${30} C${CX + hw + 2},${42} ${CX + hw},${52} ${CX + hw - 4},${58} Q${CX},${48} ${CX - hw + 4},${58}Z`, fill }), shine(`M${CX - 16},${30} Q${CX},${16} ${CX + 20},${24}`));
      break;
    case 'chauve':
    default:
      break;
  }
  return { back, front };
}

// ─── Couvre-chefs ─────────────────────────────────────────────────────────────
function headwear(kind, hw, outfit, ids) {
  const back = el('g'), front = el('g');
  const scarf = mix(outfit, '#3a2a4a', 0.25);
  switch (kind) {
    case 'foulard': {
      back.append(el('path', { d: `M${CX - hw - 16},${92} C${CX - hw - 20},${30} ${CX + hw + 20},${30} ${CX + hw + 16},${92} C${CX + hw + 24},${140} ${CX + 62},${170} ${CX + 70},${200} L${CX - 70},${200} C${CX - 62},${170} ${CX - hw - 24},${140} ${CX - hw - 16},${92}Z`, fill: `url(#${ids.scarf})` }));
      const outer = `M${CX},${30} C${CX + hw + 20},${30} ${CX + hw + 18},${110} ${CX + hw + 10},${136} C${CX + 28},${160} ${CX - 28},${160} ${CX - hw - 10},${136} C${CX - hw - 18},${110} ${CX - hw - 20},${30} ${CX},${30}Z`;
      const inner = `M${CX},${56} C${CX + hw - 2},${56} ${CX + hw - 2},${110} ${CX + hw - 8},${128} C${CX + 18},${150} ${CX - 18},${150} ${CX - hw + 8},${128} C${CX - hw + 2},${110} ${CX - hw + 2},${56} ${CX},${56}Z`;
      front.append(el('path', { d: outer + inner, fill: `url(#${ids.scarf})`, 'fill-rule': 'evenodd' }));
      front.append(el('path', { d: `M${CX - hw + 2},${70} Q${CX},${50} ${CX + hw - 2},${70}`, stroke: shade(scarf, 0.3), 'stroke-width': 2, fill: 'none', opacity: 0.5 }));
      break;
    }
    case 'turban':
      front.append(el('path', { d: `M${CX - hw - 6},${78} C${CX - hw - 10},${26} ${CX + hw + 10},${26} ${CX + hw + 6},${78} Q${CX},${62} ${CX - hw - 6},${78}Z`, fill: `url(#${ids.scarf})` }));
      for (const [a, b] of [[34, 70], [42, 64], [50, 58]]) front.append(el('path', { d: `M${CX - hw},${b + 6} Q${CX},${a} ${CX + hw},${b + 6}`, stroke: shade(scarf, -0.25), 'stroke-width': 1.6, fill: 'none', opacity: 0.7 }));
      front.append(el('circle', { cx: CX, cy: 56, r: 4, fill: '#f2c14e' }));
      break;
    case 'bandeau':
      front.append(el('path', { d: `M${CX - hw - 2},${70} Q${CX},${56} ${CX + hw + 2},${70} L${CX + hw + 1},${80} Q${CX},${66} ${CX - hw - 1},${80}Z`, fill: outfit }), el('path', { d: `M${CX - hw},${74} Q${CX},${61} ${CX + hw},${74}`, stroke: '#fff', 'stroke-width': 1.5, fill: 'none', opacity: 0.7 }));
      break;
    case 'casquette':
      front.append(el('path', { d: `M${CX - hw - 4},${66} C${CX - hw - 4},${26} ${CX + hw + 4},${26} ${CX + hw + 4},${66}Z`, fill: outfit }), el('ellipse', { cx: CX, cy: 66, rx: hw + 18, ry: 8, fill: shade(outfit, -0.3) }), el('circle', { cx: CX, cy: 32, r: 3, fill: shade(outfit, -0.3) }));
      front.append(el('path', { d: `M${CX - 14},${40} Q${CX},${34} ${CX + 14},${40}`, stroke: '#fff', 'stroke-width': 2, fill: 'none', opacity: 0.4 }));
      break;
    case 'casquette-envers':
      back.append(el('ellipse', { cx: CX, cy: 36, rx: 30, ry: 7, fill: shade(outfit, -0.3) }));
      front.append(el('path', { d: `M${CX - hw - 4},${66} C${CX - hw - 4},${26} ${CX + hw + 4},${26} ${CX + hw + 4},${66} Q${CX},${58} ${CX - hw - 4},${66}Z`, fill: outfit }), el('rect', { x: CX - 9, y: 58, width: 18, height: 6, rx: 3, fill: shade(outfit, -0.35) }));
      break;
    case 'bonnet':
      front.append(el('path', { d: `M${CX - hw - 4},${70} C${CX - hw - 4},${18} ${CX + hw + 4},${18} ${CX + hw + 4},${70}Z`, fill: outfit }), el('rect', { x: CX - hw - 6, y: 60, width: 2 * hw + 12, height: 14, rx: 7, fill: shade(outfit, -0.25) }), el('circle', { cx: CX, cy: 20, r: 9, fill: shade(outfit, 0.35) }));
      for (let x = CX - hw; x <= CX + hw; x += 8) front.append(el('line', { x1: x, y1: 62, x2: x, y2: 72, stroke: shade(outfit, -0.45), 'stroke-width': 1, opacity: 0.6 }));
      break;
    case 'casque-audio':
      front.append(el('path', { d: `M${CX - hw - 6},${96} C${CX - hw - 8},${18} ${CX + hw + 8},${18} ${CX + hw + 6},${96}`, stroke: '#2a2d36', 'stroke-width': 7, fill: 'none', 'stroke-linecap': 'round' }));
      for (const s of [-1, 1]) front.append(el('rect', { x: CX + s * (hw + 6) - 9, y: 86, width: 18, height: 26, rx: 8, fill: '#2a2d36' }), el('rect', { x: CX + s * (hw + 6) - 6, y: 90, width: 12, height: 18, rx: 6, fill: outfit }));
      break;
    case 'couronne':
      front.append(el('path', { d: `M${CX - 26},${48} L${CX - 30},${22} L${CX - 14},${36} L${CX},${16} L${CX + 14},${36} L${CX + 30},${22} L${CX + 26},${48}Z`, fill: `url(#${ids.gold})`, stroke: '#a8740a', 'stroke-width': 1 }));
      for (const [x, c] of [[CX - 14, '#e23b5a'], [CX, '#2f7bff'], [CX + 14, '#26c281']]) front.append(el('circle', { cx: x, cy: 42, r: 3, fill: c }));
      break;
    default: break;
  }
  return { back, front };
}

// ─── Tenues ───────────────────────────────────────────────────────────────────
const TORSO = 'M28,200 C30,170 56,152 82,147 L118,147 C144,152 170,170 172,200Z';
function outfitLayer(kind, color, skin, ids) {
  const g = el('g');
  const dark = shade(color, -0.3), light = shade(color, 0.25);
  const torso = (fill) => el('path', { d: TORSO, fill });
  const neckline = (d, fill = skin) => el('path', { d, fill });
  const lapels = (fill) => [el('path', { d: 'M82,147 L100,190 L90,200 L64,200 L60,158Z', fill }), el('path', { d: 'M118,147 L100,190 L110,200 L136,200 L140,158Z', fill })];
  switch (kind) {
    case 'sweat':
      g.append(el('path', { d: 'M62,160 C60,138 140,138 138,160 L120,156 L80,156Z', fill: dark }), torso(`url(#${ids.cloth})`), neckline('M86,147 Q100,164 114,147Z'));
      g.append(el('line', { x1: 94, y1: 160, x2: 93, y2: 182, stroke: '#eee', 'stroke-width': 2 }), el('line', { x1: 106, y1: 160, x2: 107, y2: 182, stroke: '#eee', 'stroke-width': 2 }), el('path', { d: 'M76,186 L124,186 L120,200 L80,200Z', fill: dark, opacity: 0.6 }));
      break;
    case 'polo':
      g.append(torso(`url(#${ids.cloth})`), neckline('M88,147 L100,166 L112,147Z'), el('path', { d: 'M84,146 L100,162 L92,170 L78,152Z', fill: light }), el('path', { d: 'M116,146 L100,162 L108,170 L122,152Z', fill: light }));
      for (const y of [172, 182]) g.append(el('circle', { cx: 100, cy: y, r: 1.8, fill: dark }));
      break;
    case 'jean':
      g.append(torso('#4a6fa5'), neckline('M86,147 L100,186 L114,147Z', color), ...lapels('#3d5d8c'));
      g.append(el('path', { d: 'M46,180 L72,180 M128,180 L154,180', stroke: '#e4b45b', 'stroke-width': 1, 'stroke-dasharray': '2 2' }), el('rect', { x: 52, y: 176, width: 18, height: 14, rx: 2, fill: 'none', stroke: '#e4b45b', 'stroke-dasharray': '2 2' }));
      break;
    case 'maillot':
      g.append(torso(`url(#${ids.cloth})`), neckline('M88,147 L100,162 L112,147Z'), el('path', { d: 'M88,147 L100,162 L112,147', stroke: '#fff', 'stroke-width': 3, fill: 'none' }));
      g.append(el('path', { d: 'M34,186 L52,160 M166,186 L148,160', stroke: '#fff', 'stroke-width': 4, opacity: 0.9 }), el('text', { x: 100, y: 194, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 900, fill: '#fff', 'font-family': 'system-ui, sans-serif' }, document.createTextNode('10')));
      break;
    case 'cuir':
      g.append(torso('#2b2b31'), neckline('M86,147 L100,184 L114,147Z', color), ...lapels('#1d1d22'), el('line', { x1: 108, y1: 176, x2: 112, y2: 200, stroke: '#9aa0aa', 'stroke-width': 1.5 }), el('path', { d: 'M40,182 Q60,172 70,190', stroke: '#45454d', 'stroke-width': 2, fill: 'none' }));
      break;
    case 'labo':
      g.append(torso('#f4f6f9'), neckline('M86,147 L100,180 L114,147Z', color), ...lapels('#e3e7ee'), el('rect', { x: 124, y: 178, width: 18, height: 14, rx: 2, fill: 'none', stroke: '#c9ced8' }), el('rect', { x: 129, y: 170, width: 3, height: 14, rx: 1, fill: '#2f6bff' }));
      break;
    case 'costume':
      g.append(torso('#2b2f3a'), neckline('M86,147 L100,186 L114,147Z', '#f4f6f9'), el('path', { d: 'M97,152 L103,152 L105,160 L100,190 L95,160Z', fill: color }), ...lapels('#232733'));
      break;
    case 'kimono':
      g.append(torso(`url(#${ids.cloth})`), neckline('M88,147 L100,170 L112,147Z'), el('path', { d: 'M84,147 L116,200 L104,200 L78,152Z', fill: '#f4f1ea' }), el('path', { d: 'M116,147 L96,180 L92,172 L110,147Z', fill: '#f4f1ea' }));
      g.append(el('path', { d: 'M40,186 Q100,178 160,186', stroke: dark, 'stroke-width': 1.2, fill: 'none', opacity: 0.6 }));
      break;
    case 'spatiale':
      g.append(torso('#eef0f4'), el('ellipse', { cx: 100, cy: 150, rx: 26, ry: 8, fill: '#b9bfca', stroke: '#8a919e', 'stroke-width': 2 }), neckline('M88,146 Q100,152 112,146 L112,150 Q100,156 88,150Z'));
      g.append(el('rect', { x: 78, y: 170, width: 44, height: 22, rx: 4, fill: '#cfd4dd' }), el('circle', { cx: 88, cy: 181, r: 4, fill: color }), el('rect', { x: 96, y: 176, width: 20, height: 3, rx: 1.5, fill: '#5b6372' }), el('rect', { x: 96, y: 183, width: 14, height: 3, rx: 1.5, fill: '#5b6372' }), el('rect', { x: 140, y: 168, width: 16, height: 10, rx: 2, fill: color }));
      break;
    case 'armure':
      g.append(torso('#2a2f3d'), neckline('M88,147 L100,160 L112,147Z'), el('path', { d: 'M60,160 L100,150 L140,160 L132,200 L68,200Z', fill: '#3a4154', stroke: color, 'stroke-width': 2 }));
      g.append(el('path', { d: 'M100,160 L100,200 M74,170 L126,170', stroke: color, 'stroke-width': 2, opacity: 0.9 }), el('circle', { cx: 100, cy: 178, r: 6, fill: color, filter: `url(#${ids.glow})` }), el('path', { d: 'M28,200 C30,170 50,156 66,152 L60,176Z', fill: '#454d63', stroke: color, 'stroke-width': 1.5 }), el('path', { d: 'M172,200 C170,170 150,156 134,152 L140,176Z', fill: '#454d63', stroke: color, 'stroke-width': 1.5 }));
      break;
    case 'cape':
      g.append(el('path', { d: 'M40,200 C44,160 70,146 100,146 C130,146 156,160 160,200Z', fill: dark }), torso('#2b3250'), neckline('M88,147 L100,160 L112,147Z'), el('path', { d: 'M100,166 L108,176 L100,188 L92,176Z', fill: color, stroke: '#f2c14e', 'stroke-width': 1.5 }));
      g.append(el('path', { d: 'M76,150 L58,200 M124,150 L142,200', stroke: color, 'stroke-width': 6 }));
      break;
    case 'tshirt':
    default:
      g.append(torso(`url(#${ids.cloth})`), neckline('M86,147 Q100,166 114,147Z'), el('path', { d: 'M86,147 Q100,166 114,147', stroke: dark, 'stroke-width': 2.5, fill: 'none' }));
      break;
  }
  return g;
}

// ─── Traits du visage ─────────────────────────────────────────────────────────
const EYE_SHAPES = {
  amande: { w: 9, t: 6.5, b: 4.5, tilt: 0, crease: true }, ronds: { w: 8, t: 7.5, b: 6, tilt: 0, crease: true },
  etires: { w: 10, t: 4.8, b: 3, tilt: -1.2, crease: false }, tombants: { w: 9, t: 6, b: 4.5, tilt: 2, crease: true }, releves: { w: 9, t: 6, b: 4.2, tilt: -2.2, crease: true },
};
function eyes(kind, iris, skin, ids) {
  const g = el('g');
  const s = EYE_SHAPES[kind] || EYE_SHAPES.amande;
  for (const side of [-1, 1]) {
    const ex = CX + side * 17, ey = 97;
    const outer = ex + side * s.w, inner = ex - side * s.w;
    const oy = ey + s.tilt; // coin extérieur
    const d = `M${inner},${ey} Q${ex},${ey - s.t * 1.5} ${outer},${oy} Q${ex},${ey + s.b * 1.4} ${inner},${ey}Z`;
    const clip = `${ids.eye}${side}`;
    g.append(el('clipPath', { id: clip }, el('path', { d })));
    g.append(el('path', { d, fill: '#fbfbfb' }));
    const eg = el('g', { 'clip-path': `url(#${clip})` },
      el('circle', { cx: ex + side * 0.5, cy: ey + 0.3, r: 4.8, fill: `url(#${ids.iris})` }),
      el('circle', { cx: ex + side * 0.5, cy: ey + 0.3, r: 2.1, fill: '#0d0b0a' }),
      el('path', { d: `M${inner},${ey} Q${ex},${ey - s.t * 1.5} ${outer},${oy} L${outer},${ey - 12} L${inner},${ey - 12}Z`, fill: shade(skin, -0.25), opacity: 0.18 }));
    g.append(eg, el('circle', { cx: ex + side * 0.5 + 1.4, cy: ey - 1.3, r: 1.3, fill: '#fff' }));
    g.append(el('path', { d: `M${inner - side * 0.5},${ey + 0.3} Q${ex},${ey - s.t * 1.55} ${outer + side * 0.8},${oy - 0.5}`, stroke: '#2a1a14', 'stroke-width': 1.8, fill: 'none', 'stroke-linecap': 'round' }));
    g.append(el('path', { d: `M${outer},${oy - 0.5} l${side * 2.5},${-1.8}`, stroke: '#2a1a14', 'stroke-width': 1.3, 'stroke-linecap': 'round' }));
    if (s.crease) g.append(el('path', { d: `M${inner + side},${ey - s.t - 1.5} Q${ex},${ey - s.t * 1.9 - 1.5} ${outer - side},${oy - s.t - 1}`, stroke: shade(skin, -0.35), 'stroke-width': 0.9, fill: 'none', opacity: 0.55 }));
  }
  return g;
}
function brows(kind, color) {
  const g = el('g');
  const w = { fins: 1.8, naturels: 2.8, epais: 4.2, arques: 2.6, droits: 3 }[kind] || 2.8;
  for (const side of [-1, 1]) {
    const bx = CX + side * 17, by = 84;
    const d = kind === 'droits' ? `M${bx - side * 9},${by + 1} L${bx + side * 10},${by}`
      : kind === 'arques' ? `M${bx - side * 9},${by + 2} Q${bx + side * 2},${by - 6} ${bx + side * 10},${by + 1}`
        : `M${bx - side * 9},${by + 1.5} Q${bx},${by - 3} ${bx + side * 10},${by + 0.5}`;
    g.append(el('path', { d, stroke: color, 'stroke-width': w, fill: 'none', 'stroke-linecap': 'round' }));
  }
  return g;
}
function nose(kind, skin) {
  const g = el('g');
  const w = { etroit: 6, moyen: 8, large: 11, arrondi: 9, aquilin: 7.5 }[kind] || 8;
  const sh = shade(skin, -0.28);
  g.append(el('path', { d: kind === 'aquilin' ? `M${CX - 2},${92} Q${CX - 5},${104} ${CX - 3},${113}` : `M${CX - 2},${94} Q${CX - 4},${106} ${CX - 3},${113}`, stroke: sh, 'stroke-width': 1.6, fill: 'none', opacity: 0.55, 'stroke-linecap': 'round' }));
  g.append(el('ellipse', { cx: CX, cy: 113, rx: w * 0.55, ry: kind === 'arrondi' ? 4.5 : 3.6, fill: shade(skin, 0.12), opacity: 0.7 }));
  g.append(el('path', { d: `M${CX - w},${114} Q${CX - w * 0.6},${118} ${CX - 2},${117}`, stroke: sh, 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' }));
  g.append(el('path', { d: `M${CX + w},${114} Q${CX + w * 0.6},${118} ${CX + 2},${117}`, stroke: sh, 'stroke-width': 1.6, fill: 'none', 'stroke-linecap': 'round' }));
  g.append(el('ellipse', { cx: CX + 1.5, cy: 104, rx: 1.4, ry: 5, fill: '#fff', opacity: 0.22 }));
  return g;
}
function mouth(kind, skin) {
  const g = el('g');
  const lip = mix(skin, '#b04a4a', lum(skin) > 0.55 ? 0.45 : 0.25);
  const lipD = shade(lip, -0.25);
  const y = 127;
  const W = { fine: 11, moyenne: 13, pulpeuse: 14, sourire: 13, 'grand-sourire': 15 }[kind] || 13;
  if (kind === 'grand-sourire') {
    g.append(el('path', { d: `M${CX - W},${y - 2} Q${CX},${y + 12} ${CX + W},${y - 2} Q${CX},${y + 1} ${CX - W},${y - 2}Z`, fill: '#5a1f22' }));
    g.append(el('path', { d: `M${CX - W + 3},${y - 0.5} Q${CX},${y + 3} ${CX + W - 3},${y - 0.5} L${CX + W - 5},${y + 2.5} Q${CX},${y + 5} ${CX - W + 5},${y + 2.5}Z`, fill: '#fff' }));
    g.append(el('path', { d: `M${CX - W},${y - 2} Q${CX},${y + 12} ${CX + W},${y - 2}`, stroke: lipD, 'stroke-width': 1.6, fill: 'none' }));
    return g;
  }
  const up = kind === 'fine' ? 1.6 : kind === 'pulpeuse' ? 4 : 2.8;
  const lo = kind === 'fine' ? 2.2 : kind === 'pulpeuse' ? 6 : 4;
  const curve = kind === 'sourire' ? 3 : 0;
  g.append(el('path', { d: `M${CX - W},${y - curve} Q${CX - W / 2},${y - up - 1} ${CX - 2},${y - up + 0.5} Q${CX},${y - up + 1.5} ${CX + 2},${y - up + 0.5} Q${CX + W / 2},${y - up - 1} ${CX + W},${y - curve} Q${CX},${y + 1} ${CX - W},${y - curve}Z`, fill: lipD }));
  g.append(el('path', { d: `M${CX - W},${y - curve} Q${CX},${y + lo * 2} ${CX + W},${y - curve} Q${CX},${y + 1} ${CX - W},${y - curve}Z`, fill: lip }));
  g.append(el('path', { d: `M${CX - W + 1},${y - curve} Q${CX},${y + 1.5 + curve / 2} ${CX + W - 1},${y - curve}`, stroke: shade(lipD, -0.3), 'stroke-width': 1.1, fill: 'none' }));
  g.append(el('ellipse', { cx: CX, cy: y + lo * 0.6 + 1, rx: W * 0.35, ry: 1.2, fill: '#fff', opacity: 0.25 }));
  return g;
}
function facialHair(kind, color, shape) {
  const g = el('g');
  const c = color;
  if (kind === 'moustache' || kind === 'barbe' || kind === 'bouc') g.append(el('path', { d: `M${CX - 15},${125} Q${CX - 8},${117} ${CX},${120} Q${CX + 8},${117} ${CX + 15},${125} Q${CX + 8},${121} ${CX},${123} Q${CX - 8},${121} ${CX - 15},${125}Z`, fill: c }));
  if (kind === 'bouc') g.append(el('path', { d: `M${CX - 9},${136} Q${CX},${134} ${CX + 9},${136} Q${CX + 8},${148} ${CX},${150} Q${CX - 8},${148} ${CX - 9},${136}Z`, fill: c }));
  if (kind === 'barbe-courte' || kind === 'barbe') {
    const pts = (SHAPES[shape] || SHAPES.ovale);
    const jaw = pts[3][0], low = pts[5];
    const d = `M${CX - jaw},${102} C${CX - jaw},${130} ${CX - low[0] - 6},${CY + low[1] + (kind === 'barbe' ? 10 : 2)} ${CX},${CY + pts[6][1] + (kind === 'barbe' ? 9 : 1)} C${CX + low[0] + 6},${CY + low[1] + (kind === 'barbe' ? 10 : 2)} ${CX + jaw},${130} ${CX + jaw},${102} C${CX + jaw - 6},${118} ${CX + 18},${134} ${CX},${134} C${CX - 18},${134} ${CX - jaw + 6},${118} ${CX - jaw},${102}Z`;
    g.append(el('path', { d, fill: c, opacity: kind === 'barbe' ? 1 : 0.5 }));
  }
  return g;
}
function marks(kind, skin) {
  const g = el('g');
  if (kind === 'rousseur') {
    const pts = [[-20, 108], [-15, 112], [-24, 113], [-11, 107], [20, 108], [15, 112], [24, 113], [11, 107], [-5, 104], [5, 104]];
    pts.forEach(([x, y]) => g.append(el('circle', { cx: CX + x, cy: y, r: 1.1, fill: shade(skin, -0.32), opacity: 0.7 })));
  } else if (kind === 'grain') g.append(el('circle', { cx: CX + 19, cy: 120, r: 1.6, fill: shade(skin, -0.55) }));
  else if (kind === 'vitiligo') {
    const light = mix(skin, '#f6e3d6', 0.75);
    g.append(el('path', { d: `M${CX + 14},${84} q8,-6 16,2 q4,10 -4,16 q-8,4 -12,-4 q-6,-6 0,-14Z`, fill: light }), el('path', { d: `M${CX - 30},${118} q6,-6 12,0 q2,8 -6,10 q-8,0 -6,-10Z`, fill: light }), el('path', { d: `M${CX - 6},${64} q8,-4 12,2 q0,6 -8,6 q-6,-2 -4,-8Z`, fill: light }));
  } else if (kind === 'fossettes') for (const s of [-1, 1]) g.append(el('path', { d: `M${CX + s * 20},${124} q${s * 1.5},3 0,6`, stroke: shade(skin, -0.3), 'stroke-width': 1.2, fill: 'none', 'stroke-linecap': 'round' }));
  return g;
}
function glasses(kind, ids) {
  const g = el('g');
  const frame = '#1f2128';
  if (kind === 'rondes') { for (const s of [-1, 1]) g.append(el('circle', { cx: CX + s * 17, cy: 97, r: 11, fill: '#fff', 'fill-opacity': 0.08, stroke: frame, 'stroke-width': 2 })); g.append(el('path', { d: `M${CX - 6},${96} Q${CX},${92} ${CX + 6},${96}`, stroke: frame, 'stroke-width': 2, fill: 'none' })); }
  if (kind === 'rectangles') { for (const s of [-1, 1]) g.append(el('rect', { x: CX + s * 17 - 12, y: 89, width: 24, height: 16, rx: 4, fill: '#fff', 'fill-opacity': 0.08, stroke: frame, 'stroke-width': 2.2 })); g.append(el('line', { x1: CX - 5, y1: 95, x2: CX + 5, y2: 95, stroke: frame, 'stroke-width': 2 })); }
  if (kind === 'soleil') { for (const s of [-1, 1]) g.append(el('path', { d: `M${CX + s * 5},${90} L${CX + s * 29},${90} Q${CX + s * 30},${106} ${CX + s * 17},${107} Q${CX + s * 5},${106} ${CX + s * 5},${90}Z`, fill: `url(#${ids.lens})`, stroke: frame, 'stroke-width': 1.5 })); g.append(el('line', { x1: CX - 5, y1: 92, x2: CX + 5, y2: 92, stroke: frame, 'stroke-width': 2 })); }
  if (kind === 'etoiles') for (const s of [-1, 1]) {
    const cx = CX + s * 17, cy = 97, pts = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 6 : 14; pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`); }
    g.append(el('polygon', { points: pts.join(' '), fill: '#ff5fa8', 'fill-opacity': 0.55, stroke: '#ff2b8a', 'stroke-width': 2 }));
  }
  if (kind === 'visiere') g.append(el('rect', { x: CX - 36, y: 88, width: 72, height: 17, rx: 8.5, fill: `url(#${ids.visor})`, opacity: 0.92, filter: `url(#${ids.glow})` }), el('rect', { x: CX - 30, y: 91, width: 30, height: 3, rx: 1.5, fill: '#fff', opacity: 0.6 }));
  return g;
}
function earrings(kind, ear) {
  const g = el('g');
  for (const s of [-1, 1]) {
    const x = CX + s * ear, y = 110;
    if (kind === 'perles') g.append(el('circle', { cx: x, cy: y + 2, r: 2.6, fill: '#fbf7ef', stroke: '#d8cfc0', 'stroke-width': 0.6 }));
    if (kind === 'creoles') g.append(el('circle', { cx: x, cy: y + 7, r: 6, fill: 'none', stroke: '#e1b12c', 'stroke-width': 1.8 }));
    if (kind === 'diamants') g.append(el('path', { d: `M${x},${y - 2} l2.6,3 l-2.6,3 l-2.6,-3Z`, fill: '#bfefff', stroke: '#fff', 'stroke-width': 0.6 }));
  }
  return g;
}
function neckAcc(kind, outfit, ids) {
  const g = el('g');
  if (kind === 'chaine') g.append(el('path', { d: 'M84,148 Q100,176 116,148', stroke: '#e1b12c', 'stroke-width': 2, fill: 'none', 'stroke-dasharray': '3 1.5' }));
  if (kind === 'echarpe') g.append(el('path', { d: 'M78,142 Q100,160 122,142 L126,156 Q100,174 74,156Z', fill: mix(outfit, '#ffffff', 0.35) }), el('path', { d: 'M108,160 L116,196 L104,196 L100,164Z', fill: mix(outfit, '#ffffff', 0.25) }));
  if (kind === 'ruban') { // ruban du respect (distinction de Civisme)
    g.append(el('path', { d: 'M126,160 C116,150 122,140 128,146 C134,140 140,150 130,160 L138,178 L132,178 L128,168 L124,178 L118,178Z', fill: `url(#${ids.gold})`, stroke: '#0e7c86', 'stroke-width': 1.6 }));
    g.append(el('circle', { cx: 128, cy: 151, r: 2.2, fill: '#0e7c86' }));
  }
  if (kind === 'medaille') g.append(el('path', { d: 'M86,147 L100,172 L114,147', stroke: '#2f6bff', 'stroke-width': 5, fill: 'none' }), el('circle', { cx: 100, cy: 178, r: 8, fill: `url(#${ids.gold})`, stroke: '#a8740a' }), el('text', { x: 100, y: 181.5, 'text-anchor': 'middle', 'font-size': 9, 'font-weight': 900, fill: '#7a5205', 'font-family': 'system-ui, sans-serif' }, document.createTextNode('1')));
  return g;
}

/**
 * Dessine un avatar personnalisé.
 * @param {Record<string, string>} rawConfig configuration (réglage → option)
 * @param {{ size?: number, title?: string }} [opts]
 * @returns {SVGSVGElement}
 */
export function renderAvatar(rawConfig, opts = {}) {
  const c = normalizeConfig(rawConfig);
  const p = `av${++uid}-`;
  const ids = { bg: p + 'bg', skin: p + 'skin', hair: p + 'hair', iris: p + 'iris', cloth: p + 'cloth', scarf: p + 'scarf', gold: p + 'gold', lens: p + 'lens', visor: p + 'visor', glow: p + 'glow', shadow: p + 'sh', eye: p + 'eye' };
  const skin = colorOf('skin', c.skin), hairC = colorOf('hairColor', c.hairColor), outfitC = colorOf('outfitColor', c.outfitColor), irisC = colorOf('eyeColor', c.eyeColor);
  const pts = headPoints(c.face);
  const half = SHAPES[c.face] || SHAPES.ovale;
  const hw = half[2][0], ear = half[3][0];
  const radial = (id, stops, cx = '42%', cy = '32%', r = '75%') => el('radialGradient', { id, cx, cy, r }, stops.map(([o, col]) => el('stop', { offset: o, 'stop-color': col })));
  const linear = (id, stops, y2 = 1) => el('linearGradient', { id, x1: 0, y1: 0, x2: 0, y2 }, stops.map(([o, col]) => el('stop', { offset: o, 'stop-color': col })));
  const defs = el('defs', {},
    radial(ids.skin, [[0, shade(skin, 0.14)], [0.6, skin], [1, shade(skin, -0.22)]]),
    linear(ids.hair, [[0, shade(hairC, 0.18)], [0.5, hairC], [1, shade(hairC, -0.3)]]),
    radial(ids.iris, [[0, shade(irisC, 0.35)], [0.7, irisC], [1, shade(irisC, -0.45)]], '50%', '45%', '60%'),
    linear(ids.cloth, [[0, shade(outfitC, 0.2)], [1, shade(outfitC, -0.25)]]),
    linear(ids.scarf, [[0, shade(mix(outfitC, '#3a2a4a', 0.25), 0.15)], [1, shade(mix(outfitC, '#3a2a4a', 0.25), -0.25)]]),
    linear(ids.gold, [[0, '#fff2a8'], [0.5, '#f2c14e'], [1, '#b98510']]),
    linear(ids.lens, [[0, '#4b4f63'], [1, '#0d0f16']]),
    el('linearGradient', { id: ids.visor, x1: 0, y1: 0, x2: 1, y2: 0 }, el('stop', { offset: 0, 'stop-color': '#19e6ff' }), el('stop', { offset: 1, 'stop-color': '#ff2bd6' })),
    el('filter', { id: ids.glow, x: '-50%', y: '-50%', width: '200%', height: '200%' }, el('feGaussianBlur', { stdDeviation: 1.6, result: 'b' }), el('feMerge', {}, el('feMergeNode', { in: 'b' }), el('feMergeNode', { in: 'SourceGraphic' }))),
    el('filter', { id: ids.shadow, x: '-20%', y: '-20%', width: '140%', height: '150%' }, el('feDropShadow', { dx: 0, dy: 3, stdDeviation: 3, 'flood-color': '#000', 'flood-opacity': 0.28 })));

  const covered = c.headwear === 'foulard' || c.headwear === 'turban';
  const hairL = covered ? { back: el('g'), front: el('g') } : hair(c.hair, hairC, hw, ids);
  // Sous un bonnet, une casquette ou un turban, on ne garde que l'arrière des cheveux longs.
  const hatOnTop = ['casquette', 'bonnet', 'casque-audio'].includes(c.headwear);
  const hw2 = headwear(c.headwear, hw, outfitC, ids);

  const svgEl = el('svg', { xmlns: NS, viewBox: '0 0 200 200', width: opts.size || 96, height: opts.size || 96, role: 'img', 'aria-label': opts.title || 'Avatar personnalisé', class: 'av-svg' },
    defs,
    background(ids.bg, c.background, defs),
    hw2.back,
    hairL.back,
    el('rect', { x: 86, y: 128, width: 28, height: 30, rx: 8, fill: shade(skin, -0.12) }),
    el('ellipse', { cx: CX, cy: 140, rx: 16, ry: 6, fill: shade(skin, -0.35), opacity: 0.45 }),
    outfitLayer(c.outfit, outfitC, skin, ids),
    neckAcc(c.neck, outfitC, ids),
    el('g', { filter: `url(#${ids.shadow})` },
      el('ellipse', { cx: CX - ear, cy: 102, rx: 7, ry: 11, fill: shade(skin, -0.08) }),
      el('ellipse', { cx: CX + ear, cy: 102, rx: 7, ry: 11, fill: shade(skin, -0.08) }),
      el('path', { d: smooth(pts), fill: `url(#${ids.skin})` })),
    el('path', { d: `M${CX - ear + 2},${99} q-3,4 0,8 M${CX + ear - 2},${99} q3,4 0,8`, stroke: shade(skin, -0.3), 'stroke-width': 1.2, fill: 'none' }),
    earrings(c.earrings, ear + 1),
    marks(c.marks === 'vitiligo' ? 'vitiligo' : 'aucun', skin),
    el('ellipse', { cx: CX - 22, cy: 114, rx: 8, ry: 4.5, fill: '#ff6b6b', opacity: 0.13 }),
    el('ellipse', { cx: CX + 22, cy: 114, rx: 8, ry: 4.5, fill: '#ff6b6b', opacity: 0.13 }),
    eyes(c.eyes, irisC, skin, ids),
    brows(c.brows, ['platine', 'blanc', 'gris'].includes(c.hairColor) ? shade(hairC, -0.25) : shade(hairC, -0.1)),
    nose(c.nose, skin),
    mouth(c.mouth, skin),
    marks(c.marks === 'vitiligo' ? 'aucun' : c.marks, skin),
    facialHair(c.facial, shade(hairC, -0.05), c.face),
    hatOnTop ? null : hairL.front,
    hw2.front,
    glasses(c.glasses, ids));
  // Avec un chapeau : mèches visibles sur les côtés seulement (sous le couvre-chef).
  if (hatOnTop && !covered) {
    const sides = hair(c.hair, hairC, hw, ids).front;
    sides.setAttribute('clip-path', `url(#${p}below)`);
    defs.append(el('clipPath', { id: `${p}below` }, el('rect', { x: 0, y: 64, width: 200, height: 136 })));
    svgEl.insertBefore(sides, hw2.front);
  }
  return /** @type {SVGSVGElement} */ (svgEl);
}
