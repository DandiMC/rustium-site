import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// A purely static build: GitHub Pages serves it as is, with no server in
// front. Assets are relative, so the same dist/ works at a project path
// (username.github.io/Rustium/) and at a domain root.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  server: { host: '127.0.0.1', port: 5173, strictPort: false },
})
