import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Set base to the repo name for correct asset paths when deployed to GitHub Pages
const repoName = '/HNG-Stage2_Vue/'

export default defineConfig({
  base: repoName,
  plugins: [vue()]
})
