import express from 'express';
import { safeQuery, isDatabaseAvailable } from '../db/pool.js';
import { cacheMiddleware, getCacheStats } from '../middleware/cache.js';
import { writeRateLimiter } from '../middleware/security.js';
import { enqueueClickEvent, getQueueStats } from '../services/analyticsQueue.js';
import { seedPlans, seedFaqs, seedScreenshots, seedGuides } from '../data/seedData.js';

const router = express.Router();

// Health check for load balancer (Nginx / Kubernetes / Docker)
router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'monkeyspend-api',
    database: isDatabaseAvailable() ? 'connected' : 'fallback-memory',
    cache: getCacheStats(),
    analyticsQueue: getQueueStats(),
    uptimeSeconds: Math.floor(process.uptime()),
  });
});

// Cached read endpoints (PostgreSQL with graceful in-memory fallback)
router.get('/plans', cacheMiddleware(300000), async (_req, res) => {
  const result = await safeQuery(
    'SELECT slug, name, price_label, billing_period, description, badge, is_featured, cta_label, features FROM plans ORDER BY sort_order ASC'
  );
  res.json({
    source: result ? 'postgres' : 'fallback',
    billingNote: 'All subscriptions are handled strictly inside the MonkeySpend mobile app via Google Play or the Apple App Store.',
    plans: result ? result.rows : seedPlans,
  });
});

router.get('/faqs', cacheMiddleware(300000), async (_req, res) => {
  const result = await safeQuery(
    'SELECT slug, question, answer, category FROM faqs WHERE is_published = TRUE ORDER BY sort_order ASC'
  );
  res.json({
    source: result ? 'postgres' : 'fallback',
    faqs: result ? result.rows : seedFaqs,
  });
});

router.get('/screenshots', cacheMiddleware(300000), async (_req, res) => {
  const result = await safeQuery(
    'SELECT slug, title, caption, screen_type, image_url FROM app_screenshots ORDER BY sort_order ASC'
  );
  res.json({
    source: result ? 'postgres' : 'fallback',
    screenshots: result ? result.rows : seedScreenshots,
  });
});

router.get('/guides', cacheMiddleware(300000), async (_req, res) => {
  const result = await safeQuery(
    'SELECT slug, title, excerpt, category, read_time, published_date, content FROM guides ORDER BY sort_order ASC'
  );
  res.json({
    source: result ? 'postgres' : 'fallback',
    guides: result ? result.rows : seedGuides,
  });
});

// Non-blocking app-store click tracking (queued in memory, flushed in batches)
router.post('/analytics/click', writeRateLimiter, (req, res) => {
  const { store, placement, pagePath } = req.body || {};
  const allowedStores = ['playstore', 'appstore', 'qr'];
  const normalizedStore = allowedStores.includes(store) ? store : 'playstore';

  enqueueClickEvent({
    store: normalizedStore,
    placement: placement || 'hero',
    page_path: pagePath || '/',
    referrer: req.get('referer') || null,
    user_agent: req.get('user-agent') || null,
  });

  // Return 202 immediately without waiting for DB write
  res.status(202).json({ accepted: true });
});

// Newsletter subscription
router.post('/newsletter', writeRateLimiter, async (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const sourcePage = String(req.body?.sourcePage || '/').slice(0, 120);

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  if (isDatabaseAvailable()) {
    await safeQuery(
      `INSERT INTO newsletter_subscribers (email, source_page)
       VALUES ($1, $2)
       ON CONFLICT (email) DO NOTHING`,
      [email, sourcePage]
    );
  }

  res.status(201).json({
    subscribed: true,
    message: 'You are on the list! We will share practical saving tips and app updates.',
  });
});

// Contact / feedback submission
router.post('/feedback', writeRateLimiter, async (req, res) => {
  const message = String(req.body?.message || '').trim();
  const name = req.body?.name ? String(req.body.name).trim().slice(0, 120) : null;
  const email = req.body?.email ? String(req.body.email).trim().slice(0, 255) : null;
  const topic = String(req.body?.topic || 'general').slice(0, 60);

  if (message.length < 5) {
    return res.status(400).json({ error: 'Message must be at least 5 characters.' });
  }

  if (isDatabaseAvailable()) {
    await safeQuery(
      `INSERT INTO feedback_submissions (name, email, topic, message)
       VALUES ($1, $2, $3, $4)`,
      [name, email, topic, message.slice(0, 2000)]
    );
  }

  res.status(201).json({
    received: true,
    message: 'Thanks for reaching out! Our team reads every message.',
  });
});

export default router;
