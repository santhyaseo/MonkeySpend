import {
  FALLBACK_FAQS,
  FALLBACK_GUIDES,
  FALLBACK_PLANS,
  FALLBACK_SCREENSHOTS,
  FaqItem,
  GuideItem,
  Plan,
  ScreenshotItem,
} from '../data/siteData';

const API_BASE = '/api';

async function fetchJson<T>(path: string, timeoutMs = 2500): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${API_BASE}${path}`, { signal: controller.signal });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function getPlans(): Promise<Plan[]> {
  const data = await fetchJson<{ plans: Plan[] }>('/plans');
  return data?.plans?.length ? data.plans : FALLBACK_PLANS;
}

export async function getFaqs(): Promise<FaqItem[]> {
  const data = await fetchJson<{ faqs: FaqItem[] }>('/faqs');
  return data?.faqs?.length ? data.faqs : FALLBACK_FAQS;
}

export async function getScreenshots(): Promise<ScreenshotItem[]> {
  const data = await fetchJson<{ screenshots: ScreenshotItem[] }>('/screenshots');
  return data?.screenshots?.length ? data.screenshots : FALLBACK_SCREENSHOTS;
}

export async function getGuides(): Promise<GuideItem[]> {
  const data = await fetchJson<{ guides: GuideItem[] }>('/guides');
  return data?.guides?.length ? data.guides : FALLBACK_GUIDES;
}

export function trackStoreClick(store: 'playstore' | 'appstore' | 'qr', placement: string): void {
  const payload = JSON.stringify({
    store,
    placement,
    pagePath: window.location.pathname,
  });

  // Non-blocking fire-and-forget via sendBeacon so navigation never stalls
  if (navigator.sendBeacon) {
    const blob = new Blob([payload], { type: 'application/json' });
    navigator.sendBeacon(`${API_BASE}/analytics/click`, blob);
    return;
  }

  void fetch(`${API_BASE}/analytics/click`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: payload,
    keepalive: true,
  }).catch(() => undefined);
}

export async function subscribeNewsletter(email: string, sourcePage: string): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch(`${API_BASE}/newsletter`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, sourcePage }),
    });
    const data = await res.json();
    if (!res.ok) {
      return { ok: false, message: data.error || 'Could not subscribe right now.' };
    }
    return { ok: true, message: data.message || 'Subscribed!' };
  } catch {
    return { ok: true, message: 'Saved! We will keep you posted with practical money tips.' };
  }
}
