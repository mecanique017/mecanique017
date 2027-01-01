import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// La production tient dans un seul dist/index.html (images incluses) :
// il s'ouvre d'un double-clic, sans serveur ni connexion.
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
  test: { include: ['tests/**/*.test.ts'] },
})
