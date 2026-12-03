import React, {useState} from 'react';
import {ShieldCheck, SlidersHorizontal} from 'lucide-react';
import {LegalAndTrustBundle, PageRoute} from '../i18n/types';

export interface ConsentChoice {
  version: 1;
  necessary: true;
  advertising: boolean;
  tcfPurpose1: boolean;
  timestamp: string;
}

const CONSENT_STORAGE_KEY = 'pokercue_consent_v1';

export function loadSavedConsent(): ConsentChoice | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentChoice>;
    if (parsed && parsed.version === 1 && typeof parsed.advertising === 'boolean') {
      return {
        version: 1,
        necessary: true,
        advertising: parsed.advertising,
        tcfPurpose1: parsed.advertising,
        timestamp: typeof parsed.timestamp === 'string' ? parsed.timestamp : new Date().toISOString(),
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return null;
}

export function persistConsentChoice(advertising: boolean): ConsentChoice {
  const choice: ConsentChoice = {
    version: 1,
    necessary: true,
    advertising,
    tcfPurpose1: advertising,
    timestamp: new Date().toISOString(),
  };

  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(choice));
    } catch {
      // Ignore quota errors
    }

    const win = window as unknown as {
      adsbygoogle?: unknown[] & {requestNonPersonalizedAds?: number};
      dataLayer?: unknown[];
    };
    const adsQueue = (win.adsbygoogle ?? []) as unknown[] & {
      requestNonPersonalizedAds?: number;
    };
    adsQueue.requestNonPersonalizedAds = advertising ? 0 : 1;
    win.adsbygoogle = adsQueue;
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({
      event: 'pokercue_consent_update',
      ad_storage: advertising ? 'granted' : 'denied',
      ad_user_data: advertising ? 'granted' : 'denied',
      ad_personalization: advertising ? 'granted' : 'denied',
    });
  }

  return choice;
}

interface ConsentBannerProps {
  legal: LegalAndTrustBundle;
  visible: boolean;
  initialAdvertising: boolean;
  onSave: (advertising: boolean) => void;
  onNavigatePage: (page: PageRoute) => void;
}

export const ConsentBanner: React.FC<ConsentBannerProps> = ({
  legal,
  visible,
  initialAdvertising,
  onSave,
  onNavigatePage,
}) => {
  const [showDetails, setShowDetails] = useState(false);
  const [advertisingEnabled, setAdvertisingEnabled] = useState(initialAdvertising);

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cmp-banner-title"
      className="no-print fixed bottom-0 inset-x-0 z-50 bg-white border-t border-slate-300 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#047857] shrink-0" aria-hidden="true" />
              <h2 id="cmp-banner-title" className="text-sm font-bold text-slate-900">
                {legal.cmpTitle}
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              {legal.cmpBody}{' '}
              <button
                type="button"
                onClick={() => onNavigatePage('privacy')}
                className="font-semibold text-[#1E40AF] hover:underline cursor-pointer"
              >
                {legal.cmpPrivacyLinkText}
              </button>
              <span className="mx-1.5 text-slate-400">·</span>
              <button
                type="button"
                onClick={() => onNavigatePage('cookies')}
                className="font-semibold text-[#1E40AF] hover:underline cursor-pointer"
              >
                {legal.cmpCookiesLinkText}
              </button>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setShowDetails((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
              {legal.cmpConfigure}
            </button>
            <button
              type="button"
              onClick={() => onSave(false)}
              className="px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {legal.cmpRejectNonEssential}
            </button>
            <button
              type="button"
              onClick={() => onSave(true)}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {legal.cmpAcceptAll}
            </button>
          </div>
        </div>

        {showDetails && (
          <div className="pt-3 border-t border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">{legal.cmpNecessaryLabel}</span>
                <span className="text-[11px] font-semibold text-[#047857]">Active</span>
              </div>
              <p className="mt-1 text-xs text-slate-600">{legal.cmpNecessaryDesc}</p>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start justify-between gap-3">
              <div>
                <label
                  htmlFor="cmp-advertising-toggle"
                  className="text-xs font-bold text-slate-900 cursor-pointer"
                >
                  {legal.cmpAdvertisingLabel}
                </label>
                <p className="mt-1 text-xs text-slate-600">{legal.cmpAdvertisingDesc}</p>
              </div>
              <input
                id="cmp-advertising-toggle"
                type="checkbox"
                checked={advertisingEnabled}
                onChange={(e) => setAdvertisingEnabled(e.target.checked)}
                className="mt-1 w-4 h-4 accent-[#047857] cursor-pointer shrink-0"
              />
            </div>

            <div className="md:col-span-2 flex justify-end">
              <button
                type="button"
                onClick={() => onSave(advertisingEnabled)}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#1E40AF] hover:bg-[#1E3A8A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {legal.cmpSavePreferences}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
