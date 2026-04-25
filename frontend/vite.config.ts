import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
    plugins: [tanstackStart(), react(), tailwindcss()],
    server: {
        port: Number(process.env.PORT) || 3000,
        host: '0.0.0.0'
    }
})