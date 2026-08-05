import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  base: process.env.NODE_ENV === 'production' ? '/visazoDraft/' : '/',
  vite: {
    plugins: [tailwindcss()],
  },
});
