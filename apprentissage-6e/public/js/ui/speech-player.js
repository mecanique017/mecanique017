// @ts-check
// Lecteur audio des explications (Web Speech API, 100 % gratuit et hors ligne selon les voix de l'appareil).
// - File de phrases courtes (normalisées par core/speech.js) : pauses naturelles, pas de coupure sur les longues leçons ;
// - Lecture / pause / reprise / arrêt, vitesse 0,8× · 1× · 1,25×, choix de la voix française ;
// - Mini-lecteur flottant accessible (aria-live) pendant la lecture.
import { prepareSpeech } from '../core/speech.js';

export const RATES = /** @type {const} */ ([0.8, 1, 1.25]);
const PREF_KEY = 'app6e.voice.v1';
/** Vitesse de base adaptée aux enfants : 1× ici correspond à un débit légèrement posé. */
const BASE_RATE = 0.92;

/** @typedef {{ voiceURI: string | null, rate: number }} VoicePrefs */
/** @typedef {'idle' | 'playing' | 'paused'} PlayerStatus */

/** @returns {VoicePrefs} */
export function voicePrefs() {
  try {
    const p = JSON.parse(localStorage.getItem(PREF_KEY) || '{}');
    return { voiceURI: typeof p.voiceURI === 'string' ? p.voiceURI : null, rate: RATES.includes(p.rate) ? p.rate : 1 };
  } catch { return { voiceURI: null, rate: 1 }; }
}
/** @param {Partial<VoicePrefs>} p */
export function setVoicePrefs(p) {
  try { localStorage.setItem(PREF_KEY, JSON.stringify({ ...voicePrefs(), ...p })); } catch { /* stockage indisponible */ }
  notify();
}

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

/** Voix disponibles pour une langue (françaises par défaut), les voix « naturelles » / locales en tête. */
export function voicesFor(lang = 'fr') {
  if (!canSpeak()) return [];
  return speechSynthesis.getVoices()
    .filter((v) => v.lang?.toLowerCase().replace('_', '-').startsWith(lang))
    .sort((a, b) => Number(/natural|premium|enhanced|google/i.test(b.name)) - Number(/natural|premium|enhanced|google/i.test(a.name)) || Number(b.localService) - Number(a.localService));
}

// ─── État du lecteur ─────────────────────────────────────────────────────────
/** @type {{ status: PlayerStatus, queue: string[], index: number, label: string, lang: string, factor: number }} */
const player = { status: 'idle', queue: [], index: 0, label: '', lang: 'fr-FR', factor: 1 };
/** @type {Set<() => void>} */
const listeners = new Set();
function notify() { listeners.forEach((fn) => { try { fn(); } catch { /* */ } }); }
/** @param {() => void} fn */
export function onPlayerChange(fn) { listeners.add(fn); return () => listeners.delete(fn); }
export const playerState = () => ({ ...player });

let token = 0; // invalide les callbacks d'une lecture interrompue

function pickVoice(lang) {
  const prefs = voicePrefs();
  const list = voicesFor(lang.slice(0, 2));
  return (lang.startsWith('fr') && list.find((v) => v.voiceURI === prefs.voiceURI)) || list.find((v) => v.lang.replace('_', '-') === lang) || list[0] || null;
}

function speakChunk(myToken) {
  if (myToken !== token || player.status !== 'playing') return;
  const text = player.queue[player.index];
  if (text === undefined) { stopSpeech(); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = player.lang;
  u.rate = BASE_RATE * voicePrefs().rate * player.factor;
  const v = pickVoice(player.lang);
  if (v) u.voice = v;
  u.onend = () => { if (myToken !== token) return; player.index++; notify(); speakChunk(myToken); };
  u.onerror = (e) => { if (myToken !== token || e.error === 'interrupted' || e.error === 'canceled') return; player.index++; speakChunk(myToken); };
  speechSynthesis.speak(u);
}

/**
 * Lit une explication (texte enrichi avec $maths$, ou liste de blocs : énoncé, étapes…).
 * @param {string | string[]} input
 * @param {{ label?: string, lang?: string, raw?: boolean, slow?: boolean }} [opts] raw : texte déjà prêt ; slow : débit réduit (dictées)
 * @returns {boolean} false si la synthèse vocale est indisponible
 */
export function speakExplanation(input, opts = {}) {
  if (!canSpeak()) return false;
  stopSpeech();
  const queue = opts.raw ? (Array.isArray(input) ? input : [input]).filter(Boolean) : prepareSpeech(input);
  if (!queue.length) return false;
  Object.assign(player, { status: 'playing', queue, index: 0, label: opts.label || 'Explication', lang: opts.lang || 'fr-FR', factor: opts.slow ? 0.7 : 1 });
  token++;
  notify();
  ensureBar();
  speakChunk(token);
  return true;
}
export function pauseSpeech() {
  if (player.status !== 'playing') return;
  // Certains navigateurs reprennent mal après pause() : on arrête l'énoncé en cours et on reprendra à la même phrase.
  player.status = 'paused'; token++; speechSynthesis.cancel(); notify();
}
export function resumeSpeech() {
  if (player.status !== 'paused') return;
  player.status = 'playing'; token++; notify(); speakChunk(token);
}
export function stopSpeech() {
  token++;
  if (canSpeak()) speechSynthesis.cancel();
  Object.assign(player, { status: 'idle', queue: [], index: 0 });
  notify();
}
/** @param {number} rate */
export function setRate(rate) {
  const r = RATES.find((x) => x === rate) ?? 1;
  setVoicePrefs({ rate: r });
  if (player.status === 'playing') { token++; speechSynthesis.cancel(); speakChunk(token); } // applique la vitesse à la phrase en cours
}

// ─── Mini-lecteur flottant ──────────────────────────────────────────────────
/** @type {HTMLElement | null} */
let bar = null;
function ensureBar() {
  if (bar || typeof document === 'undefined') return;
  bar = document.createElement('div');
  bar.className = 'speech-bar';
  bar.setAttribute('role', 'region');
  bar.setAttribute('aria-label', 'Lecteur audio');
  document.body.append(bar);
  onPlayerChange(renderBar);
  renderBar();
}
function button(label, text, onClick, extra = '') {
  const b = document.createElement('button');
  b.type = 'button'; b.className = `sb-btn ${extra}`; b.textContent = text; b.setAttribute('aria-label', label); b.title = label;
  b.addEventListener('click', onClick);
  return b;
}
function renderBar() {
  if (!bar) return;
  bar.hidden = player.status === 'idle';
  if (bar.hidden) return;
  const prefs = voicePrefs();
  bar.replaceChildren();
  const info = document.createElement('div');
  info.className = 'sb-info';
  info.setAttribute('aria-live', 'polite');
  info.textContent = `${player.status === 'paused' ? '⏸️' : '🔊'} ${player.label} · ${Math.min(player.index + 1, player.queue.length)}/${player.queue.length}`;
  const rates = document.createElement('div');
  rates.className = 'sb-rates';
  rates.setAttribute('role', 'group');
  rates.setAttribute('aria-label', 'Vitesse de lecture');
  RATES.forEach((r) => {
    const b = button(`Vitesse ${String(r).replace('.', ',')}×`, `${String(r).replace('.', ',')}×`, () => setRate(r), prefs.rate === r ? 'on' : '');
    b.setAttribute('aria-pressed', String(prefs.rate === r));
    rates.append(b);
  });
  bar.append(info,
    player.status === 'playing' ? button('Pause', '⏸', pauseSpeech) : button('Reprendre', '▶', resumeSpeech),
    button('Arrêter la lecture', '⏹', stopSpeech),
    rates);
}

// Les voix se chargent de façon asynchrone sur certains navigateurs (Chrome, iOS).
if (canSpeak()) {
  speechSynthesis.addEventListener?.('voiceschanged', () => notify());
  // Arrête la lecture quand on quitte la page (changement d'onglet de l'appli).
  window.addEventListener('hashchange', () => { if (player.status !== 'idle') stopSpeech(); });
}
