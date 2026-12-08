// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://gemperleandreas.github.io/redesign-rutschmann-2-0',
  output: 'static',
  compressHTML: true,
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'de-CH',
        locales: {
          'de-CH': 'de-CH'
        }
      },
      changefreq: 'monthly',
      priority: 0.7,
      lastmod: new Date(),
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/rechtliches/')
    })
  ],
  build: {
    inlineStylesheets: 'auto'
  },
  vite: {
    build: {
      cssMinify: 'lightningcss'
    }
  }
});
