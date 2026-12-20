import { useMemo, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import { VacancyRecord } from '../types/vacancy';
import { sortPostsByDateDesc } from '../utils/blog';

const SECTION_INITIAL_LIMIT = 10;

interface LatestUpdateSectionProps {
  items: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  focus?: 'all' | 'news' | 'yojana' | 'scholarship';
  onResetHome?: () => void;
}

export function LatestUpdateSection({
  items,
  onOpenVacancy,
  focus = 'all',
  onResetHome,
}: LatestUpdateSectionProps) {
  const [showAllNews, setShowAllNews] = useState(focus === 'news');
  const [showAllYojana, setShowAllYojana] = useState(focus === 'yojana');
  const [showAllScholarship, setShowAllScholarship] = useState(focus === 'scholarship');

  const sorted = useMemo(() => sortPostsByDateDesc(items), [items]);
  const newsList = useMemo(() => sorted.filter((i) => i.category === 'news'), [sorted]);
  const yojanaList = useMemo(() => sorted.filter((i) => i.category === 'yojana'), [sorted]);
  const scholarshipList = useMemo(
    () => sorted.filter((i) => i.category === 'scholarship'),
    [sorted]
  );

  const showNews = focus === 'all' || focus === 'news';
  const showYojana = focus === 'all' || focus === 'yojana';
  const showScholarship = focus === 'all' || focus === 'scholarship';

  const visibleNews =
    showAllNews || focus === 'news'
      ? newsList
      : newsList.slice(0, SECTION_INITIAL_LIMIT);
  const visibleYojanas =
    showAllYojana || focus === 'yojana'
      ? yojanaList
      : yojanaList.slice(0, SECTION_INITIAL_LIMIT);
  const visibleScholarships =
    showAllScholarship || focus === 'scholarship'
      ? scholarshipList
      : scholarshipList.slice(0, SECTION_INITIAL_LIMIT);

  const focusHeading =
    focus === 'yojana'
      ? 'सरकारी योजना'
      : focus === 'scholarship'
        ? 'छात्रवृत्ति'
        : 'Latest News';

  return (
    <section
      lang="hi"
      aria-label="Latest News, सरकारी योजना एवं छात्रवृत्ति"
      className="w-full px-2 sm:px-3 py-4 sm:py-5 space-y-4"
    >
      {focus !== 'all' && (
        <div className="bg-white border border-[#E5E0D8] rounded-md px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#1C1917]">
            {focusHeading}
          </h2>
          {onResetHome && (
            <button
              type="button"
              onClick={onResetHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#FAF8F5] border border-[#D6D0C4] rounded text-[#1C1917] hover:border-[#AB183D] cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>सभी देखें (Home)</span>
            </button>
          )}
        </div>
      )}

      <div
        className={`grid grid-cols-1 gap-4 items-stretch ${
          focus === 'all' ? 'lg:grid-cols-3' : 'w-full'
        }`}
      >
        {/* Latest News Box */}
        {showNews && (
          <div className="bg-[#E8F3FF] border-2 border-[#1E3A5F] flex flex-col h-full">
            <div className="bg-[#1E3A5F] text-white px-4 py-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold">
                Latest News
              </h2>
            </div>

            <ul className="divide-y divide-[#BFDBFE] flex-1 bg-[#E8F3FF]">
              {visibleNews.map((news) => (
                <li key={news.id} className="px-4 py-3.5 bg-[#E8F3FF] hover:bg-[#D6EAFF] transition-colors">
                  <a
                    href={`/${news.id}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenVacancy(news.id);
                    }}
                    className="group block cursor-pointer"
                  >
                    <div className="text-base sm:text-[17px] font-bold text-[#0000CC] group-hover:text-[#AB183D] group-hover:underline leading-snug">
                      {news.title}
                    </div>
                    <div className="mt-1 text-xs text-[#334155] tabular-nums">
                      {news.department} · {news.postDate}
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            {focus !== 'news' && newsList.length > SECTION_INITIAL_LIMIT && (
              <div className="px-4 py-2.5 bg-[#DBEAFE] border-t border-[#BFDBFE]">
                <button
                  type="button"
                  onClick={() => setShowAllNews((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#1E3A5F] hover:underline cursor-pointer"
                >
                  {showAllNews ? (
                    <>
                      <span>Show Less</span>
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>View More ({newsList.length - SECTION_INITIAL_LIMIT})</span>
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}

        {/* सरकारी योजना Box */}
        {showYojana && (
          <div className="bg-[#E8F3FF] border-2 border-[#14532D] flex flex-col h-full">
            <div className="bg-[#14532D] text-white px-4 py-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold">
                सरकारी योजना
              </h2>
            </div>

            <ul className="divide-y divide-[#BFDBFE] flex-1 bg-[#E8F3FF]">
              {visibleYojanas.map((yojana) => (
                <li key={yojana.id} className="px-4 py-3.5 bg-[#E8F3FF] hover:bg-[#D6EAFF] transition-colors">
                  <a
                    href={`/${yojana.id}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenVacancy(yojana.id);
                    }}
                    className="group block cursor-pointer"
                  >
                    <div className="text-lg sm:text-[20px] font-extrabold text-[#1C1917] group-hover:text-[#14532D] group-hover:underline leading-snug">
                      {yojana.shortTitle}
                    </div>
                    <div className="mt-1 text-xs sm:text-sm text-[#334155] line-clamp-1">
                      {yojana.blogMeta?.benefitSummary || yojana.totalPosts} · {yojana.lastDate}
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            {focus !== 'yojana' && yojanaList.length > SECTION_INITIAL_LIMIT && (
              <div className="px-4 py-2.5 bg-[#DBEAFE] border-t border-[#BFDBFE]">
                <button
                  type="button"
                  onClick={() => setShowAllYojana((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#14532D] hover:underline cursor-pointer"
                >
                  {showAllYojana ? (
                    <>
                      <span>Show Less</span>
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>View More ({yojanaList.length - SECTION_INITIAL_LIMIT})</span>
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}

        {/* छात्रवृत्ति (Scholarship) Box */}
        {showScholarship && (
          <div className="bg-[#E8F3FF] border-2 border-[#9A3412] flex flex-col h-full">
            <div className="bg-[#9A3412] text-white px-4 py-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold">
                छात्रवृत्ति
              </h2>
            </div>

            <ul className="divide-y divide-[#BFDBFE] flex-1 bg-[#E8F3FF]">
              {visibleScholarships.map((item) => (
                <li key={item.id} className="px-4 py-3.5 bg-[#E8F3FF] hover:bg-[#D6EAFF] transition-colors">
                  <a
                    href={`/${item.id}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenVacancy(item.id);
                    }}
                    className="group block cursor-pointer"
                  >
                    <div className="text-lg sm:text-[20px] font-extrabold text-[#1C1917] group-hover:text-[#9A3412] group-hover:underline leading-snug">
                      {item.shortTitle}
                    </div>
                    <div className="mt-1 text-xs sm:text-sm text-[#334155] line-clamp-1">
                      {item.blogMeta?.benefitSummary || item.totalPosts} · {item.lastDate}
                    </div>
                  </a>
                </li>
              ))}
            </ul>

            {focus !== 'scholarship' && scholarshipList.length > SECTION_INITIAL_LIMIT && (
              <div className="px-4 py-2.5 bg-[#DBEAFE] border-t border-[#BFDBFE]">
                <button
                  type="button"
                  onClick={() => setShowAllScholarship((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#9A3412] hover:underline cursor-pointer"
                >
                  {showAllScholarship ? (
                    <>
                      <span>Show Less</span>
                      <ChevronUp className="w-4 h-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <span>View More ({scholarshipList.length - SECTION_INITIAL_LIMIT})</span>
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
