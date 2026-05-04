import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react()],
  server: {
    // Use IPv4 explicitly — on some Windows setups "localhost" fails while 127.0.0.1 works
    host: '127.0.0.1',
    port: 5173,
    strictPort: false,
    open: true,
    fs: {
      allow: [__dirname],
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    open: true,
  },
  resolve: {
    alias: {
      '@images': path.resolve(__dirname, 'Images'),
      '@videos': path.resolve(__dirname, 'videos'),
    },
  },
})
