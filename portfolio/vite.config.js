import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { endpoints } from './src/lib/content.js'

const body = (data) => JSON.stringify(data, null, 2) + '\n'

// Publishes the site's content as static JSON under /v1, in dev and in the build.
const contentApi = () => ({
  name: 'content-api',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const data = endpoints[req.url.split('?')[0]]
      if (!data) return next()
      res.setHeader('Content-Type', 'application/json')
      res.end(body(data))
    })
  },
  generateBundle() {
    for (const [path, data] of Object.entries(endpoints)) {
      this.emitFile({ type: 'asset', fileName: path.slice(1), source: body(data) })
    }
  },
})

// Design tokens live in src/index.css via Tailwind v4's @theme block.
export default defineConfig({
  plugins: [react(), tailwindcss(), contentApi()],
  server: {
    host: true,
    port: 5173,
  },
})
