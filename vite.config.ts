import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { handleNodeEnquiryRequest } from './server/sendEnquiryHandler.mjs'

function enquiryDevMiddleware(apiKey?: string): Plugin {
  return {
    name: 'enquiry-dev-middleware',
    configureServer(server) {
      server.middlewares.use('/send-enquiry', async (req, res, next) => {
        if (req.method !== 'POST') {
          next()
          return
        }
        await handleNodeEnquiryRequest(req, res, apiKey)
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), enquiryDevMiddleware(env.RESEND_API_KEY || process.env.RESEND_API_KEY)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
