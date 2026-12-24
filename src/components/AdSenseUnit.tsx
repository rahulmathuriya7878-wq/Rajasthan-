import { useEffect, useRef, useState } from 'react';

const AD_PREF_KEY = 'rajasthan_vacancy_ad_consent_v1';
const SCRIPT_ID = 'google-adsense-script';

declare global {
  interface Window {
    adsbygoogle?: unknown[] & { requestNonPersonalizedAds?: number; loaded?: boolean };
  }
}

interface AdSenseUnitProps {
  slotId?: string;
  className?: string;
}

const DEFAULT_ADSENSE_CLIENT = 'ca-pub-3176571184961509';

function getConfiguredClientId(): string {
  const raw = (import.meta.env.VITE_ADSENSE_CLIENT_ID as string | undefined)?.trim() || '';
  if (/^ca-pub-\d{10,20}$/.test(raw) && !/^ca-pub-0+$/.test(raw)) {
    return raw;
  }
  return DEFAULT_ADSENSE_CLIENT;
}

function isAllowedAdHost(): boolean {
  if (typeof window === 'undefined') return false;
  const host = (window.location.hostname || '').toLowerCase();
  if (!host) return false;
  return !(
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host.endsWith('.run.app') ||
    host.endsWith('.webcontainer.io') ||
    host.endsWith('.stackblitz.io') ||
    host.endsWith('.local')
  );
}

function loadAdSenseScript(clientId: string): Promise<boolean> {
  if (typeof document === 'undefined' || !clientId || !isAllowedAdHost()) {
    return Promise.resolve(false);
  }

  if (!document.querySelector('meta[name="google-adsense-account"]')) {
    const meta = document.createElement('meta');
    meta.name = 'google-adsense-account';
    meta.content = clientId;
    document.head.appendChild(meta);
  }

  if (window.adsbygoogle && window.adsbygoogle.loaded) {
    return Promise.resolve(true);
  }

  const existing = (document.getElementById(SCRIPT_ID) ||
    document.querySelector(
      'script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]'
    )) as HTMLScriptElement | null;

  if (existing) {
    if (existing.dataset.loaded === 'true' || Boolean(window.adsbygoogle?.loaded)) {
      return Promise.resolve(true);
    }
    if (existing.dataset.error === 'true') {
      return Promise.resolve(false);
    }
    return new Promise((resolve) => {
      let settled = false;
      const finish = (ok: boolean) => {
        if (settled) return;
        settled = true;
        resolve(ok);
      };
      existing.addEventListener('load', () => finish(true), { once: true });
      existing.addEventListener('error', () => finish(false), { once: true });
      window.setTimeout(() => {
        if (existing.dataset.loaded === 'true' || Boolean(window.adsbygoogle)) {
          finish(true);
        }
      }, 1500);
    });
  }

  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(clientId)}`;
    script.addEventListener(
      'load',
      () => {
        script.dataset.loaded = 'true';
        resolve(true);
      },
      { once: true }
    );
    script.addEventListener('error', () => resolve(false), { once: true });
    document.head.appendChild(script);
  });
}

export function AdSenseUnit({ slotId, className = '' }: AdSenseUnitProps) {
  const insRef = useRef<HTMLModElement | null>(null);
  const pushedRef = useRef(false);
  const [adStatus, setAdStatus] = useState<'pending' | 'filled' | 'unfilled'>('pending');

  const clientId = getConfiguredClientId();
  const resolvedSlot =
    slotId?.trim() ||
    (import.meta.env.VITE_ADSENSE_DEFAULT_SLOT as string | undefined)?.trim() ||
    '';
  const isLiveConfigured = Boolean(clientId && resolvedSlot && isAllowedAdHost());

  useEffect(() => {
    if (!clientId || !isLiveConfigured || !insRef.current) return;

    const el = insRef.current;
    const syncAdStatus = () => {
      const status = el.getAttribute('data-ad-status');
      if (status === 'unfilled') {
        setAdStatus('unfilled');
      } else if (status === 'filled') {
        const height = el.getBoundingClientRect().height;
        setAdStatus(height > 10 ? 'filled' : 'pending');
      }
    };

    const mutationObserver = new MutationObserver(syncAdStatus);

    mutationObserver.observe(el, {
      attributes: true,
      attributeFilter: ['data-ad-status', 'style'],
    });

    let cancelled = false;
    let resizeObserver: ResizeObserver | null = null;

    const tryPushAd = async () => {
      if (cancelled || pushedRef.current || !el.isConnected) return;
      if (el.getAttribute('data-adsbygoogle-status') === 'done') {
        pushedRef.current = true;
        return;
      }

      const hasRenderedWidth = (node: HTMLElement) =>
        node.offsetWidth >= 200 &&
        node.getBoundingClientRect().width >= 200 &&
        node.getClientRects().length > 0 &&
        document.visibilityState === 'visible';

      if (!hasRenderedWidth(el)) {
        if (!resizeObserver && typeof ResizeObserver !== 'undefined') {
          resizeObserver = new ResizeObserver(() => {
            if (hasRenderedWidth(el)) {
              resizeObserver?.disconnect();
              resizeObserver = null;
              void tryPushAd();
            }
          });
          resizeObserver.observe(el.parentElement || el);
        }
        return;
      }

      const scriptReady = await loadAdSenseScript(clientId);
      if (cancelled || pushedRef.current || !scriptReady || !el.isConnected) return;

      if (!hasRenderedWidth(el)) return;

      try {
        const pref = localStorage.getItem(AD_PREF_KEY);
        const adsbygoogle = (window.adsbygoogle = window.adsbygoogle || []);
        if (pref === 'non-personalized') {
          adsbygoogle.requestNonPersonalizedAds = 1;
        }
        adsbygoogle.push({});
        pushedRef.current = true;
      } catch {
        setAdStatus('unfilled');
      }
    };

    const scheduleInit = () => {
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(() => void tryPushAd(), { timeout: 2500 });
      } else {
        setTimeout(() => void tryPushAd(), 1500);
      }
    };

    if (document.readyState === 'complete') {
      scheduleInit();
    } else {
      window.addEventListener('load', scheduleInit, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener('load', scheduleInit);
      resizeObserver?.disconnect();
      mutationObserver.disconnect();
    };
  }, [clientId, isLiveConfigured]);

  if (!isLiveConfigured || adStatus === 'unfilled') {
    return null;
  }

  return (
    <div
      className={
        adStatus === 'filled'
          ? `w-full px-2 sm:px-3 [contain:layout_style] ${className}`
          : 'w-full px-2 sm:px-3 overflow-hidden [contain:layout_style]'
      }
    >
      <div
        className={
          adStatus === 'filled'
            ? 'w-full bg-white border border-[#E5E0D8] p-2 text-center'
            : 'w-full'
        }
      >
        {adStatus === 'filled' && (
          <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#78716C] mb-1">
            Advertisement
          </div>
        )}
        <ins
          ref={insRef}
          className="adsbygoogle block w-full min-h-0"
          data-ad-client={clientId}
          data-ad-slot={resolvedSlot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </div>
  );
}
