import { useEffect, useRef } from 'react';
import { VacancyRecord } from '../types/vacancy';

export type NotifyStatus = 'unset' | 'allowed' | 'denied';

interface NotificationPromptProps {
  open: boolean;
  status: NotifyStatus;
  latestVacancy?: VacancyRecord;
  onAllow: () => void;
  onDeny: () => void;
  onUnsubscribe: () => void;
  onClose: () => void;
}

export function NotificationPrompt({
  open,
  status,
  latestVacancy,
  onAllow,
  onDeny,
  onUnsubscribe,
  onClose,
}: NotificationPromptProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (dialogRef.current?.contains(target)) return;
      if (target.closest('[data-notify-trigger="true"]')) return;
      onClose();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const isAlreadyAllowed = status === 'allowed';

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="false"
      aria-labelledby="notify-prompt-title"
      onClick={isAlreadyAllowed ? onClose : undefined}
      className={`fixed bottom-4 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-24px)] max-w-[440px] bg-white rounded-2xl shadow-[0_10px_35px_rgba(0,0,0,0.2)] border border-[#E5E7EB] p-4 sm:p-5 ${
        isAlreadyAllowed ? 'cursor-pointer' : ''
      }`}
    >
      <div className="flex items-start gap-3.5">
        {/* Golden Ringing Bell Icon */}
        <div className="shrink-0 pt-0.5" aria-hidden="true">
          <svg viewBox="0 0 64 64" className="w-11 h-11">
            {/* Bell Handle */}
            <circle cx="32" cy="11" r="4" fill="#D97706" />
            {/* Bell Body */}
            <path
              d="M32 13c-10.5 0-17 7.8-17 18.5 0 7.2-3.2 10.7-5 12.8-.6.7-.1 1.7.8 1.7h42.4c.9 0 1.4-1 .8-1.7-1.8-2.1-5-5.6-5-12.8C49 20.8 42.5 13 32 13z"
              fill="#FBBF24"
              stroke="#D97706"
              strokeWidth="2"
            />
            {/* Highlight */}
            <path
              d="M23 22c-2.5 3-3.5 7-3.5 11.5"
              stroke="#FEF3C7"
              strokeWidth="2.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Clapper */}
            <path
              d="M27 46a5 5 0 0 0 10 0"
              fill="#D97706"
            />
            {/* Sound / Ring Ticks Underneath */}
            <line x1="25" y1="53" x2="23" y2="57" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
            <line x1="32" y1="54" x2="32" y2="59" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
            <line x1="39" y1="53" x2="41" y2="57" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>

        {/* Message Text */}
        <div className="min-w-0 flex-1">
          <h2
            id="notify-prompt-title"
            className="text-[15px] sm:text-base font-medium text-[#1F2937] leading-snug"
          >
            {isAlreadyAllowed
              ? 'You are subscribed to rajasthanvacancy.online updates'
              : 'rajasthanvacancy.online want to notify you about the latest updates'}
          </h2>
          <p className="mt-1 text-xs sm:text-[13px] text-[#4B5563] leading-normal">
            {isAlreadyAllowed && latestVacancy
              ? `Latest alert: ${latestVacancy.shortTitle}`
              : 'You can unsubscribe from notifications anytime.'}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      {isAlreadyAllowed ? (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onUnsubscribe();
            }}
            className="py-2.5 px-4 rounded-lg text-sm font-medium text-[#374151] border border-[#D1D5DB] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            Unsubscribe
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-[#1565C0] hover:bg-[#0D47A1] transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onDeny}
            className="py-2.5 px-4 rounded-lg text-sm font-medium text-[#374151] border border-[#D1D5DB] hover:bg-[#F3F4F6] transition-colors cursor-pointer"
          >
            Deny
          </button>
          <button
            type="button"
            onClick={onAllow}
            className="py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-[#1565C0] hover:bg-[#0D47A1] transition-colors cursor-pointer"
          >
            Allow
          </button>
        </div>
      )}

      {/* Subtle Portal Footer */}
      <div className="mt-3 pt-2 border-t border-[#E5E7EB] text-center text-[11px] text-[#57534E]">
        Instant Rajasthan Job, Admit Card &amp; Result Alerts
      </div>
    </div>
  );
}
