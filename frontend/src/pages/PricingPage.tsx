import { useEffect, useState } from 'react';
import { FALLBACK_FAQS, FALLBACK_PLANS, FaqItem, Plan } from '../data/siteData';
import { getFaqs, getPlans } from '../lib/api';
import { usePageSeo } from '../lib/seo';
import { PricingSection } from '../components/PricingSection';
import { FaqSection } from '../components/FaqSection';
import { BottomCta } from '../components/BottomCta';

export function PricingPage() {
  const [plans, setPlans] = useState<Plan[]>(FALLBACK_PLANS);
  const [faqs, setFaqs] = useState<FaqItem[]>(FALLBACK_FAQS);

  usePageSeo(
    'Pricing — Free Plan & Pro In-App Plans | MonkeySpend',
    'MonkeySpend is free to start with unlimited manual tracking. Upgrade to Pro Monthly or Pro Yearly safely inside Google Play or the App Store.'
  );

  useEffect(() => {
    void getPlans().then(setPlans);
    void getFaqs().then(setFaqs);
  }, []);

  return (
    <>
      <PricingSection plans={plans} />
      <FaqSection faqs={faqs} />
      <BottomCta />
    </>
  );
}
