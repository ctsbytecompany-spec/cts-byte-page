import { defineConfig } from 'vite'
import preact from '@preact/preset-vite'
import fs from 'fs'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    preact(),
    {
      name: 'copy-404-for-spa-routing',
      apply: 'build',
      enforce: 'post',
      closeBundle() {
        const distDir = path.join(process.cwd(), 'dist')
        const indexPath = path.join(distDir, 'index.html')
        const notFoundPath = path.join(distDir, '404.html')

        if (fs.existsSync(indexPath)) {
          fs.copyFileSync(indexPath, notFoundPath)
          console.log('✓ Created 404.html for GitHub Pages SPA routing')
        }
      },
    },
  ],
  base: '/',
})
