// @ts-check
import { defineConfig } from 'astro/config';
import { locales, defaultLocale } from './src/i18n/index.ts';

export default defineConfig({
  site: 'https://marsaida.github.io',
  base: '/OrkoLanding',
  trailingSlash: 'always',
  output: 'static',
  devToolbar: { enabled: false },
  i18n: {
    locales,
    defaultLocale,
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: false,
    },
  },
});
