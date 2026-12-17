import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ isPreview }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  ssr: { noExternal: ['gsap', 'react-helmet-async'] },
  plugins: [
    react(),
    tailwindcss(),
  ],
}))
