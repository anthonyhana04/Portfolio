// @ts-check
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://anthonyhana.com',
  // Keep normal HTML spacing around inline links ("at <a>McMaster</a>").
  // Astro 7's default ('jsx') would trim those spaces.
  compressHTML: true,
  markdown: {
    // Code blocks in blog posts: light and dark colours, swapped by the theme toggle.
    shikiConfig: {
      themes: { light: 'github-light', dark: 'solarized-dark' },
      defaultColor: 'light',
    },
  },
})
