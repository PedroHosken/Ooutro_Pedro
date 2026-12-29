import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import videos from './api/videos.js'

// Na Vercel, /api/videos roda sozinho. Aqui, o mesmo codigo atende o dev e o preview.
const apiLocal = {
  name: 'api-local',
  configureServer: (s) => void s.middlewares.use('/api/videos', videos),
  configurePreviewServer: (s) => void s.middlewares.use('/api/videos', videos),
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), apiLocal],
})
