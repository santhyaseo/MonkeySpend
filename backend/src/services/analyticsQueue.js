import { config } from '../config.js';
import { pool, isDatabaseAvailable } from '../db/pool.js';

// Non-blocking in-memory batch queue so traffic spikes never overload PostgreSQL.
const MAX_QUEUE_SIZE = 2000;
let queue = [];
let flushTimer = null;
let flushing = false;
let totalQueued = 0;
let totalFlushed = 0;

export function enqueueClickEvent(event) {
  if (queue.length >= MAX_QUEUE_SIZE) {
    // Drop oldest event to keep memory strictly bounded under DDoS or spike
    queue.shift();
  }
  queue.push({
    store: String(event.store || 'playstore').slice(0, 30),
    placement: String(event.placement || 'unknown').slice(0, 60),
    page_path: String(event.page_path || '/').slice(0, 200),
    referrer: event.referrer ? String(event.referrer).slice(0, 300) : null,
    user_agent: event.user_agent ? String(event.user_agent).slice(0, 300) : null,
  });
  totalQueued += 1;

  if (queue.length >= config.analyticsBatchSize) {
    void flushClickQueue();
  }
}

export async function flushClickQueue() {
  if (flushing || queue.length === 0) return;
  if (!isDatabaseAvailable()) {
    // Discard or hold minimally when DB is offline in local preview mode
    if (queue.length > 100) queue = queue.slice(-100);
    return;
  }

  flushing = true;
  const batch = queue.splice(0, config.analyticsBatchSize);

  try {
    const values = [];
    const placeholders = batch.map((item, idx) => {
      const base = idx * 5;
      values.push(item.store, item.placement, item.page_path, item.referrer, item.user_agent);
      return `($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4}, $${base + 5})`;
    });

    await pool.query(
      `INSERT INTO app_click_events (store, placement, page_path, referrer, user_agent)
       VALUES ${placeholders.join(', ')}`,
      values
    );
    totalFlushed += batch.length;
  } catch (err) {
    console.warn('[analytics-queue] Batch insert failed, dropping safely to protect DB:', err.message);
  } finally {
    flushing = false;
  }
}

export function startAnalyticsWorker() {
  if (flushTimer) return;
  flushTimer = setInterval(() => {
    void flushClickQueue();
  }, config.analyticsFlushIntervalMs);
  flushTimer.unref();
}

export async function stopAnalyticsWorker() {
  if (flushTimer) {
    clearInterval(flushTimer);
    flushTimer = null;
  }
  await flushClickQueue();
}

export function getQueueStats() {
  return {
    pending: queue.length,
    totalQueued,
    totalFlushed,
  };
}
