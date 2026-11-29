// Utilitaires purs (utilisables dans le navigateur ET dans Node pour les tests).

/** Générateur pseudo-aléatoire reproductible (mulberry32). */
export function makeRng(seed = Date.now()) {
  let a = seed >>> 0;
  return function rng() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const randInt = (rng, min, max) => min + Math.floor(rng() * (max - min + 1));
export const pick = (rng, arr) => arr[Math.floor(rng() * arr.length)];

export function shuffle(rng, arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Prend n éléments distincts au hasard. */
export const sample = (rng, arr, n) => shuffle(rng, arr).slice(0, n);

/** Construit un QCM : mélange la bonne réponse parmi des distracteurs uniques. */
export function buildChoices(rng, correct, distractors, total = 4) {
  const uniq = [...new Set(distractors.filter((d) => d !== correct))];
  const choices = shuffle(rng, [correct, ...sample(rng, uniq, total - 1)]);
  return { choices, answer: choices.indexOf(correct) };
}

export const stripAccents = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '');

/** Normalise une réponse tapée : espaces, apostrophes, casse. */
export function normalizeAnswer(s) {
  return String(s ?? '')
    .replace(/[’`´]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export const capitalize = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

/** Signature courte d'un exercice pour éviter les doublons. */
export function signature(ex) {
  const core = [ex.type, ex.question, ex.text, ex.statement, ex.passage?.slice(0, 40),
    (ex.tokens || []).join(' '), (ex.items || []).join('|'), (ex.choices || []).join('|')].join('#');
  let h = 0;
  for (let i = 0; i < core.length; i++) h = (Math.imul(31, h) + core.charCodeAt(i)) | 0;
  return String(h >>> 0);
}

export function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function daysBetween(a, b) {
  const da = new Date(a + 'T12:00:00');
  const db = new Date(b + 'T12:00:00');
  return Math.round((db - da) / 86400000);
}

// --- Nombres (écriture française) ------------------------------------------------

/** Formate un nombre à la française : virgule décimale, espace pour les milliers (2 000). */
export function fmt(n, maxDecimals = 3) {
  const r = Number(Number(n).toFixed(maxDecimals));
  let [int, dec] = String(Math.abs(r)).split('.');
  if (int.length > 3) int = int.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return (r < 0 ? '-' : '') + int + (dec ? ',' + dec : '');
}

/** Lit un nombre écrit par l'élève (« 3,5 », « 3.5 », « 1 000 »). Renvoie NaN si ce n'est pas un nombre. */
export function parseNumber(s) {
  const t = String(s ?? '').trim().replace(/[\s  ]/g, '').replace(/[−–]/g, '-').replace(',', '.');
  if (!/^-?\d+(\.\d+)?$|^-?\.\d+$/.test(t)) return NaN;
  return Number(t);
}

export const isNumericAnswer = (s) => !Number.isNaN(parseNumber(s));

/** Arrondi sûr (évite 0.1 + 0.2 = 0.30000000000000004). */
export const round = (n, d = 6) => Number(Number(n).toFixed(d));

export const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));

// --- Dates ---------------------------------------------------------------------------
/** Identifiant de semaine ISO (lundi → dimanche), ex. « 2026-W48 ». */
export function isoWeek(d = new Date()) {
  const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = t.getUTCDay() || 7;
  t.setUTCDate(t.getUTCDate() + 4 - day);
  const y = t.getUTCFullYear();
  const w = Math.ceil(((t - Date.UTC(y, 0, 1)) / 86400000 + 1) / 7);
  return `${y}-W${String(w).padStart(2, '0')}`;
}
export function addDays(key, n) {
  const d = new Date(key + 'T12:00:00');
  d.setDate(d.getDate() + n);
  return todayKey(d);
}

// --- SHA-256 (petit, sans dépendance : fonctionne aussi hors https où crypto.subtle est absent) ---
export function sha256(msg) {
  const K = [0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2];
  const bytes = [...new TextEncoder().encode(msg)];
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while (bytes.length % 64 !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push(Math.floor(bitLen / 2 ** (i * 8)) & 0xff);
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < bytes.length; o += 64) {
    const w = new Array(64);
    for (let i = 0; i < 16; i++) w[i] = (bytes[o + 4 * i] << 24) | (bytes[o + 4 * i + 1] << 16) | (bytes[o + 4 * i + 2] << 8) | bytes[o + 4 * i + 3];
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22)) + ((a & b) ^ (a & c) ^ (b & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map((x) => (x >>> 0).toString(16).padStart(8, '0')).join('');
}
