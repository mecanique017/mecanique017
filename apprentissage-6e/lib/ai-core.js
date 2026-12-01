// Appel de l'API Claude côté SERVEUR uniquement (server.js sous Node, Edge Function « m6-ai » sous Deno).
// Ce module n'est jamais chargé par le navigateur : la clé API ne quitte pas le serveur.
import { SCHEMAS, SYSTEM, buildPrompt, parseJson, postProcess, FALLBACK_MODELS } from '../public/js/core/ai-prompts.js';

/**
 * Fabrique la fonction de génération à partir d'un client du SDK officiel.
 * @param {{ client: any, Anthropic: any, model: string, effort?: string }} cfg
 */
export function makeGenerator({ client, Anthropic, model, effort = 'low' }) {
  async function ask(mode, prompt, useSchema) {
    const params = {
      model,
      max_tokens: 16000,
      system: SYSTEM,
      messages: [{ role: 'user', content: prompt + (useSchema ? '' : '\nRéponds uniquement avec un objet JSON valide, sans texte autour.') }],
      // Claude Opus 5.5 : effort par défaut « medium » → on le fixe explicitement.
      output_config: { effort: mode === 'module' ? 'medium' : effort, ...(useSchema ? { format: { type: 'json_schema', schema: SCHEMAS[mode] } } : {}) },
    };
    // Reprise automatique sur un autre modèle si la requête est refusée par les filtres de sécurité.
    const msg = FALLBACK_MODELS.includes(model)
      ? await client.beta.messages.create({ ...params, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' })
      : await client.messages.create(params);
    if (msg.stop_reason === 'refusal') throw Object.assign(new Error('La demande a été refusée par l’IA. Reformule-la autrement.'), { status: 422 });
    if (msg.stop_reason === 'max_tokens') throw Object.assign(new Error('La réponse de l’IA était trop longue. Demande moins d’exercices.'), { status: 502 });
    return parseJson(msg.content.filter((b) => b.type === 'text').map((b) => b.text).join(''));
  }

  /** body : requête déjà validée par validateRequest(). */
  return async function generate(body) {
    const prompt = buildPrompt(body);
    let data;
    try {
      data = await ask(body.mode, prompt, true);
    } catch (e) {
      // Schéma structuré refusé (400) : on retente en JSON libre, validé ensuite.
      if (e instanceof Anthropic.BadRequestError) data = await ask(body.mode, prompt, false);
      else throw e;
    }
    return postProcess(body.mode, data);
  };
}

/** Message d'erreur compréhensible par un enfant / un parent (jamais de détail technique ni de clé). */
export function friendlyError(e, Anthropic) {
  if (e instanceof Anthropic.AuthenticationError) return [401, 'La clé API du serveur est invalide : à corriger par l’administrateur.'];
  if (e instanceof Anthropic.PermissionDeniedError) return [403, 'La clé API du serveur n’a pas accès au modèle demandé.'];
  if (e instanceof Anthropic.RateLimitError) return [429, 'L’IA est très sollicitée. Réessaie dans une minute.'];
  if (e instanceof Anthropic.APIConnectionError) return [503, 'Impossible de joindre l’IA pour le moment.'];
  if (e instanceof Anthropic.APIError) return [502, `Erreur de l’IA (${e.status ?? '?'}). Réessaie plus tard.`];
  return [e.status && e.status < 600 ? e.status : 500, e.status ? e.message : 'Erreur inattendue'];
}
