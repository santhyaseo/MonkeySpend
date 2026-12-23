import { config } from '../config.js';

const cacheStore = new Map();
const MAX_CACHE_ENTRIES = 200;

export function getCache(key) {
  const entry = cacheStore.get(key);
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cacheStore.delete(key);
    return null;
  }
  return entry.value;
}

export function setCache(key, value, ttlMs = config.cacheTtlMs) {
  if (cacheStore.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = cacheStore.keys().next().value;
    if (oldestKey) cacheStore.delete(oldestKey);
  }
  cacheStore.set(key, {
    value,
    expiresAt: Date.now() + ttlMs,
  });
}

export function cacheMiddleware(ttlMs = config.cacheTtlMs) {
  return (req, res, next) => {
    if (req.method !== 'GET') return next();
    const key = req.originalUrl;
    const cached = getCache(key);
    if (cached !== null) {
      res.set('X-Cache', 'HIT');
      res.set('Cache-Control', `public, max-age=${Math.floor(ttlMs / 1000)}`);
      return res.json(cached);
    }

    const originalJson = res.json.bind(res);
    res.json = (body) => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        setCache(key, body, ttlMs);
        res.set('X-Cache', 'MISS');
        res.set('Cache-Control', `public, max-age=${Math.floor(ttlMs / 1000)}`);
      }
      return originalJson(body);
    };

    next();
  };
}

export function getCacheStats() {
  return {
    entries: cacheStore.size,
    maxEntries: MAX_CACHE_ENTRIES,
  };
}
