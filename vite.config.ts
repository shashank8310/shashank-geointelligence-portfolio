import { createRequire } from 'node:module'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

const cesiumPlugin = createRequire(import.meta.url)(
  'vite-plugin-cesium',
) as { default: (options?: { rebuildCesium?: boolean }) => Plugin }

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    cesiumPlugin.default({ rebuildCesium: true }),
  ],
})
