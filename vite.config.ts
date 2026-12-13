import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import netlify from '@netlify/vite-plugin-tanstack-start'

import viteReact, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const isNetlify = process.env.NETLIFY === 'true'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  ssr: {
    noExternal: ['gsap', '@gsap/react'],
  },
  plugins: [
    devtools(),
    ...(isNetlify ? [] : [nitro()]),
    tailwindcss(),
    tanstackStart(),
    ...(isNetlify ? [netlify()] : []),
    viteReact(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
})

export default config
