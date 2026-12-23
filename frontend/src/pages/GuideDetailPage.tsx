import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { FALLBACK_GUIDES, GuideItem } from '../data/siteData';
import { getGuides } from '../lib/api';
import { usePageSeo } from '../lib/seo';
import { BottomCta } from '../components/BottomCta';

export function GuideDetailPage() {
  const { slug } = useParams();
  const [guides, setGuides] = useState<GuideItem[]>(FALLBACK_GUIDES);

  useEffect(() => {
    void getGuides().then(setGuides);
  }, []);

  const guide = guides.find((g) => g.slug === slug) || guides[0];

  usePageSeo(`${guide.title} | MonkeySpend Guides`, guide.excerpt);

  return (
    <>
      <article className="py-14 sm:py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/guides" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:underline mb-8">
            <ArrowLeft className="w-4 h-4" />
            All guides
          </Link>

          <div className="flex items-center gap-3 text-xs font-semibold text-ink-muted mb-4">
            <span className="px-2.5 py-1 rounded-full bg-brand-50 text-brand-700">{guide.category}</span>
            <span>{guide.read_time}</span>
            <span>·</span>
            <span>{guide.published_date}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink leading-tight">{guide.title}</h1>
          <p className="mt-4 text-lg text-ink-secondary leading-relaxed">{guide.excerpt}</p>

          <div className="mt-10 space-y-5 text-base text-ink/90 leading-relaxed">
            {guide.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </div>
      </article>

      <BottomCta />
    </>
  );
}
