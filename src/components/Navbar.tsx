import { useMemo, useState } from 'react';
import { Bell, BellRing, Menu, Pause, Play, Search, X } from 'lucide-react';
import { VacancyCategory, VacancyRecord } from '../types/vacancy';
import { NotifyStatus } from './NotificationPrompt';
import { CATEGORY_BLOG_LABELS, sortPostsByDateDesc } from '../utils/blog';

export type NavSectionId = VacancyCategory | 'all' | 'vibhag' | 'latest-update';

interface NavbarProps {
  activeSection: NavSectionId;
  onSelectSection: (section: NavSectionId) => void;
  vacancies?: VacancyRecord[];
  onOpenVacancy?: (id: string) => void;
  notifyStatus?: NotifyStatus;
  onOpenNotifyPrompt?: () => void;
}

const PORTAL_NAV_ITEMS: { id: NavSectionId; label: string }[] = [
  { id: 'all', label: 'Home' },
  { id: 'news', label: 'Latest News' },
  { id: 'yojana', label: 'सरकारी योजना' },
  { id: 'scholarship', label: 'छात्रवृत्ति' },
];

function RajasthanVacancySeal() {
  return (
    <div
      aria-hidden="true"
      className="relative shrink-0 w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.22)]"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Scalloped outer white seal edge */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="#FFFFFF"
          stroke="#FFFFFF"
          strokeWidth="6"
          strokeDasharray="3.2 4.1"
          strokeLinecap="round"
        />
        {/* Crisp inner white face */}
        <circle cx="50" cy="50" r="41" fill="#FFFFFF" />
        {/* Inner royal blue seal ring */}
        <circle
          cx="50"
          cy="50"
          r="33"
          fill="none"
          stroke="#1565C0"
          strokeWidth="1.6"
        />
        <text
          x="50"
          y="46"
          textAnchor="middle"
          fill="#1565C0"
          fontSize="12.2"
          fontWeight="800"
          fontFamily="var(--font-display)"
          letterSpacing="-0.2"
        >
          Rajasthan
        </text>
        <text
          x="50"
          y="60"
          textAnchor="middle"
          fill="#1565C0"
          fontSize="12.2"
          fontWeight="800"
          fontFamily="var(--font-display)"
          letterSpacing="-0.2"
        >
          Vacancy
        </text>
      </svg>
    </div>
  );
}

export function Navbar({
  activeSection,
  onSelectSection,
  vacancies = [],
  onOpenVacancy,
  notifyStatus = 'unset',
  onOpenNotifyPrompt,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tickerPaused, setTickerPaused] = useState(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(() =>
    typeof window !== 'undefined'
      ? Boolean(new URLSearchParams(window.location.search).get('q')?.trim())
      : false
  );
  const [searchQuery, setSearchQuery] = useState<string>(() =>
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('q')?.trim() || ''
      : ''
  );

  const handleNavClick = (id: NavSectionId) => {
    onSelectSection(id);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  };

  const activePosts = useMemo(
    () =>
      sortPostsByDateDesc(
        vacancies.filter(
          (v) => v.category === 'news' || v.category === 'yojana' || v.category === 'scholarship'
        )
      ),
    [vacancies]
  );

  const tickerItems = useMemo(() => activePosts.slice(0, 8), [activePosts]);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return activePosts
      .filter(
        (v) =>
          v.title.toLowerCase().includes(q) ||
          v.shortTitle.toLowerCase().includes(q) ||
          v.department.toLowerCase().includes(q) ||
          v.shortInfo.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [activePosts, searchQuery]);

  return (
    <>
      {/* 1. Royal Blue Branded Masthead */}
      <header className="bg-[#1565C0] text-white">
        <div className="w-full px-2 sm:px-3 py-3.5 sm:py-4 flex items-center justify-center sm:justify-start gap-3 sm:gap-5">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('all');
              if (typeof window !== 'undefined') window.scrollTo(0, 0);
            }}
            className="flex items-center gap-3.5 sm:gap-6 max-w-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <RajasthanVacancySeal />
            <div className="flex flex-col leading-none min-w-0">
              <span className="font-display text-[22px] min-[400px]:text-[26px] sm:text-[38px] font-extrabold tracking-[0.04em] uppercase text-white leading-[1.08]">
                Rajasthan Vacancy
              </span>
              <span className="text-[11px] min-[400px]:text-xs sm:text-[15px] font-bold tracking-[0.14em] uppercase text-white/95 mt-1.5">
                WWW.RAJASTHANVACANCY.ONLINE
              </span>
            </div>
          </a>
        </div>
      </header>

      {/* 2. Solid Black Sticky Navigation Bar */}
      <div className="sticky top-0 z-40 shadow-sm">
        <nav
          aria-label="Primary navigation"
          className="bg-black text-white border-b border-white/10"
        >
          <div className="w-full px-2 sm:px-3 h-12 sm:h-[52px] flex items-center justify-between gap-2">
            {/* Left: Mobile Menu Button + Desktop Nav Links */}
            <div className="flex items-center gap-1 min-w-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen((prev) => !prev);
                  setSearchOpen(false);
                }}
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                className="md:hidden inline-flex items-center gap-2.5 px-1 py-1.5 text-white font-bold text-[17px] tracking-wide hover:text-[#FEF08A] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6 shrink-0" aria-hidden="true" />
                ) : (
                  <Menu className="w-6 h-6 shrink-0" aria-hidden="true" />
                )}
                <span>Menu</span>
              </button>

              <div className="hidden md:flex items-center gap-1">
                {PORTAL_NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.id === 'all' ? '/' : `/?category=${encodeURIComponent(item.id)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.id);
                      }}
                      className={`px-4 py-2 text-sm font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#AB183D] text-white'
                          : 'text-white/95 hover:bg-white/15 hover:text-[#FEF08A]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right: Notification Bell (with green indicator dot) & Search Icon */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {onOpenNotifyPrompt && (
                <button
                  type="button"
                  data-notify-trigger="true"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setSearchOpen(false);
                    onOpenNotifyPrompt();
                  }}
                  aria-label={
                    notifyStatus === 'allowed'
                      ? 'Manage notification alerts'
                      : 'Enable notification alerts'
                  }
                  title={notifyStatus === 'allowed' ? 'Alerts Active' : 'Enable Alerts'}
                  className="relative inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-white/15 text-white transition-colors cursor-pointer shrink-0"
                >
                  {notifyStatus === 'allowed' ? (
                    <BellRing className="w-5 h-5 text-[#FEF08A]" aria-hidden="true" />
                  ) : (
                    <>
                      <Bell className="w-5 h-5" aria-hidden="true" />
                      <span
                        aria-hidden="true"
                        className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-[#22C55E] ring-2 ring-black"
                      />
                    </>
                  )}
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setMobileMenuOpen(false);
                }}
                aria-expanded={searchOpen}
                aria-label={searchOpen ? 'Close search' : 'Search articles'}
                className="inline-flex items-center justify-center w-9 h-9 rounded-full hover:bg-white/15 text-white transition-colors cursor-pointer shrink-0"
              >
                {searchOpen ? (
                  <X className="w-5 h-5" aria-hidden="true" />
                ) : (
                  <Search className="w-5 h-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Dropdown Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-[#111111] text-white border-b border-white/15 px-3 py-2.5 flex flex-col gap-1"
          >
            {PORTAL_NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full min-h-[42px] px-3 py-2 text-left text-sm rounded transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#AB183D] text-white font-bold'
                      : 'text-white/95 font-medium hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Inline Search Drawer */}
        {searchOpen && (
          <div className="bg-[#FAF8F5] border-b border-[#D6D0C4] px-3 sm:px-6 py-3">
            <div className="max-w-[780px] mx-auto space-y-2.5">
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#57534E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Latest News, सरकारी योजना या छात्रवृत्ति खोजें..."
                  aria-label="Search news and yojana"
                  className="w-full h-10 pl-10 pr-4 text-sm bg-white border border-[#D6D0C4] rounded-md text-[#1C1917] placeholder:text-[#57534E] focus:outline-none focus:border-[#1565C0]"
                />
              </div>

              {searchQuery.trim().length > 0 && (
                <ul className="divide-y divide-[#E5E0D8] border border-[#D6D0C4] rounded-md max-h-64 overflow-y-auto bg-white">
                  {searchResults.length === 0 ? (
                    <li className="px-4 py-3 text-xs sm:text-sm text-[#57534E]">
                      &ldquo;{searchQuery.trim()}&rdquo; के लिए कोई लेख नहीं मिला।
                    </li>
                  ) : (
                    searchResults.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onOpenVacancy?.(item.id);
                            setSearchOpen(false);
                            setSearchQuery('');
                          }}
                          className="w-full text-left px-4 py-2.5 hover:bg-[#FAF8F5] cursor-pointer transition-colors"
                        >
                          <div className="text-[11px] font-medium text-[#57534E]">
                            {CATEGORY_BLOG_LABELS[item.category]} · {item.postDate}
                          </div>
                          <div className="text-xs sm:text-sm font-semibold text-[#1C1917] mt-0.5 leading-snug">
                            {item.title}
                          </div>
                        </button>
                      </li>
                    ))
                  )}
                </ul>
              )}
            </div>
          </div>
        )}
      </div>

      {/* 3. White Latest Updates Scrolling Ticker Strip */}
      {tickerItems.length > 0 && (
        <div
          aria-label="Latest updates ticker"
          className="bg-white border-b border-[#E5E0D8]"
        >
          <div className="w-full px-2 sm:px-3 h-12 sm:h-[50px] flex items-center gap-2 sm:gap-3">
            <span className="inline-flex items-center px-3 py-1.5 rounded-md bg-[#AB183D] text-white text-xs sm:text-[13px] font-bold tracking-tight whitespace-nowrap shrink-0">
              Latest Updates
            </span>

            <div className="ticker-viewport relative flex-1 min-w-0 overflow-hidden">
              <div
                className="ticker-track"
                data-paused={tickerPaused ? 'true' : 'false'}
              >
                {[0, 1].map((loopIndex) => (
                  <div
                    key={loopIndex}
                    aria-hidden={loopIndex === 1 ? true : undefined}
                    className="inline-flex items-center gap-4 pr-4"
                  >
                    {tickerItems.map((item) => (
                      <span
                        key={`${loopIndex}-${item.id}`}
                        className="inline-flex items-center gap-4 whitespace-nowrap"
                      >
                        <a
                          href={`/${encodeURIComponent(item.id)}/`}
                          tabIndex={loopIndex === 1 ? -1 : undefined}
                          onClick={(e) => {
                            if (onOpenVacancy) {
                              e.preventDefault();
                              onOpenVacancy(item.id);
                            }
                          }}
                          className="text-[13px] sm:text-sm font-bold text-[#0000CC] hover:text-[#AB183D] underline underline-offset-2 transition-colors"
                        >
                          {item.shortTitle}
                        </a>
                        <span
                          aria-hidden="true"
                          className="text-[#44403C] font-bold text-xs select-none"
                        >
                          ||
                        </span>
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setTickerPaused((prev) => !prev)}
              aria-label={tickerPaused ? 'Resume latest updates ticker' : 'Pause latest updates ticker'}
              aria-pressed={tickerPaused}
              title={tickerPaused ? 'Play' : 'Pause'}
              className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-md border border-[#D6D0C4] bg-white hover:bg-[#FAF8F5] text-[#44403C] transition-colors cursor-pointer shrink-0"
            >
              {tickerPaused ? (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
