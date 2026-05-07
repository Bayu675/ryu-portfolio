import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // <--- Tambah ini

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base: '/', // <--- Posisinya sejajar sama plugins, bukan di dalem array plugins
})