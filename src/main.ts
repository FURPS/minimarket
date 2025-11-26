import { buildServer } from './infra/http/server.js';

const app = buildServer();

const PORT = Number(process.env.PORT ?? 3000);
const HOST = process.env.HOST ?? '127.0.0.1';

app.listen({ port: PORT, host: HOST })
  .then(() => {
    app.log.info(`Server running on http://${HOST}:${PORT}`);
  })
  .catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
