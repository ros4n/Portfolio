import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Design tokens live in src/index.css via Tailwind v4's @theme block.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
  },
  build: {
    // three.js is ~240 kB gzip and unavoidable for the WebGL backdrop; it is
    // isolated in its own chunk and loaded lazily after the page is interactive.
    chunkSizeWarningLimit: 1000,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber'],
          motion: ['gsap', '@gsap/react', 'lenis'],
        },
      },
    },
  },
})
