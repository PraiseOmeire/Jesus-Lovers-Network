// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  // Change this to the real domain once it is bought and connected in Vercel.
  site: 'https://jesus-lovers-network.vercel.app',
  fonts: [
    {
      provider: fontProviders.google(),
      name: 'Fraunces',
      cssVariable: '--font-display',
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      fallbacks: ['Georgia', 'serif'],
    },
    {
      provider: fontProviders.google(),
      name: 'Manrope',
      cssVariable: '--font-body',
      weights: ['400 700'],
      styles: ['normal'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
