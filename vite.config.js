import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { createContactMiddleware } from './server/contactMiddleware';
import { createPortfolioMiddleware } from './server/portfolioMiddleware';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  const apiPlugin = {
    name: 'portfolio-api-middlewares',
    configureServer(server) {
      server.middlewares.use(createContactMiddleware(env));
      server.middlewares.use(createPortfolioMiddleware(env));
    },
    configurePreviewServer(server) {
      server.middlewares.use(createContactMiddleware(env));
      server.middlewares.use(createPortfolioMiddleware(env));
    },
  };

  return {
    plugins: [react(), apiPlugin],
  };
});
