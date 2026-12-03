import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import syncPlaylistsHandler from './api/sync-playlists.js'
import adminLoginHandler from './api/admin-login.js'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  if (env.ADMIN_USERNAME) process.env.ADMIN_USERNAME = env.ADMIN_USERNAME
  if (env.ADMIN_PASSWORD) process.env.ADMIN_PASSWORD = env.ADMIN_PASSWORD
  if (env.YOUTUBE_API_KEY) process.env.YOUTUBE_API_KEY = env.YOUTUBE_API_KEY

  return {
    plugins: [
      react(),
      {
        name: 'api-dev-middleware',
        configureServer(server) {
          server.middlewares.use('/api/sync-playlists', (req, res, next) => {
            syncPlaylistsHandler(req, res).catch(next)
          })
          server.middlewares.use('/api/admin-login', (req, res, next) => {
            adminLoginHandler(req, res).catch(next)
          })
        },
      },
    ],
  }
})
