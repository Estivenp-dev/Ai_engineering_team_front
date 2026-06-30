import path from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Production note: this proxy only applies to `vite dev`.
// For production builds deploy with Nginx:
//
//   location /api/ {
//     proxy_pass http://backend:8000/;
//     proxy_set_header Host $host;
//     proxy_set_header X-Real-IP $remote_addr;
//     # Required for SSE streaming:
//     proxy_buffering off;
//     proxy_cache off;
//     proxy_read_timeout 3600s;
//   }
//
// Set VITE_API_URL in the build environment if serving frontend and backend
// from different origins without Nginx (adds CORS preflight to every request).

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
