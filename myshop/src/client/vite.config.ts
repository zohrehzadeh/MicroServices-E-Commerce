import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ command }) => {
  const apiTarget = process.env.API_HTTP
  if (command === 'serve' && !apiTarget) {
    throw new Error('API_HTTP is missing. Start the application through AppHost.')
  }

  return {
    plugins: [react()],
    server: {
      host: '127.0.0.1',
      port: Number(process.env.PORT ?? 5173),
      strictPort: true,
      proxy: apiTarget ? {
        '/api': {
          target: apiTarget,
          changeOrigin: true,
        },
      } : undefined,
    },
  }
})