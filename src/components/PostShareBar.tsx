import { useState } from 'react';
import { Check, Share2 } from 'lucide-react';
import { TelegramIcon, WhatsAppIcon } from './SocialJoinStrip';

interface PostShareBarProps {
  title: string;
  vacancyId: string;
  totalPosts: string;
  lastDate: string;
  lang?: 'en' | 'hi';
  className?: string;
}

export function PostShareBar({
  title,
  vacancyId,
  totalPosts,
  lastDate,
  lang = 'en',
  className = '',
}: PostShareBarProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin.replace(/\/+$/, '')}/${encodeURIComponent(vacancyId)}/`
      : `https://rajasthanvacancy.online/${encodeURIComponent(vacancyId)}/`;

  const isHindi = lang === 'hi';

  // For Latest News (Hindi) posts, share clean heading + link directly
  const shareText = isHindi
    ? title
    : [title, `📌 Posts / Benefit: ${totalPosts}`, `📅 Last Date / Status: ${lastDate}`].join('\n');

  const whatsappMessage = `${shareText}\n${shareUrl}`;
  const whatsappShareHref = `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappMessage)}`;
  const telegramShareHref = `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`;

  const handleShare = async () => {
    const canNativeShare = typeof navigator !== 'undefined' && typeof navigator.share === 'function';
    if (canNativeShare) {
      try {
        await navigator.share({
          title,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(`${shareText}\n${shareUrl}`);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch {
        // Ignore clipboard errors in restricted frames
      }
    }
  };

  return (
    <div
      lang={lang}
      className={`flex flex-wrap items-center gap-2 ${className}`}
    >
      <a
        href={whatsappShareHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isHindi ? 'WhatsApp पर शेयर करें' : 'Share on WhatsApp'}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#15803D] hover:bg-[#166534] text-white font-bold text-xs transition-colors whitespace-nowrap shrink-0"
      >
        <WhatsAppIcon className="w-4 h-4 shrink-0" />
        <span>WhatsApp</span>
      </a>

      <a
        href={telegramShareHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isHindi ? 'Telegram पर शेयर करें' : 'Share on Telegram'}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#005580] hover:bg-[#075985] text-white font-bold text-xs transition-colors whitespace-nowrap shrink-0"
      >
        <TelegramIcon className="w-4 h-4 shrink-0" />
        <span>Telegram</span>
      </a>

      <button
        type="button"
        onClick={handleShare}
        aria-label={isHindi ? 'हेडिंग और लिंक शेयर करें' : 'Share heading and link'}
        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#9B1C1C] hover:bg-[#7F1D1D] text-white font-bold text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isHindi ? 'कॉपी हुआ' : 'Copied'}</span>
          </>
        ) : (
          <>
            <Share2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{isHindi ? 'शेयर' : 'Share'}</span>
          </>
        )}
      </button>
    </div>
  );
}
