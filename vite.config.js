import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  base: '/halvorsen-voss/',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        practice: resolve(__dirname, 'practice.html'),
        people: resolve(__dirname, 'people.html'),
        contact: resolve(__dirname, 'contact.html')
      }
    }
  }
})
