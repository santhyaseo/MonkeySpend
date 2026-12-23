import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { pool, checkDatabaseConnection } from './pool.js';
import { seedPlans, seedFaqs, seedScreenshots, seedGuides } from '../data/seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function initializeDatabase() {
  const connected = await checkDatabaseConnection();
  if (!connected) {
    return false;
  }

  const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');
  await pool.query(schemaSql);

  for (const plan of seedPlans) {
    await pool.query(
      `INSERT INTO plans (slug, name, price_label, billing_period, description, badge, is_featured, cta_label, features, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9::jsonb, $10)
       ON CONFLICT (slug) DO NOTHING`,
      [
        plan.slug,
        plan.name,
        plan.price_label,
        plan.billing_period,
        plan.description,
        plan.badge,
        plan.is_featured,
        plan.cta_label,
        JSON.stringify(plan.features),
        plan.sort_order,
      ]
    );
  }

  for (const faq of seedFaqs) {
    await pool.query(
      `INSERT INTO faqs (slug, question, answer, category, sort_order)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (slug) DO NOTHING`,
      [faq.slug, faq.question, faq.answer, faq.category, faq.sort_order]
    );
  }

  for (const shot of seedScreenshots) {
    await pool.query(
      `INSERT INTO app_screenshots (slug, title, caption, screen_type, image_url, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6)
       ON CONFLICT (slug) DO NOTHING`,
      [shot.slug, shot.title, shot.caption, shot.screen_type, shot.image_url, shot.sort_order]
    );
  }

  for (const guide of seedGuides) {
    await pool.query(
      `INSERT INTO guides (slug, title, excerpt, category, read_time, published_date, content, sort_order)
       VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8)
       ON CONFLICT (slug) DO NOTHING`,
      [
        guide.slug,
        guide.title,
        guide.excerpt,
        guide.category,
        guide.read_time,
        guide.published_date,
        JSON.stringify(guide.content),
        guide.sort_order,
      ]
    );
  }

  console.log('[postgres] Schema initialized and seed data verified.');
  return true;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  initializeDatabase()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[postgres] Initialization error:', err);
      process.exit(1);
    });
}
