import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    rolldownOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        'create-account': fileURLToPath(new URL('./create-account.html', import.meta.url)),
        login: fileURLToPath(new URL('./login.html', import.meta.url)),
        'post-house': fileURLToPath(new URL('./post-house.html', import.meta.url)),
        artisans: fileURLToPath(new URL('./artisans.html', import.meta.url)),
        'lister-dashboard': fileURLToPath(new URL('./lister-dashboard.html', import.meta.url)),
      },
    },
  },
})
