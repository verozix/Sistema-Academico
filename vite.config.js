import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // O site é publicado em https://verozix.github.io/Sistema-Academico/,
  // então os arquivos precisam ser referenciados a partir dessa subpasta.
  base: '/Sistema-Academico/',
})
