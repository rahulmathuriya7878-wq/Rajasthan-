import { ArrowRight, Tag } from 'lucide-react';
import { VacancyRecord } from '../types/vacancy';
import { getVacancyTags } from '../utils/tags';
import { getVacancyFaqs } from '../utils/faqs';
import { getRelatedPostsForArticle } from '../utils/relatedPosts';
import { getPostExcerpt, getVisibleImportantLinks } from '../utils/blog';
import { AdSenseUnit } from './AdSenseUnit';
import { EditorialCoverImage } from './EditorialCoverImage';
import { BlogSidebar } from './BlogSidebar';
import { SocialJoinStrip } from './SocialJoinStrip';
import { PostShareBar } from './PostShareBar';
import type { NavSectionId } from './Navbar';
import type { NotifyStatus } from './NotificationPrompt';

interface NewsBlogArticleViewProps {
  article: VacancyRecord;
  allNewsArticles: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  onSelectTag?: (tag: string) => void;
  onSelectCategory?: (section: NavSectionId) => void;
  notifyStatus?: NotifyStatus;
  onOpenNotifyPrompt?: () => void;
}

export function NewsBlogArticleView({
  article,
  allNewsArticles,
  onOpenVacancy,
  onSelectTag,
  onSelectCategory,
  notifyStatus,
  onOpenNotifyPrompt,
}: NewsBlogArticleViewProps) {
  const meta = article.newsMeta;
  const articleTags = getVacancyTags(article);
  const relatedNews = getRelatedPostsForArticle(article, allNewsArticles, 4);
  const faqs = getVacancyFaqs(article);

  return (
    <div lang="hi" className="bg-[#FAF9F6] border-b border-[#E5E0D8]">
      <div className="w-full px-2 sm:px-3 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
          {/* LEFT 8-COL HINDI NEWS BLOG ARTICLE */}
          <main className="lg:col-span-8 min-w-0 space-y-5">
            <article className="bg-white border border-[#E5E0D8] rounded-md p-3.5 sm:p-6 space-y-7 text-[17px] text-[#1F2937] leading-[1.78]">
              {/* Unboxed Dateline, Headline & Cover Image */}
              <header className="space-y-4 pb-6 border-b border-[#E5E0D8]">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                  <span className="font-semibold text-[#1E3A8A]">Latest News</span>
                  <span aria-hidden="true">·</span>
                  <span>{article.department}</span>
                  <span aria-hidden="true">·</span>
                  <span>लेखक: {meta?.author || 'राज'}</span>
                </div>

                <h1 className="font-display text-2xl sm:text-[32px] font-bold text-[#1C1917] leading-snug [text-wrap:balance]">
                  {article.title}
                </h1>

                <p className="text-[17px] text-[#44403C] leading-[1.75]">
                  {meta?.excerpt || article.shortInfo}
                </p>

                <EditorialCoverImage
                  vacancy={article}
                  aspectClass="aspect-[16/9]"
                  showCaption={true}
                  priority={true}
                  className="pt-1"
                />

                <PostShareBar
                  title={article.title}
                  vacancyId={article.id}
                  totalPosts={article.totalPosts}
                  lastDate={article.lastDate}
                  lang="hi"
                  className="pt-1"
                />
              </header>

              <AdSenseUnit
                slotId={import.meta.env.VITE_ADSENSE_SLOT_POST_TOP}
                className="!px-0"
              />

              {/* Key Highlights Summary Box (Hairline bordered) */}
              {meta?.highlights && meta.highlights.length > 0 && (
                <section
                  aria-labelledby="news-highlights-heading"
                  className="p-5 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] space-y-3"
                >
                  <h2
                    id="news-highlights-heading"
                    className="font-display text-lg sm:text-xl font-bold text-[#1C1917]"
                  >
                    खबर के मुख्य बिंदु (Key Highlights)
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-[17px] leading-[1.75] text-[#1F2937]">
                    {meta.highlights.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Narrative Hindi Blog Sections */}
              {meta?.sections && meta.sections.length > 0 ? (
                meta.sections.map((sec, idx) => (
                  <section key={idx} className="space-y-3.5">
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]">
                      {sec.heading}
                    </h2>
                    {sec.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </section>
                ))
              ) : (
                <section className="space-y-4">
                  <p>{article.shortInfo}</p>
                </section>
              )}

              {/* Editorial Pull-Quote / Key Takeaway */}
              {meta?.keyTakeaway && (
                <blockquote className="py-4 border-y border-[#D6D0C4]">
                  <p className="font-display text-[17px] italic text-[#1C1917] leading-relaxed">
                    “{meta.keyTakeaway}”
                  </p>
                </blockquote>
              )}

              {/* Structured Summary Table */}
              {article.vacancyDetails.length > 0 && (
                <section aria-labelledby="news-table-heading" className="space-y-3">
                  <h2
                    id="news-table-heading"
                    className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                  >
                    मुख्य विवरण तालिका
                  </h2>
                  <div className="overflow-x-auto border border-[#D6D0C4] rounded-md">
                    <table className="w-full min-w-[460px] text-[16px] sm:text-[17px] border-collapse text-left">
                      <thead>
                        <tr className="bg-[#FAF8F5] border-b border-[#D6D0C4] text-[#1C1917]">
                          <th className="py-2.5 px-4 font-bold border-r border-[#E5E0D8]">
                            विवरण / पद
                          </th>
                          <th className="py-2.5 px-4 font-bold border-r border-[#E5E0D8]">
                            संख्या / मानक
                          </th>
                          <th className="py-2.5 px-4 font-bold">योग्यता / प्रमुख शर्त</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E0D8]">
                        {article.vacancyDetails.map((row) => (
                          <tr key={row.postName}>
                            <td className="py-2.5 px-4 font-medium border-r border-[#E5E0D8]">
                              {row.postName}
                            </td>
                            <td className="py-2.5 px-4 font-semibold text-[#1C1917] tabular-nums border-r border-[#E5E0D8]">
                              {row.totalPosts}
                            </td>
                            <td className="py-2.5 px-4 text-[#44403C]">{row.eligibility}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* Step-by-Step Guide / Checklist */}
              {article.howToApply.length > 0 && (
                <section aria-labelledby="news-steps-heading" className="space-y-3">
                  <h2
                    id="news-steps-heading"
                    className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                  >
                    अभ्यर्थियों के लिए जरूरी कदम
                  </h2>
                  <ol className="list-decimal pl-5 space-y-2.5 text-[17px] leading-relaxed">
                    {article.howToApply.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </section>
              )}

              {/* Important Dates & Official Links */}
              <section aria-labelledby="news-links-heading" className="space-y-3">
                <h2
                  id="news-links-heading"
                  className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                >
                  महत्वपूर्ण तिथियाँ एवं आधिकारिक लिंक
                </h2>

                {(article.importantDates.length > 0 ||
                  getVisibleImportantLinks(article).length > 0) && (
                  <div className="overflow-x-auto border border-[#D6D0C4] rounded-md">
                    <table className="w-full min-w-[460px] text-[16px] sm:text-[17px] border-collapse text-left">
                      <thead>
                        <tr className="bg-[#FAF8F5] border-b border-[#D6D0C4] text-[#1C1917]">
                          <th className="py-2.5 px-4 font-bold w-[42%] sm:w-[38%] border-r border-[#E5E0D8]">
                            महत्वपूर्ण विवरण
                          </th>
                          <th className="py-2.5 px-4 font-bold">तिथि / आधिकारिक लिंक</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E0D8]">
                        {article.importantDates.map((d) => (
                          <tr key={d.label} className="bg-white">
                            <th className="py-3 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8] align-middle">
                              {d.label}
                            </th>
                            <td
                              className={`py-3 px-4 align-middle tabular-nums ${
                                d.highlight ? 'font-semibold text-[#1C1917]' : 'text-[#292524]'
                              }`}
                            >
                              {d.value}
                            </td>
                          </tr>
                        ))}

                        {getVisibleImportantLinks(article).map((link) => (
                          <tr key={link.label} className="bg-white">
                            <th className="py-3 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8] align-middle">
                              {link.label}
                            </th>
                            <td className="py-3 px-4 align-middle">
                              <a
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md bg-[#1E3A8A] hover:bg-[#1C1917] text-white font-bold text-sm whitespace-nowrap transition-colors"
                              >
                                <span>{link.actionLabel || 'Click Here'}</span>
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>

              {/* Hindi FAQs */}
              <section aria-labelledby="news-faq-heading" className="space-y-3">
                <h2
                  id="news-faq-heading"
                  className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                >
                  अक्सर पूछे जाने वाले प्रश्न (FAQ)
                </h2>
                <div className="divide-y divide-[#E5E0D8] border border-[#E5E0D8] rounded-md">
                  {faqs.map((faq, idx) => (
                    <div key={idx} className="p-4 space-y-1.5">
                      <h3 className="text-[17px] font-bold text-[#1C1917]">
                        प्रश्न {idx + 1}: {faq.question}
                      </h3>
                      <p className="text-[17px] text-[#44403C] leading-relaxed">
                        <strong>उत्तर:</strong> {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </article>

            {/* Unboxed Topics Bar */}
            {articleTags.length > 0 && (
              <section
                aria-label="समाचार टैग्स"
                className="bg-white border border-[#E5E0D8] rounded-md p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#1C1917]">
                    <Tag className="w-4 h-4 text-[#1E3A8A]" aria-hidden="true" />
                    <span>टैग्स :</span>
                  </span>
                  {articleTags.map((tag) => (
                    <a
                      key={tag}
                      href={`/?tag=${encodeURIComponent(tag)}`}
                      rel="nofollow"
                      onClick={(e) => {
                        e.preventDefault();
                        onSelectTag?.(tag);
                      }}
                      className="text-[#44403C] hover:text-[#1E3A8A] hover:underline font-medium whitespace-nowrap cursor-pointer"
                    >
                      #{tag}
                    </a>
                  ))}
                </div>
              </section>
            )}

            {/* Related News Blog Cards */}
            {relatedNews.length > 0 && (
              <section aria-labelledby="related-news-heading" className="space-y-4">
                <h2
                  id="related-news-heading"
                  className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                >
                  संबंधित ताज़ा समाचार (Related News)
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedNews.map((item) => (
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
                        <div className="p-4 space-y-2">
                          <div className="text-xs text-[#57534E]">
                            <span className="font-semibold text-[#1E3A8A]">Latest News</span> ·{' '}
                            <span className="tabular-nums">{item.postDate}</span>
                          </div>
                          <h3 className="font-display text-base font-bold text-[#1C1917] leading-snug">
                            <a
                              href={`/${item.id}/`}
                              onClick={(e) => {
                                e.preventDefault();
                                onOpenVacancy(item.id);
                              }}
                              className="group-hover:text-[#1E3A8A] transition-colors cursor-pointer"
                            >
                              {item.title}
                            </a>
                          </h3>
                          <p className="text-xs sm:text-sm text-[#44403C] line-clamp-2 leading-relaxed">
                            {getPostExcerpt(item)}
                          </p>
                        </div>
                      </div>
                      <div className="px-4 py-2.5 bg-[#FAF8F5] border-t border-[#EFECE6] flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#1C1917] truncate">
                          {item.department}
                        </span>
                        <a
                          href={`/${item.id}/`}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenVacancy(item.id);
                          }}
                          className="inline-flex items-center gap-1 font-bold text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>पूरा लेख पढ़ें</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            <div className="bg-white border border-[#E5E0D8] rounded-md p-5 space-y-4">
              <p className="text-sm text-[#1C1917] font-bold">
                राजस्थान भर्ती समाचार और Latest News सबसे पहले मोबाइल पर पाएं:
              </p>
              <SocialJoinStrip lang="hi" variant="banner" />
              <AdSenseUnit
                slotId={import.meta.env.VITE_ADSENSE_SLOT_POST_BOTTOM}
                className="!px-0"
              />
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                <strong>अस्वीकरण (Disclaimer):</strong> यह समाचार लेख राजस्थान की प्रमुख भर्ती संस्थाओं और आधिकारिक सूचनाओं के आधार पर अभ्यर्थियों के मार्गदर्शन हेतु प्रकाशित किया गया है। किसी भी भर्ती या परीक्षा से संबंधित अंतिम निर्णय हेतु संबंधित बोर्ड की आधिकारिक वेबसाइट अवश्य देखें।
              </p>
            </div>
          </main>

          {/* RIGHT 4-COL STICKY BLOG SIDEBAR */}
          <div className="lg:col-span-4 lg:sticky lg:top-[72px]">
            <BlogSidebar
              allPosts={allNewsArticles}
              currentPostId={article.id}
              onOpenVacancy={onOpenVacancy}
              onSelectCategory={onSelectCategory}
              onSelectTag={onSelectTag}
              notifyStatus={notifyStatus}
              onOpenNotifyPrompt={onOpenNotifyPrompt}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
