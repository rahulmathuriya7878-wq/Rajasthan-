import { useEffect, useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import type { PolicyPageId } from '../types/policy';

const AD_PREF_KEY = 'rajasthan_vacancy_ad_consent_v1';

interface CookieConsentBarProps {
  onOpenPolicy: (pageId: PolicyPageId) => void;
}

export function CookieConsentBar({ onOpenPolicy }: CookieConsentBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(AD_PREF_KEY);
      if (!saved) {
        const timer = window.setTimeout(() => setVisible(true), 1200);
        return () => window.clearTimeout(timer);
      }
    } catch {
      // Ignore storage access errors in private browsing
    }
    return undefined;
  }, []);

  const choose = (value: 'personalized' | 'non-personalized') => {
    try {
      localStorage.setItem(AD_PREF_KEY, value);
    } catch {
      // Ignore storage error
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <aside
      aria-label="Cookie and Advertising Preferences"
      className="fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#D6D0C4] shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
    >
      <div className="w-full max-w-[1280px] mx-auto px-3 sm:px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#44403C] leading-snug min-w-0">
          <ShieldCheck className="w-4 h-4 text-[#1565C0] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="m-0">
            We and third-party vendors (including Google AdSense) use cookies to improve your experience and serve relevant ads. You can manage preferences anytime in our{' '}
            <button
              type="button"
              onClick={() => {
                setVisible(false);
                onOpenPolicy('privacy-policy');
              }}
              className="text-[#1565C0] font-semibold underline cursor-pointer"
            >
              Privacy Policy
            </button>
            .
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => choose('non-personalized')}
            className="px-3 py-1.5 text-xs font-semibold text-[#1C1917] bg-[#FAF8F5] hover:bg-[#EFECE6] border border-[#D6D0C4] rounded-md whitespace-nowrap cursor-pointer transition-colors"
          >
            Non-Personalized Only
          </button>
          <button
            type="button"
            onClick={() => choose('personalized')}
            className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#1565C0] hover:bg-[#0D47A1] rounded-md whitespace-nowrap cursor-pointer transition-colors"
          >
            Accept Cookies
          </button>
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Dismiss cookie notice"
            className="p-1 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
