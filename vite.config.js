import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Served from https://afonsord.github.io/Portfolio/ on GitHub Pages
  base: '/Portfolio/',
})
