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
          <div className="bg-white border border-[#CBD5E1] rounded-xl shadow-xs overflow-hidden flex flex-col h-full">
            <div className="bg-[#1E3A5F] text-white px-4 py-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold">
                Latest News
              </h2>
            </div>

            <ul className="py-2 flex-1 bg-white">
              {visibleNews.map((news) => (
                <li key={news.id}>
                  <a
                    href={`/${news.id}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenVacancy(news.id);
                    }}
                    className="block px-4 sm:px-5 py-2.5 text-[15px] sm:text-[16px] font-medium text-[#0B63CE] hover:bg-[#EFF6FF] hover:text-[#084298] hover:underline leading-snug transition-colors cursor-pointer"
                  >
                    {news.title}
                  </a>
                </li>
              ))}
            </ul>

            {focus !== 'news' && newsList.length > SECTION_INITIAL_LIMIT && (
              <div className="px-4 sm:px-5 py-2.5 bg-[#F8FAFC] border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setShowAllNews((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#0B63CE] hover:underline cursor-pointer"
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
          <div className="bg-white border border-[#CBD5E1] rounded-xl shadow-xs overflow-hidden flex flex-col h-full">
            <div className="bg-[#14532D] text-white px-4 py-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold">
                सरकारी योजना
              </h2>
            </div>

            <ul className="py-2 flex-1 bg-white">
              {visibleYojanas.map((yojana) => (
                <li key={yojana.id}>
                  <a
                    href={`/${yojana.id}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenVacancy(yojana.id);
                    }}
                    className="block px-4 sm:px-5 py-2.5 text-[15px] sm:text-[16px] font-medium text-[#0B63CE] hover:bg-[#EFF6FF] hover:text-[#084298] hover:underline leading-snug transition-colors cursor-pointer"
                  >
                    {yojana.shortTitle}
                  </a>
                </li>
              ))}
            </ul>

            {focus !== 'yojana' && yojanaList.length > SECTION_INITIAL_LIMIT && (
              <div className="px-4 sm:px-5 py-2.5 bg-[#F8FAFC] border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setShowAllYojana((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#0B63CE] hover:underline cursor-pointer"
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
          <div className="bg-white border border-[#CBD5E1] rounded-xl shadow-xs overflow-hidden flex flex-col h-full">
            <div className="bg-[#9A3412] text-white px-4 py-2.5">
              <h2 className="font-display text-lg sm:text-xl font-bold">
                छात्रवृत्ति
              </h2>
            </div>

            <ul className="py-2 flex-1 bg-white">
              {visibleScholarships.map((item) => (
                <li key={item.id}>
                  <a
                    href={`/${item.id}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenVacancy(item.id);
                    }}
                    className="block px-4 sm:px-5 py-2.5 text-[15px] sm:text-[16px] font-medium text-[#0B63CE] hover:bg-[#EFF6FF] hover:text-[#084298] hover:underline leading-snug transition-colors cursor-pointer"
                  >
                    {item.shortTitle}
                  </a>
                </li>
              ))}
            </ul>

            {focus !== 'scholarship' && scholarshipList.length > SECTION_INITIAL_LIMIT && (
              <div className="px-4 sm:px-5 py-2.5 bg-[#F8FAFC] border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setShowAllScholarship((prev) => !prev)}
                  className="inline-flex items-center gap-1 text-sm font-bold text-[#0B63CE] hover:underline cursor-pointer"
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
