// Edge Function Supabase « m6-ai » : relais IA du site publié (GitHub Pages n'a pas de serveur).
// La clé ANTHROPIC_API_KEY est un SECRET de la fonction (tableau de bord Supabase) : jamais envoyée au navigateur.
// Accès réservé aux familles liées (code famille) + quota par famille (m6_ai_allow).
// Modules partagés importés depuis le dépôt, ÉPINGLÉS sur un commit (code immuable, identique à server.js testé).
// `npm run edge` met à jour le commit épinglé (après un push), puis redéployer la fonction.
import Anthropic from 'npm:@anthropic-ai/sdk@1.14.0';
import { validateRequest } from 'https://raw.githubusercontent.com/mecanique017/mecanique017/a71fb37598e9276e12ed1ee77213d192e5690a2a/apprentissage-6e/public/js/core/ai-prompts.js';
import { makeGenerator, friendlyError } from 'https://raw.githubusercontent.com/mecanique017/mecanique017/a71fb37598e9276e12ed1ee77213d192e5690a2a/apprentissage-6e/lib/ai-core.js';

const ALLOWED_ORIGINS = ['https://garage-mecanique17.fr', 'https://www.garage-mecanique17.fr', 'http://127.0.0.1:3000', 'http://localhost:3000'];
const MODEL = Deno.env.get('AI_MODEL') || 'claude-opus-5-5';
const KEY = Deno.env.get('ANTHROPIC_API_KEY') || '';
const SUPABASE_URL = Deno.env.get('SUPABASE_URL') || '';
const SERVICE_KEY = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const client = KEY ? new Anthropic({ apiKey: KEY, timeout: 140_000, maxRetries: 1 }) : null;
const generate = client ? makeGenerator({ client, Anthropic, model: MODEL, effort: 'low' }) : null;

function cors(origin: string | null) {
  const allow = origin && ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allow,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'content-type, apikey, authorization, x-client-info',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}
const json = (status: number, data: unknown, origin: string | null) =>
  new Response(JSON.stringify(data), { status, headers: { ...cors(origin), 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' } });

/** Vérifie que la famille existe et que son quota n'est pas dépassé (clé de service, côté serveur). */
async function allowFamily(code: string): Promise<boolean> {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/rpc/m6_ai_allow`, {
    method: 'POST',
    headers: { apikey: SERVICE_KEY, Authorization: `Bearer ${SERVICE_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ p_code: code }),
  });
  return r.ok && (await r.json()) === true;
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin');
  if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method === 'GET') return json(200, { ok: true, ai: Boolean(generate), model: generate ? MODEL : null }, origin);
  if (req.method !== 'POST') return json(405, { error: 'Méthode non autorisée' }, origin);
  if (origin && !ALLOWED_ORIGINS.includes(origin)) return json(403, { error: 'Origine non autorisée' }, origin);
  if (!/^application\/json\b/i.test(req.headers.get('content-type') || '')) return json(415, { error: 'JSON attendu' }, origin);

  const text = await req.text();
  if (text.length > 32 * 1024) return json(413, { error: 'Requête trop volumineuse' }, origin);
  let raw: unknown;
  try {
    raw = JSON.parse(text, (k, v) => (k === '__proto__' || k === 'constructor' || k === 'prototype' ? undefined : v));
  } catch { return json(400, { error: 'JSON invalide' }, origin); }

  const check = validateRequest(raw);
  if (!check.ok) return json(400, { error: check.error }, origin);
  const code = String((raw as Record<string, unknown>).familyCode || '').replace(/[^A-Za-z0-9]/g, '').toUpperCase();
  if (code.length < 16) return json(401, { error: 'Relie d’abord l’appli à l’espace parents pour utiliser l’IA.' }, origin);
  if (!generate) return json(503, { error: 'L’IA n’est pas encore configurée sur le serveur.' }, origin);
  if (!(await allowFamily(code))) return json(429, { error: 'Quota IA atteint pour aujourd’hui (ou famille inconnue). Les exercices hors ligne restent illimités !' }, origin);

  try {
    return json(200, await generate(check.body), origin);
  } catch (e) {
    const [status, message] = friendlyError(e, Anthropic);
    console.error('[m6-ai]', status, (e as Error)?.constructor?.name);
    return json(status, { error: message }, origin);
  }
});
