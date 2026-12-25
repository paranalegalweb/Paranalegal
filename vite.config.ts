import { defineConfig } from 'vite'
import path from 'path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { entradasEstaticas, paginasEstaticas } from './vite-paginas'

export default defineConfig({
  plugins: [
    // The React and Tailwind plugins are both required for Make, even if
    // Tailwind is not being actively used – do not remove them
    react(),
    tailwindcss(),
    paginasEstaticas(),
  ],
  resolve: {
    alias: {
      // Alias @ to the src directory
      '@': path.resolve(__dirname, './src'),
    },
  },

  // File types to support raw imports. Never add .css, .tsx, or .ts files to this.
  assetsInclude: ['**/*.svg', '**/*.csv'],
  build: {
    rollupOptions: {
      // Sitio principal + landings de anuncios (cada una en su propia ruta)
      input: {
        main: path.resolve(__dirname, 'index.html'),
        viaje: path.resolve(__dirname, 'viaje-con-hijos/index.html'),
        uniones: path.resolve(__dirname, 'uniones-convivenciales/index.html'),
        // Especialidades, abogados y blog (HTML estático, ver vite-paginas.ts)
        ...entradasEstaticas,
      },
    },
  },
})
