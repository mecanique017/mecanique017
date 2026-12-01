// Épingle l'Edge Function « m6-ai » sur le commit courant (code partagé immuable, identique à server.js).
// Usage : git push, puis `npm run edge`, puis redéployer : supabase functions deploy m6-ai --no-verify-jwt
import fs from 'node:fs';
import { execSync } from 'node:child_process';
const sha = execSync('git rev-parse HEAD').toString().trim();
const file = new URL('../supabase/functions/m6-ai/index.ts', import.meta.url);
const src = fs.readFileSync(file, 'utf8').replace(/mecanique017\/mecanique017\/[0-9a-f]{40}\//g, `mecanique017/mecanique017/${sha}/`);
fs.writeFileSync(file, src);
console.log('Edge Function épinglée sur', sha);
