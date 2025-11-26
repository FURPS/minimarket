import Fastify from 'fastify';

export function buildServer() {
  const app = Fastify({
    logger: {
      level: 'info',
    },
  });

  // Healthcheck básico
  app.get('/health', async () => ({ status: 'ok' }));

  return app;
}
