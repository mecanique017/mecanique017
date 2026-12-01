// Copie les modules partagés (mêmes règles que server.js) dans l'Edge Function Supabase « m6-ai ».
// Lancer : npm run edge   (puis déployer : supabase functions deploy m6-ai --no-verify-jwt)
import fs from 'node:fs';
const core = new URL('../public/js/core/', import.meta.url);
const dst = new URL('../supabase/functions/m6-ai/', import.meta.url);
for (const f of ['ai-prompts.js', 'exercise.js', 'utils.js']) {
  fs.copyFileSync(new URL(f, core), new URL(f, dst));
  console.log('copié :', f);
}
// ai-core.js vit hors de public/ (jamais servi au navigateur) : on réécrit son import pour la fonction.
const aiCore = fs.readFileSync(new URL('../lib/ai-core.js', import.meta.url), 'utf8').replace("'../public/js/core/ai-prompts.js'", "'./ai-prompts.js'");
fs.writeFileSync(new URL('ai-core.js', dst), aiCore);
console.log('copié : ai-core.js');
