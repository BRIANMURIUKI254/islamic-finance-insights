import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import tsconfigPaths from 'vite-tsconfig-paths'
import netlifyVitePlugin from '@netlify/vite-plugin-tanstack-start'

export default defineConfig({
    plugins: [
        tanstackStart(),
        tsconfigPaths(),
        react(),
        tailwindcss(),
        netlifyVitePlugin()
    ],
    server: {
        port: Number(process.env.PORT) || 3000,
        host: '0.0.0.0'
    }
})