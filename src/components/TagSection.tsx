import { ArrowLeft, ArrowRight, Tag } from 'lucide-react';
import { VacancyRecord } from '../types/vacancy';
import { getPopularTags, getVacancyTags, matchesVacancyTag } from '../utils/tags';
import {
  CATEGORY_BLOG_LABELS,
  getCategoryDateLabel,
  getPostExcerpt,
  sortPostsByDateDesc,
} from '../utils/blog';
import { EditorialCoverImage } from './EditorialCoverImage';

interface TagResultsViewProps {
  tag: string;
  vacancies: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  onSelectTag: (tag: string) => void;
  onClearTag: () => void;
}

export function TagResultsView({
  tag,
  vacancies,
  onOpenVacancy,
  onSelectTag,
  onClearTag,
}: TagResultsViewProps) {
  const matches = sortPostsByDateDesc(vacancies.filter((v) => matchesVacancyTag(v, tag)));
  const suggestedTags = getPopularTags(vacancies, 14);

  return (
    <section
      aria-labelledby="tag-archive-heading"
      className="max-w-[1400px] mx-auto px-3 sm:px-6 py-6 sm:py-8 space-y-6"
    >
      <div className="bg-white border border-[#E5E0D8] rounded-md p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-[#57534E]">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                onClearTag();
              }}
              className="hover:text-[#1E3A8A] hover:underline font-medium cursor-pointer"
            >
              Home
            </a>
            <span aria-hidden="true">/</span>
            <span>Topic</span>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#1E3A8A]">#{tag}</span>
          </div>
          <h1
            id="tag-archive-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1C1917] flex items-center gap-2.5"
          >
            <Tag className="w-5 h-5 text-[#9B1C1C] shrink-0" aria-hidden="true" />
            <span>
              #{tag}{' '}
              <span className="text-sm sm:text-base font-medium text-[#57534E]">
                ({matches.length} {matches.length === 1 ? 'Article' : 'Articles'})
              </span>
            </span>
          </h1>
        </div>

        <button
          type="button"
          onClick={onClearTag}
          className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-md border border-[#D6D0C4] bg-[#FAF8F5] hover:border-[#1E3A8A] hover:text-[#1E3A8A] text-[#1C1917] text-xs sm:text-sm font-semibold px-3.5 py-2 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Blog</span>
        </button>
      </div>

      {matches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((item) => {
            const itemTags = getVacancyTags(item);
            return (
              <article
                key={item.id}
                className="group bg-white border border-[#E5E0D8] hover:border-[#1E3A8A] rounded-md overflow-hidden flex flex-col justify-between transition-colors"
              >
                <div>
                  <a
                    href={`/${item.id}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenVacancy(item.id);
                    }}
                    className="block cursor-pointer"
                    tabIndex={-1}
                  >
                    <EditorialCoverImage
                      vacancy={item}
                      aspectClass="aspect-[16/9]"
                      className="[&_div]:rounded-none [&_div]:border-0 [&_div]:border-b [&_div]:border-[#E5E0D8]"
                    />
                  </a>

                  <div className="p-4 sm:p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#57534E]">
                      <span className="font-semibold text-[#9B1C1C]">
                        {CATEGORY_BLOG_LABELS[item.category]}
                      </span>
                    </div>

                    <h2 className="font-display text-base sm:text-lg font-bold leading-snug [text-wrap:balance]">
                      <a
                        href={`/${item.id}/`}
                        onClick={(e) => {
                          e.preventDefault();
                          onOpenVacancy(item.id);
                        }}
                        className="text-[#1C1917] group-hover:text-[#1E3A8A] transition-colors cursor-pointer"
                      >
                        {item.title}
                      </a>
                    </h2>

                    <p className="text-xs sm:text-sm text-[#44403C] line-clamp-2 leading-relaxed">
                      {getPostExcerpt(item)}
                    </p>

                    <div className="text-xs text-[#57534E] tabular-nums">
                      <strong className="text-[#1C1917]">{item.totalPosts}</strong>
                      <span aria-hidden="true"> · </span>
                      <span>
                        {getCategoryDateLabel(item.category)}: {item.lastDate}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-4 sm:px-5 py-3 bg-[#FAF8F5] border-t border-[#EFECE6] flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap gap-x-2.5 gap-y-1">
                    {itemTags.slice(0, 3).map((t) => {
                      const isCurrent = t.toLowerCase() === tag.trim().toLowerCase();
                      return (
                        <button
                          key={t}
                          type="button"
                          onClick={() => onSelectTag(t)}
                          className={`whitespace-nowrap cursor-pointer transition-colors ${
                            isCurrent
                              ? 'text-[#1E3A8A] font-bold underline'
                              : 'text-[#57534E] hover:text-[#1E3A8A] hover:underline'
                          }`}
                        >
                          #{t}
                        </button>
                      );
                    })}
                  </div>

                  <a
                    href={`/${item.id}/`}
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenVacancy(item.id);
                    }}
                    className="inline-flex items-center gap-1 font-bold text-[#1E3A8A] hover:underline whitespace-nowrap cursor-pointer shrink-0"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-[#E5E0D8] rounded-md p-8 text-center space-y-4">
          <p className="text-sm sm:text-base text-[#44403C]">
            No articles found for topic <strong>#{tag}</strong>. Explore popular topics below:
          </p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs sm:text-sm">
            {suggestedTags.map(({ tag: suggested }) => (
              <button
                key={suggested}
                type="button"
                onClick={() => onSelectTag(suggested)}
                className="text-[#1E3A8A] hover:underline font-medium cursor-pointer"
              >
                #{suggested}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
