import { ArrowRight } from 'lucide-react';

export const WHATSAPP_CHANNEL_URL = 'https://whatsapp.com/channel/0029VbEGx3v6mYPUlPfpXg1V';
export const TELEGRAM_CHANNEL_URL = 'https://t.me/rajasthanvacancyonline';

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.506 2 2.01 6.495 2.01 12.02c0 1.766.462 3.49 1.339 5.01L2 22l5.106-1.339a9.975 9.975 0 0 0 4.925 1.298h.004c5.524 0 10.02-4.496 10.02-10.021C22.055 6.495 17.556 2 12.031 2Zm5.844 14.236c-.248.698-1.448 1.334-1.999 1.416-.508.075-1.168.107-1.885-.121-.434-.138-.991-.322-1.706-.631-3.001-1.296-4.96-4.324-5.111-4.525-.15-.201-1.221-1.625-1.221-3.1 0-1.474.773-2.199 1.047-2.499.274-.3.598-.375.798-.375.2 0 .399.002.573.011.184.009.431-.07.674.514.249.6.848 2.074.923 2.224.075.15.125.325.025.525-.1.2-.15.325-.299.5-.15.175-.315.391-.449.525-.15.15-.306.312-.131.612.174.3.776 1.281 1.667 2.075 1.145 1.021 2.111 1.337 2.411 1.487.3.15.474.125.649-.075.175-.2.748-.874.948-1.174.2-.3.399-.25.674-.15.274.1 1.747.824 2.046.974.3.15.499.225.574.35.075.125.075.724-.174 1.422Z" />
    </svg>
  );
}

export function TelegramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2Zm4.642 6.803-1.588 7.484c-.12.53-.432.66-.875.411l-2.42-1.784-1.168 1.124c-.129.129-.237.237-.486.237l.174-2.464 4.484-4.051c.195-.174-.042-.27-.303-.097l-5.543 3.49-2.387-.746c-.519-.162-.529-.519.108-.768l9.332-3.596c.432-.156.81.105.672.76Z" />
    </svg>
  );
}

interface SocialJoinStripProps {
  lang?: 'hi' | 'en';
  variant?: 'banner' | 'compact';
  className?: string;
}

export function SocialJoinStrip({
  lang = 'hi',
  variant = 'banner',
  className = '',
}: SocialJoinStripProps) {
  const isHindi = lang === 'hi';

  if (variant === 'compact') {
    return (
      <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
        <a
          href={WHATSAPP_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#14532D] to-[#15803D] text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0"
        >
          <WhatsAppIcon className="w-4 h-4 shrink-0" />
          <span>{isHindi ? 'WhatsApp चैनल जुड़ें' : 'Join WhatsApp Channel'}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </a>

        <a
          href={TELEGRAM_CHANNEL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#075985] to-[#005580] text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 whitespace-nowrap shrink-0"
        >
          <TelegramIcon className="w-4 h-4 shrink-0" />
          <span>{isHindi ? 'Telegram चैनल जुड़ें' : 'Join Telegram Channel'}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div
      lang={lang}
      className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${className}`}
    >
      {/* WhatsApp Channel Card */}
      <a
        href={WHATSAPP_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-[#14532D] via-[#166534] to-[#15803D] text-white px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#15803D]"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <WhatsAppIcon className="w-6 h-6 text-white" />
          </div>
          <div className="min-w-0">
            <div className="font-display text-sm sm:text-base font-bold leading-tight truncate">
              {isHindi ? 'WhatsApp चैनल से जुड़ें' : 'Join WhatsApp Channel'}
            </div>
            <p className="text-[11px] sm:text-xs text-white mt-0.5 truncate">
              {isHindi
                ? 'भर्ती, रिजल्ट व योजना अपडेट सीधे व्हाट्सएप पर पाएं'
                : 'Instant Rajasthan job, admit card & result alerts'}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-white text-[#14532D] font-bold text-xs whitespace-nowrap shrink-0 shadow-xs group-hover:bg-[#F0FDF4] transition-colors">
          <span>{isHindi ? 'जुड़ें' : 'Follow'}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </span>
      </a>

      {/* Telegram Channel Card */}
      <a
        href={TELEGRAM_CHANNEL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative overflow-hidden rounded-lg bg-gradient-to-r from-[#0C4A6E] via-[#075985] to-[#005580] text-white px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005580]"
      >
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-11 h-11 rounded-lg bg-white/15 border border-white/25 flex items-center justify-center shrink-0">
            <TelegramIcon className="w-6 h-6 text-white" />
          </div>
          <div className="min-w-0">
            <div className="font-display text-sm sm:text-base font-bold leading-tight truncate">
              {isHindi ? 'Telegram चैनल से जुड़ें' : 'Join Telegram Channel'}
            </div>
            <p className="text-[11px] sm:text-xs text-white/90 mt-0.5 truncate">
              {isHindi
                ? '@rajasthanvacancyonline · सबसे तेज़ नोटिस व PDF'
                : '@rajasthanvacancyonline · Fastest PDFs & official notices'}
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-white text-[#075985] font-bold text-xs whitespace-nowrap shrink-0 shadow-xs group-hover:bg-[#F0F9FF] transition-colors">
          <span>{isHindi ? 'जुड़ें' : 'Join'}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
        </span>
      </a>
    </div>
  );
}
