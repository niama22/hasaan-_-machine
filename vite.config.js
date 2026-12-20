import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import devApi from './dev-api.js'

export default defineConfig(({ mode }) => {
  // Mot de passe admin local : fichier .env.local (jamais envoyé sur GitHub)
  const env = loadEnv(mode, process.cwd(), '')
  if (env.ADMIN_PASSWORD) process.env.ADMIN_PASSWORD = env.ADMIN_PASSWORD
  return {
    plugins: [react(), devApi()],
    server: {
      host: true, // accessible depuis le téléphone sur le même Wi-Fi
      port: 5173,
      watch: { usePolling: true, interval: 300 }, // détection fiable des modifications sous Windows
    },
  }
})
