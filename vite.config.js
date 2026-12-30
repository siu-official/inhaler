import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

<<<<<<< HEAD
// `npm run build`        → production build with code-splitting (pages load on demand)
=======
// `npm run build`        → production build with code-splitting (3D loads lazily)
>>>>>>> 96e8b31a3527d9564e553b4b5114b649fdf01a3c
// `npm run build:single` → one self-contained index.html (for previews)
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  build: {
    outDir: mode === 'single' ? 'dist-single' : 'dist',
    chunkSizeWarningLimit: 1200,
    assetsInlineLimit: mode === 'single' ? 100000000 : 4096,
  },
}))
