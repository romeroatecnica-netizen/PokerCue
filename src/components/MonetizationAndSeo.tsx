import React from 'react';
import {ExternalLink} from 'lucide-react';
import {GearItem, LegalAndTrustBundle, TranslationBundle} from '../i18n/types';
import {enforceAmazonEsAffiliateUrl} from '../utils/affiliate';

const GearIllustration: React.FC<{category: GearItem['category']}> = ({category}) => {
  if (category === 'book') {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8 text-[#1E40AF]" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <path d="M8 7h18a3 3 0 0 1 3 3v23H11a3 3 0 0 1-3-3V7z" />
        <path d="M11 27h18" />
        <path d="M14 13h10M14 18h7" />
      </svg>
    );
  }
  if (category === 'mat') {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8 text-[#047857]" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="4" y="10" width="32" height="20" rx="10" />
        <rect x="9" y="14" width="22" height="12" rx="6" strokeDasharray="3 2" />
      </svg>
    );
  }
  if (category === 'cards') {
    return (
      <svg viewBox="0 0 40 40" className="w-8 h-8 text-slate-800" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
        <rect x="8" y="8" width="16" height="22" rx="2.5" />
        <rect x="16" y="10" width="16" height="22" rx="2.5" fill="#FFFFFF" />
        <path d="M24 18c-1.5 2-3.5 3.5-3.5 5.2a2 2 0 0 0 2 2c.6 0 1.1-.2 1.5-.6.4.4.9.6 1.5.6a2 2 0 0 0 2-2c0-1.7-2-3.2-3.5-5.2z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 40 40" className="w-8 h-8 text-[#D97706]" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden="true">
      <circle cx="20" cy="22" r="12" />
      <path d="M16 6h8M20 6v4M20 22l5-4M20 15v7" />
    </svg>
  );
};

export const PracticeGearSection: React.FC<{t: TranslationBundle}> = ({t}) => {
  return (
    <section
      id="study-gear"
      aria-labelledby="gear-heading"
      className="no-print bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-7"
    >
      <div className="mb-5">
        <h2 id="gear-heading" className="text-lg font-bold text-slate-900">
          {t.gearHeading}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{t.gearSubheading}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {t.gearItems.map((item) => {
          const affiliateHref = enforceAmazonEsAffiliateUrl(item.href);
          return (
            <a
              key={item.title}
              href={affiliateHref}
              target="_blank"
              rel="sponsored nofollow noopener"
              className="group flex flex-col justify-between p-4 bg-slate-50 hover:bg-slate-100/80 border border-slate-200 rounded-xl transition-colors"
            >
              <div>
                <div className="mb-3">
                  <GearIllustration category={item.category} />
                </div>
                <div className="text-xs font-medium text-slate-500">{item.subtitle}</div>
                <h3 className="mt-0.5 text-sm font-bold text-slate-900 group-hover:text-[#1E40AF]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
              <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                {item.cta}
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </div>
            </a>
          );
        })}
      </div>

      <p className="mt-4 pt-3 border-t border-slate-200 text-xs leading-relaxed text-slate-500">
        {t.affiliateDisclosure}
      </p>
    </section>
  );
};

export const EditorialGuideSection: React.FC<{
  t: TranslationBundle;
  legal: LegalAndTrustBundle;
}> = ({t, legal}) => {
  const bookHref = enforceAmazonEsAffiliateUrl('The Mathematics of Poker Bill Chen');

  return (
    <section
      id="guide"
      aria-labelledby="guide-heading"
      className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-7 space-y-8"
    >
      {/* Editorial Overview & Step-by-Step Guide (directly visible in initial DOM) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-6 border-b border-slate-200">
        <div className="lg:col-span-7 space-y-3">
          <h2 id="guide-heading" className="text-xl sm:text-2xl font-bold text-slate-900">
            {legal.editorialOverviewHeading}
          </h2>
          <p className="text-sm leading-relaxed text-slate-700">{legal.editorialOverviewP1}</p>
          <p className="text-sm leading-relaxed text-slate-700">{legal.editorialOverviewP2}</p>

          <div className="pt-2 space-y-2">
            <h3 className="text-base font-bold text-slate-900">{t.howToTitle}</h3>
            <ol className="list-decimal ps-5 space-y-1.5 text-sm text-slate-700">
              {t.howToSteps.map((step) => (
                <li key={step.name}>
                  <span className="font-semibold text-slate-900">{step.name}:</span> {step.text}
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="lg:col-span-5 p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
          <h3 className="text-base font-bold text-slate-900">{legal.workedExampleHeading}</h3>
          <p className="text-sm leading-relaxed text-slate-700">{legal.workedExampleBody}</p>
          <ul className="list-disc ps-5 space-y-2 text-xs sm:text-sm leading-relaxed text-slate-700">
            {legal.workedExampleBullets.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* 4-Pillar Mathematical Reference */}
      <div>
        <div className="max-w-3xl mb-5">
          <h2 className="text-lg sm:text-xl font-bold text-slate-900">{t.guideHeading}</h2>
          <p className="mt-1 text-sm text-slate-600">{t.guideSubheading}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
          {t.guideSections.map((sec) => (
            <article key={sec.title} className="pt-4 border-t border-slate-200">
              <h3 className="text-base font-bold text-slate-900">{sec.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{sec.body}</p>
              <p className="mt-2.5 text-xs font-mono-tabular font-semibold text-[#047857]">
                {sec.highlight}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="no-print pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-medium text-slate-700">{t.contextualStudyBookLabel}</span>
          <a
            href={bookHref}
            target="_blank"
            rel="sponsored nofollow noopener"
            className="inline-flex items-center gap-1 font-semibold text-[#1E40AF] hover:underline"
          >
            {t.contextualStudyBookTitle}
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
        <span className="text-slate-500">{t.affiliateDisclosure}</span>
      </div>
    </section>
  );
};

export const FaqSection: React.FC<{t: TranslationBundle}> = ({t}) => {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-white border border-[#E2E8F0] rounded-xl p-5 sm:p-7"
    >
      <h2 id="faq-heading" className="text-xl font-bold text-slate-900 mb-5">
        {t.faqHeading}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {t.faqItems.map((item) => (
          <article key={item.question} className="pt-4 border-t border-slate-200 space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-slate-900">{item.question}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{item.answer}</p>
          </article>
        ))}
      </div>

      <p className="mt-6 pt-4 border-t border-slate-200 text-xs leading-relaxed text-slate-500">
        {t.disclaimerText}
      </p>
    </section>
  );
};
