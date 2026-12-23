-- MonkeySpend PostgreSQL Schema
-- Designed for fast reads, minimal write locks, and safe horizontal scaling.

CREATE TABLE IF NOT EXISTS plans (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(64) UNIQUE NOT NULL,
  name VARCHAR(80) NOT NULL,
  price_label VARCHAR(40) NOT NULL,
  billing_period VARCHAR(40) NOT NULL,
  description TEXT NOT NULL,
  badge VARCHAR(40),
  is_featured BOOLEAN DEFAULT FALSE,
  cta_label VARCHAR(60) NOT NULL,
  features JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS faqs (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(80) UNIQUE NOT NULL,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category VARCHAR(40) NOT NULL DEFAULT 'general',
  sort_order INT NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE INDEX IF NOT EXISTS idx_faqs_published_order ON faqs (is_published, sort_order);

CREATE TABLE IF NOT EXISTS app_screenshots (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(80) UNIQUE NOT NULL,
  title VARCHAR(120) NOT NULL,
  caption TEXT NOT NULL,
  screen_type VARCHAR(40) NOT NULL,
  image_url TEXT,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS guides (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(120) UNIQUE NOT NULL,
  title VARCHAR(200) NOT NULL,
  excerpt TEXT NOT NULL,
  category VARCHAR(60) NOT NULL,
  read_time VARCHAR(20) NOT NULL,
  published_date VARCHAR(30) NOT NULL,
  content JSONB NOT NULL DEFAULT '[]'::jsonb,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_guides_category ON guides (category);

CREATE TABLE IF NOT EXISTS app_click_events (
  id BIGSERIAL PRIMARY KEY,
  store VARCHAR(30) NOT NULL,        -- 'playstore' | 'appstore' | 'qr'
  placement VARCHAR(60) NOT NULL,    -- 'hero' | 'pricing' | 'bottom_cta' | 'navbar' | 'download_page'
  page_path VARCHAR(200) NOT NULL,
  referrer VARCHAR(300),
  user_agent VARCHAR(300),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_click_events_created ON app_click_events (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_click_events_store ON app_click_events (store, placement);

CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  source_page VARCHAR(120) DEFAULT '/',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS feedback_submissions (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120),
  email VARCHAR(255),
  topic VARCHAR(60) NOT NULL DEFAULT 'general',
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
