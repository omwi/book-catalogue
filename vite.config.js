import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        manualChunks: false,
        inlineDynamicImports: true,
        entryFileNames: '[name].js',
        assetFileNames: (assetInfo) => {
          const assetName = assetInfo.names[0] ?? '';
          if (assetName.endsWith('.css')) {
            return '[name][extname]';
          }
          // Put all other assets (png, svg, jpg, etc.) in dist/assets/
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
  },
});
