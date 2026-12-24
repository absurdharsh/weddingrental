import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    base: env.VERCEL ? '/' : '/weddingrental/',
    plugins: [react()],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor-react': ['react', 'react-dom', 'react-router-dom'],
            'vendor-motion': ['gsap', '@gsap/react', 'lenis'],
            'vendor-three': ['three'],
          },
        },
      },
    },
    server: {
      port: 5173,
      host: true,
    },
  };
});
