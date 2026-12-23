import dotenv from 'dotenv';

dotenv.config();

export const config = {
  port: Number(process.env.PORT || 8788),
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  databaseUrl: process.env.DATABASE_URL || 'postgres://monkeyspend:monkeyspend@localhost:5432/monkeyspend',
  pgPoolMax: Number(process.env.PG_POOL_MAX || 20),
  pgIdleTimeoutMs: Number(process.env.PG_IDLE_TIMEOUT_MS || 30000),
  pgConnTimeoutMs: Number(process.env.PG_CONN_TIMEOUT_MS || 3000),
  cacheTtlMs: Number(process.env.CACHE_TTL_MS || 300000),
  analyticsFlushIntervalMs: Number(process.env.ANALYTICS_FLUSH_INTERVAL_MS || 5000),
  analyticsBatchSize: Number(process.env.ANALYTICS_BATCH_SIZE || 100),
  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS || 60000),
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX || 120),
};
