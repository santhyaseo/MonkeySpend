import { useEffect, useState } from 'react';
import {
  FALLBACK_FAQS,
  FALLBACK_PLANS,
  FALLBACK_SCREENSHOTS,
  FaqItem,
  Plan,
  ScreenshotItem,
} from '../data/siteData';
import { getFaqs, getPlans, getScreenshots } from '../lib/api';
import { usePageSeo } from '../lib/seo';
import { HeroSection } from '../components/HeroSection';
import { TuesdayBento } from '../components/TuesdayBento';
import { ScreenshotSlider } from '../components/ScreenshotSlider';
import { MiniCalculator } from '../components/MiniCalculator';
import { PricingSection } from '../components/PricingSection';
import { CompareTable } from '../components/CompareTable';
import { FaqSection } from '../components/FaqSection';
import { BottomCta } from '../components/BottomCta';

export function HomePage() {
  const [plans, setPlans] = useState<Plan[]>(FALLBACK_PLANS);
  const [faqs, setFaqs] = useState<FaqItem[]>(FALLBACK_FAQS);
  const [screenshots, setScreenshots] = useState<ScreenshotItem[]>(FALLBACK_SCREENSHOTS);

  usePageSeo(
    'MonkeySpend — Know Where Your Money Went | Expense Tracker & Budget App',
    'Track daily expenses in seconds, set calm monthly budgets, and see where your money goes with MonkeySpend. Works offline, 120+ currencies, private by default.'
  );

  useEffect(() => {
    void getPlans().then(setPlans);
    void getFaqs().then(setFaqs);
    void getScreenshots().then(setScreenshots);
  }, []);

  return (
    <>
      <HeroSection />
      <TuesdayBento />
      <ScreenshotSlider screenshots={screenshots} />
      <MiniCalculator />
      <PricingSection plans={plans} />
      <CompareTable />
      <FaqSection faqs={faqs} />
      <BottomCta />
    </>
  );
}
