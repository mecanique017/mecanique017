// Générateur de mots croisés : place des mots qui se croisent sur une grille, puis numérote les définitions.
import { shuffle } from './utils.js';

/**
 * @param {{word:string, clue:string}[]} list  mots en MAJUSCULES sans accents
 * @returns {{rows, cols, grid: string[][], entries: {num, dir, r, c, answer, clue}[]}}
 */
export function buildCrossword(list, rng, target = 7) {
  let best = null;
  for (let attempt = 0; attempt < 25; attempt++) {
    const words = shuffle(rng, list).slice(0, 16).sort((a, b) => b.word.length - a.word.length);
    const res = tryBuild(words, rng, target);
    if (!best || res.placed.length > best.placed.length) best = res;
    if (best.placed.length >= target) break;
  }
  return finalize(best.cells, best.placed);
}

function tryBuild(words, rng, target) {
  const cells = new Map(); // "r,c" -> lettre
  const placed = [];
  const key = (r, c) => `${r},${c}`;
  const put = (w, r, c, dir) => {
    const [dr, dc] = dir === 'H' ? [0, 1] : [1, 0];
    for (let i = 0; i < w.word.length; i++) cells.set(key(r + dr * i, c + dc * i), w.word[i]);
    placed.push({ ...w, r, c, dir });
  };
  const fits = (w, r, c, dir) => {
    const [dr, dc] = dir === 'H' ? [0, 1] : [1, 0];
    const L = w.word.length;
    if (cells.has(key(r - dr, c - dc)) || cells.has(key(r + dr * L, c + dc * L))) return -1;
    let cross = 0;
    for (let i = 0; i < L; i++) {
      const rr = r + dr * i, cc = c + dc * i;
      const cur = cells.get(key(rr, cc));
      if (cur) { if (cur !== w.word[i]) return -1; cross++; continue; }
      // Case nouvelle : pas de voisin sur les côtés (évite les mots collés).
      if (cells.has(key(rr + dc, cc + dr)) || cells.has(key(rr - dc, cc - dr))) return -1;
    }
    return cross;
  };
  put(words[0], 0, 0, 'H');
  for (const w of words.slice(1)) {
    if (placed.length >= target) break;
    if (placed.some((p) => p.word === w.word)) continue;
    const options = [];
    for (const [k, letter] of cells) {
      const [r0, c0] = k.split(',').map(Number);
      for (let i = 0; i < w.word.length; i++) {
        if (w.word[i] !== letter) continue;
        for (const dir of ['H', 'V']) {
          const r = dir === 'H' ? r0 : r0 - i, c = dir === 'H' ? c0 - i : c0;
          const cross = fits(w, r, c, dir);
          if (cross > 0 && cross < w.word.length) options.push({ r, c, dir, cross });
        }
      }
    }
    if (!options.length) continue;
    options.sort((a, b) => b.cross - a.cross || rng() - 0.5);
    const o = options[0];
    put(w, o.r, o.c, o.dir);
  }
  return { cells, placed };
}

function finalize(cells, placed) {
  const coords = [...cells.keys()].map((k) => k.split(',').map(Number));
  const minR = Math.min(...coords.map((x) => x[0])), minC = Math.min(...coords.map((x) => x[1]));
  const rows = Math.max(...coords.map((x) => x[0])) - minR + 1, cols = Math.max(...coords.map((x) => x[1])) - minC + 1;
  const grid = Array.from({ length: rows }, () => Array(cols).fill(null));
  for (const [r, c] of coords) grid[r - minR][c - minC] = cells.get(`${r},${c}`);
  const starts = [...new Set(placed.map((p) => `${p.r - minR},${p.c - minC}`))]
    .map((k) => k.split(',').map(Number)).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const numOf = new Map(starts.map(([r, c], i) => [`${r},${c}`, i + 1]));
  const entries = placed.map((p) => ({ num: numOf.get(`${p.r - minR},${p.c - minC}`), dir: p.dir, r: p.r - minR, c: p.c - minC, answer: p.word, clue: p.clue }))
    .sort((a, b) => a.num - b.num);
  return { rows, cols, grid, entries };
}
