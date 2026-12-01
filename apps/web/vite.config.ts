import { fileURLToPath } from 'node:url';

import { tanstackStart } from '@tanstack/react-start/plugin/vite';
import react from '@vitejs/plugin-react';
import { nitro } from 'nitro/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  server: { port: 3000 },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  plugins: [
    // Роутер и роуты живут в FSD-слое app: src/app/router.tsx, src/app/routes/*.
    tanstackStart({ srcDirectory: 'src/app' }),
    // Nitro собирает Node-сервер (.output/server/index.mjs). Пресет хостинга — задача «CD».
    nitro(),
    // Должен идти после tanstackStart().
    react(),
  ],
});
