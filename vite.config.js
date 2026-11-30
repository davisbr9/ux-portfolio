import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Relative base so the build works on GitHub Pages under any repo name.
export default defineConfig({
  plugins: [vue()],
  base: './',
})
