import { defineConfig } from 'vite';

// Le site est publié sur GitHub Pages à l'adresse https://andreicirdei.github.io/iulian/
// Le "base" doit donc correspondre au nom du dépôt pour que les assets se chargent correctement.
export default defineConfig({
  base: '/iulian/',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
