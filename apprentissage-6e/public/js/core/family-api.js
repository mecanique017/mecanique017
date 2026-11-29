// Accès à la base « famille » (Supabase), partagé entre l'appli enfant et l'appli parents.
// La clé « publishable » est publique par nature : la table est fermée (RLS sans règle) et seules les
// fonctions m6_push / m6_pull / m6_message / m6_unlink sont appelables, avec le code famille secret.
export const SUPABASE_URL = 'https://hzuuuqumapzkfqdddbyw.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_DyyaiJ3vzZ3LNDPx2QtbPA_8mX6m7Jz';
export const PARENT_APP_URL = 'https://garage-mecanique17.fr/apprentissage-6e/public/parents/';

/** Code affiché par groupes de 4 : ABCD-EFGH-… */
export const cleanCode = (c) => String(c || '').replace(/[^A-Z0-9]/gi, '').toUpperCase();
export const prettyCode = (c) => cleanCode(c).match(/.{1,4}/g)?.join('-') || '';
export const linkUrl = (code) => `${PARENT_APP_URL}#lier=${prettyCode(code)}`;
export const isValidCode = (c) => cleanCode(c).length >= 16;

/** Appel d'une fonction m6_* de la base. */
export async function rpc(fn, args, fetchImpl = globalThis.fetch) {
  const res = await fetchImpl(`${SUPABASE_URL}/rest/v1/rpc/${fn}`, {
    method: 'POST',
    headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  });
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new Error(data?.message || `Erreur ${res.status}`);
  return data;
}
