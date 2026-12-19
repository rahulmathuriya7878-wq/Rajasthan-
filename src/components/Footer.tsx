import { POLICY_NAV_ITEMS, PolicyPageId } from '../types/policy';
import { SocialJoinStrip } from './SocialJoinStrip';

interface FooterProps {
  onOpenPolicy: (pageId: PolicyPageId) => void;
}

export function Footer({ onOpenPolicy }: FooterProps) {
  return (
    <footer className="bg-white border-t-2 border-[#1565C0] mt-6 cv-auto">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-6 py-7 space-y-6">
        {/* Short About Rajasthan Vacancy Block (Above Quick Links) */}
        <div lang="hi" className="pb-6 border-b border-[#E5E0D8] space-y-3">
          <div className="space-y-1.5">
            <h3 className="font-display text-base sm:text-lg font-bold text-[#1C1917]">
              Rajasthan Vacancy के बारे में
            </h3>
            <p className="text-xs sm:text-sm text-[#44403C] leading-relaxed max-w-[95ch]">
              <strong>RAJASTHAN VACANCY</strong> एक विश्वसनीय सूचना पोर्टल है। आपको यहां भर्ती परीक्षाओं की लेटेस्ट अपडेट और सरकारी योजना की जानकारी सरल भाषा में उपलब्ध कराई जाती है।
            </p>
          </div>
          <SocialJoinStrip lang="hi" variant="compact" />
        </div>

        {/* Quick Links (No Telegram / WhatsApp links here per user requirement) */}
        <div className="pb-6 border-b border-[#E5E0D8]">
          <h3 className="font-display text-base font-bold text-[#1C1917] mb-3">
            Quick Links
          </h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm">
            <li>
              <a
                href="https://rajasthanvacancy.online/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1E3A8A] hover:text-[#9B1C1C] hover:underline font-medium"
              >
                Rajasthan Vacancy Home
              </a>
            </li>
            {POLICY_NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`/${item.id}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenPolicy(item.id);
                  }}
                  className="text-[#1E3A8A] hover:text-[#9B1C1C] hover:underline font-medium cursor-pointer text-left"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Copyright & Official Disclaimer */}
        <div className="text-center space-y-2 text-xs text-[#57534E]">
          <p className="font-semibold text-[#1C1917]">
            Official Website:{' '}
            <a
              href="https://rajasthanvacancy.online/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#1E3A8A] hover:underline"
            >
              https://rajasthanvacancy.online/
            </a>
          </p>
          <p className="max-w-[900px] mx-auto leading-relaxed">
            <strong>Disclaimer:</strong> Information published on Rajasthan Vacancy regarding exam forms, admit cards, results, answer keys, and syllabus is for immediate reference only. Candidates must verify final dates, fee schedules, and eligibility criteria on the respective official government websites before applying.
          </p>
          <p className="font-medium text-[#57534E] pt-1">
            © 2026 Rajasthan Vacancy (rajasthanvacancy.online) · All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
