// Serveur de l'application « CAP Études » (Node.js ≥ 18, sans framework).
// - sert les fichiers du dossier public/ (appli enfant + appli parents)
// - expose /api/health et /api/generate : relais vers l'API Claude
// SÉCURITÉ : la clé API reste côté serveur (fichier .env). Elle n'est jamais envoyée au navigateur,
// chaque requête est validée strictement (validateRequest) avant tout appel à l'IA.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Anthropic from '@anthropic-ai/sdk';
import { validateRequest } from './public/js/core/ai-prompts.js';
import { makeGenerator, friendlyError } from './lib/ai-core.js';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC = path.join(ROOT, 'public');

// --- Configuration (.env facultatif, sans dépendance) -------------------------
loadEnvFile(path.join(ROOT, '.env'));
const PORT = Number(process.env.PORT) || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const MODEL = process.env.AI_MODEL || 'claude-opus-5-5';
const EFFORT = process.env.AI_EFFORT || 'low'; // low = rapide ; medium/high = plus réfléchi
const RATE_LIMIT = Number(process.env.AI_RATE_LIMIT_PER_HOUR) || 60;
const BODY_LIMIT = 32 * 1024;
const hasKey = Boolean(process.env.ANTHROPIC_API_KEY || process.env.ANTHROPIC_AUTH_TOKEN);
const client = hasKey ? new Anthropic({ timeout: 170_000, maxRetries: 2 }) : null;
const generate = client ? makeGenerator({ client, Anthropic, model: MODEL, effort: EFFORT }) : null;

function loadEnvFile(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    const value = m[2].replace(/^["']|["']$/g, '');
    if (!(m[1] in process.env)) process.env[m[1]] = value;
  }
}

// --- Quota par adresse IP (fenêtre glissante d'une heure, mémoire bornée) -------
const hits = new Map();
function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 3600000);
  if (list.length >= RATE_LIMIT) return true;
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.delete(hits.keys().next().value); // évite toute croissance illimitée
  return false;
}

function readJson(req, limit = BODY_LIMIT) {
  return new Promise((resolve, reject) => {
    if (!/^application\/json\b/i.test(req.headers['content-type'] || '')) {
      reject(Object.assign(new Error('Content-Type application/json attendu'), { status: 415 }));
      return;
    }
    let size = 0;
    const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) { reject(Object.assign(new Error('Requête trop volumineuse'), { status: 413 })); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => {
      try {
        // Le « reviver » écarte les clés dangereuses (pollution de prototype).
        resolve(JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}', (k, v) => (k === '__proto__' || k === 'constructor' || k === 'prototype' ? undefined : v)));
      } catch { reject(Object.assign(new Error('JSON invalide'), { status: 400 })); }
    });
    req.on('error', reject);
  });
}

// --- En-têtes de sécurité -------------------------------------------------------
const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'no-referrer',
  'X-Frame-Options': 'DENY',
  'Permissions-Policy': 'camera=(), geolocation=(), microphone=()',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' https://fonts.googleapis.com 'unsafe-inline'",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: blob:",
    "connect-src 'self' https://hzuuuqumapzkfqdddbyw.supabase.co",
    "frame-ancestors 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; '),
};

// --- Fichiers statiques ---------------------------------------------------------
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
};

function serveStatic(req, res) {
  let urlPath;
  try { urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch { res.writeHead(400, SECURITY_HEADERS); return res.end(); }
  if (urlPath.includes('\0')) { res.writeHead(400, SECURITY_HEADERS); return res.end(); }
  const file = path.normalize(path.join(PUBLIC, urlPath.endsWith('/') ? urlPath + 'index.html' : urlPath));
  // Empêche toute sortie du dossier public/ (../).
  if ((!file.startsWith(PUBLIC + path.sep) && file !== PUBLIC) ) { res.writeHead(403, SECURITY_HEADERS); return res.end(); }
  fs.stat(file, (err, st) => {
    if (err || !st.isFile()) { res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Introuvable'); }
    res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    if (req.method === 'HEAD') return res.end();
    fs.createReadStream(file).pipe(res);
  });
}

const send = (res, status, data) => {
  res.writeHead(status, { ...SECURITY_HEADERS, 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
};

const server = http.createServer(async (req, res) => {
  let pathname;
  try { ({ pathname } = new URL(req.url, 'http://x')); } catch { return send(res, 400, { error: 'URL invalide' }); }
  if (pathname === '/api/health') return send(res, 200, { ok: true, ai: hasKey, model: hasKey ? MODEL : null });
  if (pathname === '/api/generate') {
    if (req.method !== 'POST') return send(res, 405, { error: 'Méthode non autorisée' });
    // Requêtes venant uniquement de la page servie par ce serveur (pas d'appel depuis un autre site).
    const origin = req.headers.origin;
    if (origin && origin !== `http://${req.headers.host}` && origin !== `https://${req.headers.host}`) return send(res, 403, { error: 'Origine non autorisée' });
    if (!generate) return send(res, 503, { error: 'Génération IA non configurée : ajoute ta clé ANTHROPIC_API_KEY dans le fichier .env puis relance le serveur.' });
    if (rateLimited(req.socket.remoteAddress)) return send(res, 429, { error: 'Quota horaire atteint. Les exercices hors ligne restent illimités !' });
    try {
      const check = validateRequest(await readJson(req));
      if (!check.ok) return send(res, 400, { error: check.error });
      const t0 = Date.now();
      const result = await generate(check.body);
      // Journal minimal : ni le texte de l'élève, ni la clé.
      console.log(`[IA] ${check.body.mode} → ${(result.exercises || result.module?.exercises || []).length} exercices en ${((Date.now() - t0) / 1000).toFixed(1)} s`);
      return send(res, 200, result);
    } catch (e) {
      const [status, message] = friendlyError(e, Anthropic);
      console.error('[IA] erreur :', status, e.constructor?.name || 'Error');
      return send(res, status, { error: message });
    }
  }
  if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, { error: 'Méthode non autorisée' });
  serveStatic(req, res);
});
server.requestTimeout = 200_000;
server.headersTimeout = 20_000;

server.listen(PORT, HOST, () => {
  console.log(`\n📚 CAP Études est prête sur http://${HOST === '0.0.0.0' ? 'localhost' : HOST}:${PORT}`);
  console.log(hasKey ? `✨ Génération IA activée (modèle ${MODEL})` : 'ℹ️  Mode hors ligne : ajoute ANTHROPIC_API_KEY dans .env pour activer la génération IA.');
});
