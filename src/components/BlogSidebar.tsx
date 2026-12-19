import { useMemo, useState } from 'react';
import { ArrowRight, Bell, ChevronDown, ChevronUp } from 'lucide-react';
import { VacancyCategory, VacancyRecord } from '../types/vacancy';
import { getPopularTags } from '../utils/tags';
import { CATEGORY_BLOG_LABELS, sortPostsByDateDesc } from '../utils/blog';
import { TELEGRAM_CHANNEL_URL, TelegramIcon, WHATSAPP_CHANNEL_URL, WhatsAppIcon } from './SocialJoinStrip';
import type { NavSectionId } from './Navbar';
import type { NotifyStatus } from './NotificationPrompt';

interface BlogSidebarProps {
  allPosts: VacancyRecord[];
  currentPostId?: string;
  onOpenVacancy: (id: string) => void;
  onSelectCategory?: (section: NavSectionId) => void;
  onSelectTag?: (tag: string) => void;
  notifyStatus?: NotifyStatus;
  onOpenNotifyPrompt?: () => void;
}

const SIDEBAR_CATEGORIES: { id: NavSectionId; label: string; categoryKey: VacancyCategory }[] = [
  { id: 'news', label: 'Latest News', categoryKey: 'news' },
  { id: 'yojana', label: 'सरकारी योजना', categoryKey: 'yojana' },
  { id: 'scholarship', label: 'छात्रवृत्ति', categoryKey: 'scholarship' },
];

export function BlogSidebar({
  allPosts,
  currentPostId,
  onOpenVacancy,
  onSelectCategory,
  onSelectTag,
  notifyStatus = 'unset',
  onOpenNotifyPrompt,
}: BlogSidebarProps) {
  const [showAllYojana, setShowAllYojana] = useState(false);

  const activePosts = useMemo(
    () =>
      allPosts.filter(
        (p) => p.category === 'news' || p.category === 'yojana' || p.category === 'scholarship'
      ),
    [allPosts]
  );

  const sortedPosts = useMemo(() => sortPostsByDateDesc(activePosts), [activePosts]);

  const yojanaPosts = useMemo(
    () => sortedPosts.filter((p) => p.category === 'yojana'),
    [sortedPosts]
  );

  const visibleYojanas = showAllYojana ? yojanaPosts : yojanaPosts.slice(0, 10);

  const recentPosts = useMemo(
    () => sortedPosts.filter((p) => p.id !== currentPostId).slice(0, 5),
    [sortedPosts, currentPostId]
  );

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of activePosts) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [activePosts]);

  const popularTags = useMemo(() => getPopularTags(activePosts, 12), [activePosts]);

  return (
    <aside aria-label="Blog Sidebar" className="space-y-6">
      {/* 1. Reader Channels & Post Alerts */}
      <section className="bg-white border border-[#E5E0D8] rounded-md p-5 space-y-3.5">
        <div>
          <h3 className="font-display text-base font-bold text-[#1C1917]">
            Follow Daily Dispatches
          </h3>
          <p className="text-xs text-[#57534E] mt-1 leading-relaxed">
            राजस्थान की Latest News, सरकारी योजना और छात्रवृत्ति के अपडेट सीधे अपने मोबाइल पर पाएं।
          </p>
        </div>

        <div className="space-y-2">
          <a
            href={WHATSAPP_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-md bg-[#14532D] hover:bg-[#166534] text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Join WhatsApp Channel</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>

          <a
            href={TELEGRAM_CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-md bg-[#075985] hover:bg-[#0C4A6E] text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <TelegramIcon className="w-4 h-4 shrink-0" />
              <span>Join Telegram Channel</span>
            </span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>

          {onOpenNotifyPrompt && (
            <button
              type="button"
              data-notify-trigger="true"
              onClick={onOpenNotifyPrompt}
              className="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-md border border-[#D6D0C4] bg-[#FAF8F5] hover:border-[#1E3A8A] text-[#1C1917] text-xs font-semibold transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <Bell className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0" aria-hidden="true" />
                <span>
                  {notifyStatus === 'allowed' ? 'Browser Alerts Active' : 'Enable Browser Alerts'}
                </span>
              </span>
              <span className="text-[11px] text-[#57534E]">
                {notifyStatus === 'allowed' ? 'Manage' : 'Turn On'}
              </span>
            </button>
          )}
        </div>
      </section>

      {/* 2. Rajasthan Sarkari Yojana Box (Latest 4 with prominent large Hindi names + View More) */}
      {yojanaPosts.length > 0 && (
        <section
          lang="hi"
          aria-labelledby="sidebar-yojana-heading"
          className="bg-white border border-[#E5E0D8] rounded-md p-5 space-y-3.5"
        >
          <div className="pb-2.5 border-b border-[#E5E0D8]">
            <h3
              id="sidebar-yojana-heading"
              className="font-display text-base sm:text-lg font-bold text-[#14532D]"
            >
              सरकारी योजना
            </h3>
          </div>

          <ul className="divide-y divide-[#EFECE6]">
            {visibleYojanas.map((yojana) => (
              <li key={yojana.id} className="py-3 first:pt-1 last:pb-1">
                <a
                  href={`/${yojana.id}/`}
                  onClick={(e) => {
                    e.preventDefault();
                    onOpenVacancy(yojana.id);
                  }}
                  className="group block cursor-pointer"
                >
                  <div className="text-base sm:text-[17px] font-bold text-[#1C1917] group-hover:text-[#14532D] group-hover:underline leading-snug">
                    {yojana.shortTitle}
                  </div>
                  <div className="mt-1 text-xs text-[#57534E] leading-normal">
                    {yojana.blogMeta?.benefitSummary || yojana.totalPosts} · {yojana.lastDate}
                  </div>
                </a>
              </li>
            ))}
          </ul>

          <div className="pt-2 border-t border-[#EFECE6] flex items-center justify-between gap-3">
            {yojanaPosts.length > 10 ? (
              <button
                type="button"
                onClick={() => setShowAllYojana((prev) => !prev)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#14532D] hover:underline cursor-pointer"
              >
                {showAllYojana ? (
                  <>
                    <span>Show Less</span>
                    <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <span>View More ({yojanaPosts.length - 10})</span>
                    <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                  </>
                )}
              </button>
            ) : (
              <span />
            )}

            {onSelectCategory && (
              <button
                type="button"
                onClick={() => onSelectCategory('yojana')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer whitespace-nowrap"
              >
                <span>More View</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </section>
      )}

      {/* 3. Recent Articles (Editorial Numbered Index) */}
      <section className="bg-white border border-[#E5E0D8] rounded-md p-5 space-y-3.5">
        <h3 className="font-display text-base font-bold text-[#1C1917] pb-2.5 border-b border-[#E5E0D8]">
          Recent Articles
        </h3>
        <ol className="divide-y divide-[#EFECE6]">
          {recentPosts.map((post, idx) => (
            <li key={post.id} className="py-3 first:pt-1 last:pb-1">
              <a
                href={`/${post.id}/`}
                onClick={(e) => {
                  e.preventDefault();
                  onOpenVacancy(post.id);
                }}
                className="group flex items-start gap-3 cursor-pointer"
              >
                <span className="font-mono text-xs font-bold text-[#9B1C1C] tabular-nums pt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <div className="min-w-0">
                  <div className="text-xs sm:text-[13px] font-semibold text-[#1C1917] group-hover:text-[#1E3A8A] group-hover:underline leading-snug">
                    {post.title}
                  </div>
                  <div className="text-[11px] text-[#57534E] mt-1 tabular-nums">
                    {CATEGORY_BLOG_LABELS[post.category]} · {post.postDate}
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. Blog Categories */}
      {onSelectCategory && (
        <section className="bg-white border border-[#E5E0D8] rounded-md p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[#1C1917] pb-2.5 border-b border-[#E5E0D8]">
            Categories
          </h3>
          <ul className="divide-y divide-[#EFECE6] text-xs sm:text-sm">
            {SIDEBAR_CATEGORIES.map((cat) => {
              const count = categoryCounts[cat.id] || 0;
              return (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="w-full py-2.5 flex items-center justify-between text-[#292524] hover:text-[#1E3A8A] transition-colors cursor-pointer"
                  >
                    <span className="font-medium">{cat.label}</span>
                    <span className="text-xs text-[#57534E] tabular-nums">({count})</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* 5. Popular Topics / Tags */}
      {onSelectTag && popularTags.length > 0 && (
        <section className="bg-white border border-[#E5E0D8] rounded-md p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[#1C1917] pb-2.5 border-b border-[#E5E0D8]">
            Popular Topics
          </h3>
          <div className="flex flex-wrap gap-x-3 gap-y-2 text-xs sm:text-[13px]">
            {popularTags.map(({ tag, count }) => (
              <a
                key={tag}
                href={`/?tag=${encodeURIComponent(tag)}`}
                onClick={(e) => {
                  e.preventDefault();
                  onSelectTag(tag);
                }}
                className="text-[#44403C] hover:text-[#1E3A8A] hover:underline font-medium whitespace-nowrap cursor-pointer"
              >
                #{tag} <span className="text-[#57534E] tabular-nums">({count})</span>
              </a>
            ))}
          </div>
        </section>
      )}
    </aside>
  );
}
