import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // accessible depuis le téléphone sur le même Wi-Fi
    port: 5173,
    watch: { usePolling: true, interval: 300 }, // détection fiable des modifications sous Windows
  },
})
