import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { handleApiRequest } from './server/index.js'

const apiMiddleware = () => ({
  name: 'inhale-api',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      if (req.url?.startsWith('/api/')) {
        handleApiRequest(req, res)
        return
      }
      next()
    })
  },
})

// `npm run build`        → production build with code-splitting (pages load on demand)
// `npm run build:single` → one self-contained index.html (for previews)
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), apiMiddleware(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    chunkSizeWarningLimit: 1200,
    assetsInlineLimit: mode === 'single' ? 100000000 : 4096,
  },
}))
