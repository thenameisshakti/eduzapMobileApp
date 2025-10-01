import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  server: {
    proxy: {
<<<<<<< HEAD
      "/api": {
        target: "http://localhost:8000",
        changeOrigin: true,
        secure: false,
      },
=======
      "/api": "http://localhost:8000",
>>>>>>> 5b43ff8e1f3546aa054cdbb8884a6136d0f944be
      "/socket.io": {
        target: "http://localhost:8000",
        ws: true,
      }
      
    }

  },
  plugins: [react(),
    tailwindcss(),
  ],
})
