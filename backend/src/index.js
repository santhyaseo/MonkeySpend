import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { config } from './config.js';
import { initializeDatabase } from './db/init.js';
import { closePool } from './db/pool.js';
import { apiRateLimiter, errorHandler } from './middleware/security.js';
import { startAnalyticsWorker, stopAnalyticsWorker } from './services/analyticsQueue.js';
import apiRouter from './routes/api.js';

const app = express();
// Trust proxy when running behind Nginx / load balancer
app.set('trust proxy', 1);

app.use(helmet({ crossOriginResourcePolicy: false }));
app.use(compression({ threshold: 1024 }));
app.use(
  cors({
    origin: config.corsOrigin === '*' ? true : [config.corsOrigin, 'http://localhost:5173', 'http://localhost:4173'],
    credentials: true,
  })
);
app.use(express.json({ limit: '100kb' }));
app.use('/api', apiRateLimiter, apiRouter);

app.get('/', (_req, res) => {
  res.json({
    name: 'MonkeySpend API',
    version: '1.0.0',
    docs: '/api/health',
  });
});

app.use(errorHandler);

let server;

async function start() {
  await initializeDatabase();
  startAnalyticsWorker();

  const host = process.env.HOST || (config.nodeEnv === 'production' ? '0.0.0.0' : '127.0.0.1');
  server = app.listen(config.port, host, () => {
    console.log(`[monkeyspend-api] Running on http://${host}:${config.port} (${config.nodeEnv})`);
  });
}

async function shutdown(signal) {
  console.log(`[monkeyspend-api] Received ${signal}, shutting down gracefully...`);
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await stopAnalyticsWorker();
  await closePool();
  process.exit(0);
}

process.on('SIGTERM', () => void shutdown('SIGTERM'));
process.on('SIGINT', () => void shutdown('SIGINT'));

start();
