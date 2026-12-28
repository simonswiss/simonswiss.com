import { defineConfig } from 'astro/config'
import mdx from '@astrojs/mdx'
import sitemap from '@astrojs/sitemap'
import react from '@astrojs/react'
import vercel from '@astrojs/vercel'

import robotsTxt from 'astro-robots-txt'
import keystaticAstro from '@keystatic/astro'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://simonswiss.com/',
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/privacy') }), robotsTxt(), react(), keystaticAstro()],
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      theme: 'dracula',
    },
  },
  adapter: vercel(),
})
