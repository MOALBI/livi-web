import type { Plugin } from 'vite'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

/**
 * Chrome blocks `type="module"` scripts on file://. After a single-file IIFE build,
 * strip module attributes so the inlined bundle runs as a classic script.
 */
function stripModuleScriptTypeForFileProtocol(): Plugin {
  return {
    name: 'strip-module-script-type-file',
    enforce: 'post',
    generateBundle(_opts, bundle) {
      for (const chunk of Object.values(bundle)) {
        if (chunk.type !== 'asset' || typeof chunk.source !== 'string') continue
        if (!chunk.fileName.endsWith('.html')) continue
        chunk.source = chunk.source
          .replace(/<script\s+type="module"\s+crossorigin>/g, '<script>')
          .replace(/<script\s+type="module">/g, '<script>')
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), viteSingleFile(), stripModuleScriptTypeForFileProtocol()],
  // Single-file build inlines JS/CSS into dist/index.html so it can open via file:// in Chrome.
  base: './',
  build: {
    rollupOptions: {
      output: {
        format: 'iife',
        name: 'LiviWeb',
      },
    },
  },
})
