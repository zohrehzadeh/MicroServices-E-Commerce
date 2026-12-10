import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import mkcert from 'vite-plugin-mkcert'

export default defineConfig(({ command }) => {
  const apiTarget = process.env.API_HTTP
  if (command === 'serve' && !apiTarget) {
    throw new Error('API_HTTP is missing. Start the application through AppHost.')
  }

  return {
    plugins: [react(), mkcert()],
    server: {
      host: 'localhost',
      port: Number(process.env.PORT ?? 5173),
      strictPort: true,
      proxy: apiTarget ? {
        '/api': {
          target: apiTarget,
          changeOrigin: true,
          // The API uses the ASP.NET dev certificate (self-signed) over HTTPS.
          secure: false,
        },
      } : undefined,
    },
  }
})
