// Sauvegardes CHIFFRÉES de la progression (cloud personnel de la famille).
// - Chiffrement sur l'appareil : AES-GCM 256 bits, clé dérivée d'une phrase secrète (PBKDF2-SHA-256, 210 000 itérations).
// - Le serveur (Supabase) ne reçoit qu'un bloc illisible ; sans la phrase secrète, personne ne peut le relire.
// - Automatique : une sauvegarde par jour quand l'appli est liée à l'espace parents (7 dernières conservées).
// - Manuel : fichier « .m6bak » à enregistrer dans iCloud Drive / Google Drive (cloud personnel).
import { exportData, importData } from './state.js';
import { rpc } from './family-api.js';
import { todayKey } from './utils.js';

const KEY = 'app6e.backup.v1';
const ITERATIONS = 210000;
const enc = new TextEncoder();
const dec = new TextDecoder();
const b64 = (bytes) => { let s = ''; for (const b of new Uint8Array(bytes)) s += String.fromCharCode(b); return btoa(s); };
const unb64 = (str) => Uint8Array.from(atob(str), (c) => c.charCodeAt(0));
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch { /* stockage indisponible */ } };
const subtle = () => { if (!globalThis.crypto?.subtle) throw new Error('Chiffrement indisponible sur cet appareil.'); return globalThis.crypto.subtle; };

/** Dérive les 256 bits de clé à partir de la phrase secrète et du sel. */
export async function deriveKeyBytes(passphrase, salt, iterations = ITERATIONS) {
  const base = await subtle().importKey('raw', enc.encode(passphrase.normalize('NFC')), 'PBKDF2', false, ['deriveBits']);
  return new Uint8Array(await subtle().deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations }, base, 256));
}
const aesKey = (bytes, usage) => subtle().importKey('raw', bytes, 'AES-GCM', false, [usage]);

/** Chiffre un texte avec une clé déjà dérivée. Format : {"v":1, ...} (texte JSON). */
export async function encryptWithKey(text, keyBytes, salt, iterations = ITERATIONS) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await subtle().encrypt({ name: 'AES-GCM', iv }, await aesKey(keyBytes, 'encrypt'), enc.encode(text));
  return JSON.stringify({ v: 1, app: 'mission6e', alg: 'AES-GCM-256', kdf: 'PBKDF2-SHA256', iter: iterations, salt: b64(salt), iv: b64(iv), at: new Date().toISOString(), ct: b64(ct) });
}
export async function encryptText(text, passphrase) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return encryptWithKey(text, await deriveKeyBytes(passphrase, salt), salt);
}
/** Déchiffre ; une phrase secrète fausse ou un fichier modifié provoquent une erreur claire. */
export async function decryptText(blob, passphrase) {
  let o;
  try { o = typeof blob === 'string' ? JSON.parse(blob) : blob; } catch { throw new Error('Fichier de sauvegarde illisible.'); }
  if (!o || o.v !== 1 || !o.salt || !o.iv || !o.ct) throw new Error('Ce n’est pas une sauvegarde chiffrée CAP Études.');
  const key = await deriveKeyBytes(passphrase, unb64(o.salt), Number(o.iter) || ITERATIONS);
  try {
    return dec.decode(await subtle().decrypt({ name: 'AES-GCM', iv: unb64(o.iv) }, await aesKey(key, 'decrypt'), unb64(o.ct)));
  } catch { throw new Error('Phrase secrète incorrecte (ou sauvegarde abîmée).'); }
}

// --- Configuration sur cet appareil ------------------------------------------------------
export const backupConfig = () => { const c = read(); return { enabled: !!c.key, lastAt: c.lastAt || null, lastError: c.lastError || '' }; };
/** Active les sauvegardes : la clé dérivée (jamais la phrase) est gardée sur l'appareil pour les sauvegardes automatiques. */
export async function setupBackup(passphrase) {
  if (typeof passphrase !== 'string' || passphrase.length < 8) throw new Error('Choisissez une phrase secrète d’au moins 8 caractères.');
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await deriveKeyBytes(passphrase, salt);
  write({ key: b64(key), salt: b64(salt), lastAt: null });
}
export function disableBackup() { write({}); }

async function encryptedSnapshot() {
  const c = read();
  if (!c.key) throw new Error('Sauvegardes non activées.');
  return encryptWithKey(exportData({ pool: false, pretty: false }), unb64(c.key), unb64(c.salt));
}
const familyCode = () => { try { return JSON.parse(localStorage.getItem('app6e.family.v1'))?.code || ''; } catch { return ''; } };

/** Envoie une sauvegarde chiffrée maintenant (nécessite la liaison parents). */
export async function backupNow() {
  const code = familyCode();
  if (!code) throw new Error('Reliez d’abord l’appli à l’espace parents.');
  const blob = await encryptedSnapshot();
  await rpc('m6_backup_put', { p_code: code, p_blob: blob });
  const c = read();
  write({ ...c, lastAt: new Date().toISOString(), lastError: '' });
  return true;
}
/** Sauvegarde automatique : au plus une fois par jour, silencieuse en cas d'échec (réessai plus tard). */
export async function autoBackup() {
  const c = read();
  if (!c.key || !familyCode() || (c.lastAt && c.lastAt.slice(0, 10) === todayKey())) return false;
  try { return await backupNow(); } catch (e) { write({ ...read(), lastError: e.message }); return false; }
}
export async function listBackups() {
  const code = familyCode();
  return code ? rpc('m6_backup_list', { p_code: code }) : [];
}
/** Restaure une sauvegarde du cloud (phrase secrète requise) : validation complète avant remplacement. */
export async function restoreBackup(id, passphrase) {
  const blob = await rpc('m6_backup_get', { p_code: familyCode(), p_id: id });
  if (!blob) throw new Error('Sauvegarde introuvable.');
  importData(await decryptText(blob, passphrase));
}
/** Fichier chiffré à enregistrer dans son propre cloud (iCloud Drive, Google Drive…). */
export async function encryptedFile() {
  return new Blob([await encryptedSnapshot()], { type: 'application/octet-stream' });
}
export async function importEncryptedFile(text, passphrase) {
  importData(await decryptText(text, passphrase));
}
