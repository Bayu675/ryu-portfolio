import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Wajib persis kayak gini, pake garis miring di awal dan akhir
  base: '/ryu-portfolio/', 
})
