import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// VITE_BASE задаёт подпуть для GitHub Pages (/slava-nikiforov/); локально и на своём домене — '/'
export default defineConfig({
  base: process.env.VITE_BASE ?? '/',
  plugins: [vue()],
  // host: true — dev-сервер доступен по локальной сети (с телефона в той же Wi-Fi)
  server: { host: true, port: 5173 },
  preview: { host: true },
})
