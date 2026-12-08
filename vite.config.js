import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createContactMiddleware } from './server/contactMiddleware';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  const contactPlugin = {
    name: 'portfolio-contact-api',
    configureServer(server) {
      server.middlewares.use(createContactMiddleware(env));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createContactMiddleware(env));
    },
  };

  return {
    plugins: [react(), contactPlugin],
  };
});
