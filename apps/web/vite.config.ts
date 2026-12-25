import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  envDir: '../..',
  server: {
    port: 5173,
    strictPort: true,
    // Como en el sitio publicado (public/_headers): sin eval. Vite necesita además sus scripts en línea.
    headers: { 'Content-Security-Policy': "script-src 'self' 'unsafe-inline'" },
  },
});
