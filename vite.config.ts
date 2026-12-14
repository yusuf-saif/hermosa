import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Hermosa — Clinical Clerking Workspace',
        short_name: 'Hermosa',
        description: 'Offline-first clinical clerking workspace for medical students and clinicians.',
        theme_color: '#0F172A',
        background_color: '#FAF9F6',
        display: 'standalone',
        start_url: '/',
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
    }),
  ],
});
