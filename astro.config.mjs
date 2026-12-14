import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://hexcess.github.io',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt'],
  },
});
