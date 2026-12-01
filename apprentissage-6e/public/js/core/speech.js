// @ts-check
// Normalisation phonétique pour la synthèse vocale gratuite du navigateur (Web Speech API).
// Transforme le texte des leçons et exercices (Markdown léger + mathématiques LaTeX entre $…$)
// en français parlé naturel : « $x^2$ » → « x au carré », « $\frac{a}{b}$ » → « a sur b »,
// « $\sqrt{x}$ » → « racine carrée de x »… puis le découpe en phrases courtes (pauses naturelles,
// et contournement de la coupure des longues lectures sur certains navigateurs).
// Module PUR (aucun accès au DOM) : testé dans Node.

/** Mots parlés pour les commandes LaTeX sans argument. */
const COMMANDS = /** @type {Record<string, string>} */ ({
  times: ' fois ', cdot: ' fois ', div: ' divisé par ', pm: ' plus ou moins ', mp: ' moins ou plus ',
  leq: ' inférieur ou égal à ', le: ' inférieur ou égal à ', geq: ' supérieur ou égal à ', ge: ' supérieur ou égal à ',
  neq: ' différent de ', ne: ' différent de ', approx: ' environ égal à ', simeq: ' environ égal à ', equiv: ' équivalent à ',
  lt: ' inférieur à ', gt: ' supérieur à ', to: ' tend vers ', rightarrow: ' donne ', Rightarrow: ' donc ', implies: ' donc ',
  iff: ' équivaut à ', Leftrightarrow: ' équivaut à ', infty: " l'infini ", pi: ' pi ', alpha: ' alpha ', beta: ' bêta ',
  gamma: ' gamma ', delta: ' delta ', Delta: ' delta ', theta: ' thêta ', lambda: ' lambda ', mu: ' mu ', sigma: ' sigma ',
  omega: ' oméga ', varepsilon: ' epsilon ', epsilon: ' epsilon ', in: ' appartient à ', notin: " n'appartient pas à ",
  subset: ' est inclus dans ', cup: ' union ', cap: ' inter ', emptyset: ' ensemble vide ', forall: ' pour tout ',
  exists: ' il existe ', parallel: ' parallèle à ', perp: ' perpendiculaire à ', angle: ' angle ', degree: ' degrés ',
  circ: ' degrés ', ldots: ' et cetera ', dots: ' et cetera ', cdots: ' et cetera ', quad: ' ', qquad: ' ',
  ln: ' logarithme népérien de ', log: ' logarithme de ', exp: ' exponentielle de ', sin: ' sinus de ', cos: ' cosinus de ',
  tan: ' tangente de ', percent: ' pour cent ', '%': ' pour cent ', ',': ' ', ';': ' ', '!': '', ' ': ' ', '{': '', '}': '',
  left: '', right: '', displaystyle: '', limits: '', '\\': ', ',
});
/** Ensembles de nombres. */
const SETS = /** @type {Record<string, string>} */ ({ R: ' R ', N: ' N ', Z: ' Z ', Q: ' Q ', D: ' D ', C: ' C ' });
/** Petits exposants dits naturellement. */
const POWERS = /** @type {Record<string, string>} */ ({ '2': ' au carré ', '3': ' au cube ', '-1': ' puissance moins 1 ', '\\prime': ' prime ', "'": ' prime ' });

/**
 * Lit un groupe LaTeX à partir de la position i : « {…} » (accolades équilibrées) ou un seul caractère / commande.
 * @param {string} s
 * @param {number} i
 * @returns {{ text: string, end: number }}
 */
function readGroup(s, i) {
  while (s[i] === ' ') i++;
  if (s[i] === '{') {
    let depth = 0;
    for (let j = i; j < s.length; j++) {
      if (s[j] === '{') depth++;
      else if (s[j] === '}' && --depth === 0) return { text: s.slice(i + 1, j), end: j + 1 };
    }
    return { text: s.slice(i + 1), end: s.length };
  }
  if (s[i] === '\\') {
    const m = /^\\([A-Za-z]+|.)/.exec(s.slice(i));
    if (m) return { text: m[0], end: i + m[0].length };
  }
  // Nombre entier ou décimal d'un bloc (ex. « 10 » dans 10^{3} n'est pas concerné ; ici « 2 » dans x^2).
  return { text: s[i] ?? '', end: i + 1 };
}

/** Lit un argument optionnel « […] » (ex. indice de racine). */
function readOptional(s, i) {
  while (s[i] === ' ') i++;
  if (s[i] !== '[') return { text: null, end: i };
  const close = s.indexOf(']', i);
  return close < 0 ? { text: null, end: i } : { text: s.slice(i + 1, close), end: close + 1 };
}

/** Un groupe court se lit sans pause ; un groupe long est encadré pour rester compréhensible. */
const isSimple = (t) => /^\s*[\w,.]+\s*$/.test(t);

/**
 * Convertit une expression LaTeX en français parlé.
 * @param {string} tex
 * @returns {string}
 */
export function latexToSpeech(tex) {
  const s = String(tex).replace(/\{,\}/g, ',');
  let out = '';
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '\\') {
      const m = /^\\([A-Za-z]+|.)/.exec(s.slice(i));
      const name = m ? m[1] : '';
      i += m ? m[0].length : 1;
      if (name === 'frac' || name === 'dfrac' || name === 'tfrac') {
        const a = readGroup(s, i); const b = readGroup(s, a.end); i = b.end;
        const num = latexToSpeech(a.text), den = latexToSpeech(b.text);
        out += isSimple(a.text) && isSimple(b.text) ? ` ${num} sur ${den} ` : ` la fraction ${num}, sur ${den}, `;
      } else if (name === 'sqrt') {
        const n = readOptional(s, i); const g = readGroup(s, n.end); i = g.end;
        const root = n.text === '3' ? 'racine cubique de' : n.text ? `racine ${latexToSpeech(n.text)}-ième de` : 'racine carrée de';
        out += ` ${root} ${latexToSpeech(g.text)} `;
      } else if (name === 'mathbb') {
        const g = readGroup(s, i); i = g.end; out += SETS[g.text] ?? ` ${g.text} `;
      } else if (name === 'text' || name === 'mathrm' || name === 'textbf' || name === 'mathbf' || name === 'operatorname') {
        const g = readGroup(s, i); i = g.end; out += ` ${g.text} `;
      } else if (name === 'overrightarrow' || name === 'vec') {
        const g = readGroup(s, i); i = g.end; out += ` vecteur ${latexToSpeech(g.text)} `;
      } else if (name === 'widehat' || name === 'hat') {
        const g = readGroup(s, i); i = g.end; out += ` angle ${latexToSpeech(g.text)} `;
      } else if (name === 'overline') {
        const g = readGroup(s, i); i = g.end; out += ` ${latexToSpeech(g.text)} barre `;
      } else if (name === 'lim') {
        out += ' limite ';
        if (s[i] === '_') { const g = readGroup(s, i + 1); i = g.end; out += ` quand ${latexToSpeech(g.text)} , de `; }
      } else if (name === 'sum' || name === 'int') {
        out += name === 'sum' ? ' somme ' : ' intégrale ';
        if (s[i] === '_') { const g = readGroup(s, i + 1); i = g.end; out += ` de ${latexToSpeech(g.text)} `; }
        if (s[i] === '^') { const g = readGroup(s, i + 1); i = g.end; out += ` à ${latexToSpeech(g.text)} , de `; }
      } else if (name in COMMANDS) {
        out += COMMANDS[name];
      } else {
        out += ` ${name} `;
      }
    } else if (c === '^') {
      const g = readGroup(s, i + 1); i = g.end;
      const key = g.text.trim();
      out += POWERS[key] ?? ` puissance ${latexToSpeech(g.text)} `;
    } else if (c === '_') {
      const g = readGroup(s, i + 1); i = g.end;
      out += ` indice ${latexToSpeech(g.text)} `;
    } else if (c === "'") {
      out += ' prime '; i++;
    } else if (c === '(' && /[A-Za-z]\s*'*\s*$/.test(s.slice(0, i))) {
      // f(x), u(n)… : « f de x »
      out += ' de '; i++;
    } else if (c === '|') {
      // |x| : valeur absolue (ouvrante si on n'est pas déjà dans une valeur absolue)
      const close = s.indexOf('|', i + 1);
      if (close > i) { out += ` valeur absolue de ${latexToSpeech(s.slice(i + 1, close))} `; i = close + 1; } else i++;
    } else {
      out += ({ '+': ' plus ', '-': ' moins ', '−': ' moins ', '×': ' fois ', '÷': ' divisé par ', '=': ' égale ',
        '<': ' inférieur à ', '>': ' supérieur à ', '≤': ' inférieur ou égal à ', '≥': ' supérieur ou égal à ',
        '≠': ' différent de ', '≈': ' environ égal à ', '%': ' pour cent ', '{': '', '}': '', '&': ' ', '~': ' ',
        ')': ' ', '(': ' ', '[': ' ', ']': ' ', '/': ' sur ', '°': ' degrés ' })[c] ?? c;
      i++;
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}

/**
 * Texte enrichi (Markdown léger + $maths$) → texte à prononcer.
 * @param {string} text
 * @returns {string}
 */
export function normalizeForSpeech(text) {
  let t = String(text ?? '');
  // Mathématiques en bloc puis en ligne.
  t = t.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => ` ${latexToSpeech(m)}. `);
  t = t.replace(/\$([^$\n]+?)\$/g, (_, m) => ` ${latexToSpeech(m)} `);
  return t
    .replace(/\*\*([^*]+)\*\*/g, '$1') // gras
    .replace(/^\s*[-•]\s+/gm, '') // puces
    .replace(/[«»"]/g, '')
    .replace(/→|⇒/g, ' donne ')
    .replace(/(\d)\s*%/g, '$1 pour cent')
    .replace(/(\d)\s*°/g, '$1 degrés')
    .replace(/\bex\.\s/gi, 'par exemple, ')
    .replace(/\bcf\.\s/gi, 'voir ')
    .replace(/[_^\\{}]/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Découpe en morceaux prononçables (phrases), chacun ≤ max caractères, coupés aux virgules si besoin.
 * @param {string} text texte DÉJÀ normalisé
 * @param {number} [max]
 * @returns {string[]}
 */
export function splitForSpeech(text, max = 180) {
  const sentences = String(text).split(/(?<=[.!?;:])\s+|\n+/).map((x) => x.trim()).filter(Boolean);
  /** @type {string[]} */
  const out = [];
  for (const sentence of sentences) {
    if (sentence.length <= max) { out.push(sentence); continue; }
    let cur = '';
    for (const part of sentence.split(/(?<=,)\s+/)) {
      if ((cur + ' ' + part).trim().length > max && cur) { out.push(cur.trim()); cur = part; } else cur = `${cur} ${part}`;
    }
    if (cur.trim()) {
      // Morceau encore trop long (aucune virgule) : coupe aux espaces.
      let rest = cur.trim();
      while (rest.length > max) { const cut = rest.lastIndexOf(' ', max); const k = cut > 40 ? cut : max; out.push(rest.slice(0, k)); rest = rest.slice(k).trim(); }
      if (rest) out.push(rest);
    }
  }
  return out;
}

/**
 * Prépare un texte (ou plusieurs blocs : énoncé, étapes de correction…) pour la lecture.
 * @param {string | string[]} input
 * @returns {string[]}
 */
export function prepareSpeech(input) {
  const blocks = Array.isArray(input) ? input : [input];
  return blocks.flatMap((b) => splitForSpeech(normalizeForSpeech(b))).filter((x) => /[\p{L}\p{N}]/u.test(x));
}
