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

interface YojanaBlogArticleViewProps {
  article: VacancyRecord;
  allYojanaArticles: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  onSelectTag?: (tag: string) => void;
  onSelectCategory?: (section: NavSectionId) => void;
  notifyStatus?: NotifyStatus;
  onOpenNotifyPrompt?: () => void;
}

export function YojanaBlogArticleView({
  article,
  allYojanaArticles,
  onOpenVacancy,
  onSelectTag,
  onSelectCategory,
  notifyStatus,
  onOpenNotifyPrompt,
}: YojanaBlogArticleViewProps) {
  const meta = article.blogMeta;
  const articleTags = getVacancyTags(article);
  const relatedYojanas = getRelatedPostsForArticle(article, allYojanaArticles, 4);
  const faqs = getVacancyFaqs(article);

  const isScholarship = article.category === 'scholarship';
  const badgeText = isScholarship ? 'छात्रवृत्ति' : 'Sarkari Yojana';
  const accentTextClass = isScholarship ? 'text-[#9A3412]' : 'text-[#14532D]';
  const accentHoverTextClass = isScholarship
    ? 'hover:text-[#9A3412]'
    : 'hover:text-[#14532D]';
  const accentGroupHoverTextClass = isScholarship
    ? 'group-hover:text-[#9A3412]'
    : 'group-hover:text-[#14532D]';
  const accentHoverBorderClass = isScholarship
    ? 'hover:border-[#9A3412]'
    : 'hover:border-[#14532D]';
  const accentBtnClass = isScholarship
    ? 'bg-[#9A3412] hover:bg-[#1C1917]'
    : 'bg-[#14532D] hover:bg-[#1C1917]';

  return (
    <div lang="hi" className="bg-[#FAF9F6] border-b border-[#E5E0D8]">
      <div className="w-full px-2 sm:px-3 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
          {/* LEFT 8-COL HINDI BLOG ARTICLE */}
          <main className="lg:col-span-8 min-w-0 space-y-5">
            <article className="bg-white border border-[#E5E0D8] rounded-md p-3.5 sm:p-6 space-y-7 text-[17px] text-[#1F2937] leading-[1.78]">
              {/* Unboxed Metadata, Headline & Cover Image */}
              <header className="space-y-4 pb-6 border-b border-[#E5E0D8]">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                  <span className={`font-semibold ${accentTextClass}`}>{badgeText}</span>
                  <span aria-hidden="true">·</span>
                  <span>{meta?.departmentHindi || article.department}</span>
                  <span aria-hidden="true">·</span>
                  <span>लेखक: {meta?.author || 'राजस्थान वैकेंसी संपादकीय टीम'}</span>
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

              {/* Intro Paragraphs */}
              <section className="space-y-4">
                {(meta?.introParagraphs && meta.introParagraphs.length > 0
                  ? meta.introParagraphs
                  : [article.shortInfo]
                ).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </section>

              {/* Quick Overview Table */}
              <section aria-labelledby="yojana-overview-heading" className="space-y-3">
                <h2
                  id="yojana-overview-heading"
                  className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                >
                  {isScholarship
                    ? 'छात्रवृत्ति का संक्षिप्त विवरण (Overview)'
                    : 'योजना का संक्षिप्त विवरण (Overview)'}
                </h2>
                <div className="overflow-x-auto border border-[#D6D0C4] rounded-md">
                  <table className="w-full min-w-[460px] text-[16px] sm:text-[17px] border-collapse text-left">
                    <tbody className="divide-y divide-[#E5E0D8]">
                      <tr>
                        <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] w-[38%] sm:w-[34%] border-r border-[#E5E0D8]">
                          {isScholarship ? 'छात्रवृत्ति का नाम' : 'योजना का नाम'}
                        </th>
                        <td className="py-2.5 px-4 text-[#1C1917] font-bold">
                          {article.shortTitle}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                          संचालन विभाग
                        </th>
                        <td className="py-2.5 px-4 text-[#292524]">
                          {meta?.departmentHindi || 'राजस्थान सरकार'}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                          लाभार्थी वर्ग
                        </th>
                        <td className="py-2.5 px-4 text-[#292524]">
                          {meta?.beneficiaryHindi || 'राजस्थान के पात्र नागरिक'}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                          प्रमुख लाभ राशि
                        </th>
                        <td className={`py-2.5 px-4 font-semibold ${accentTextClass} tabular-nums`}>
                          {meta?.benefitSummary || article.totalPosts}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                          आवेदन माध्यम
                        </th>
                        <td className="py-2.5 px-4 text-[#292524]">
                          {meta?.applyModeHindi || 'ऑनलाइन (SSO पोर्टल)'}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                          वर्तमान स्थिति / अंतिम तिथि
                        </th>
                        <td className="py-2.5 px-4 font-semibold text-[#1C1917]">
                          {meta?.statusHindi || article.lastDate}
                        </td>
                      </tr>
                      <tr>
                        <th className="py-2.5 px-4 bg-[#FAF8F5] font-semibold text-[#1C1917] border-r border-[#E5E0D8]">
                          आवेदन शुल्क
                        </th>
                        <td className="py-2.5 px-4 text-[#292524]">
                          {(article.applicationFee ?? []).length > 0
                            ? (article.applicationFee ?? [])
                                .map((f) => `${f.category}: ${f.amount}`)
                                .join(' · ')
                            : 'निःशुल्क / लागू नहीं'}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Key Benefits */}
              {meta?.keyBenefits && meta.keyBenefits.length > 0 && (
                <section aria-labelledby="yojana-benefits-heading" className="space-y-3">
                  <h2
                    id="yojana-benefits-heading"
                    className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                  >
                    {isScholarship
                      ? 'छात्रवृत्ति के मुख्य लाभ एवं विशेषताएँ'
                      : 'योजना के मुख्य लाभ एवं विशेषताएँ'}
                  </h2>
                  <ul className="list-disc pl-5 space-y-2 text-[17px] leading-relaxed">
                    {meta.keyBenefits.map((benefit, idx) => (
                      <li key={idx}>{benefit}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Category / Installment Breakdown Table */}
              {article.vacancyDetails.length > 0 && (
                <section aria-labelledby="yojana-breakdown-heading" className="space-y-3">
                  <h2
                    id="yojana-breakdown-heading"
                    className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                  >
                    श्रेणीवार सहायता राशि एवं शर्तें
                  </h2>
                  <div className="overflow-x-auto border border-[#D6D0C4] rounded-md">
                    <table className="w-full min-w-[460px] text-[16px] sm:text-[17px] border-collapse text-left">
                      <thead>
                        <tr className="bg-[#FAF8F5] border-b border-[#D6D0C4] text-[#1C1917]">
                          <th className="py-2.5 px-4 font-bold border-r border-[#E5E0D8]">
                            श्रेणी / चरण
                          </th>
                          <th className="py-2.5 px-4 font-bold border-r border-[#E5E0D8]">
                            लाभ / राशि
                          </th>
                          <th className="py-2.5 px-4 font-bold">प्रमुख शर्त</th>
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

              {/* Eligibility & Required Documents */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-1">
                {meta?.eligibilityHindi && meta.eligibilityHindi.length > 0 && (
                  <section
                    aria-labelledby="yojana-eligibility-heading"
                    className="p-5 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] space-y-3"
                  >
                    <h2
                      id="yojana-eligibility-heading"
                      className="font-display text-lg font-bold text-[#1C1917]"
                    >
                      पात्रता मानदंड (Eligibility)
                    </h2>
                    <ul className="list-disc pl-5 space-y-2 text-[16px] leading-[1.7] text-[#1F2937]">
                      {meta.eligibilityHindi.map((item, idx) => (
                        <li key={idx}>{item}</li>
                      ))}
                    </ul>
                  </section>
                )}

                {meta?.documentsRequired && meta.documentsRequired.length > 0 && (
                  <section
                    aria-labelledby="yojana-docs-heading"
                    className="p-5 rounded-md bg-[#FAF8F5] border border-[#E5E0D8] space-y-3"
                  >
                    <h2
                      id="yojana-docs-heading"
                      className="font-display text-lg font-bold text-[#1C1917]"
                    >
                      आवश्यक दस्तावेज़ (Documents)
                    </h2>
                    <ul className="list-disc pl-5 space-y-2 text-[16px] leading-[1.7] text-[#1F2937]">
                      {meta.documentsRequired.map((doc, idx) => (
                        <li key={idx}>{doc}</li>
                      ))}
                    </ul>
                  </section>
                )}
              </div>

              {/* Step-by-Step How to Apply */}
              <section aria-labelledby="yojana-apply-heading" className="space-y-3">
                <h2
                  id="yojana-apply-heading"
                  className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                >
                  ऑनलाइन आवेदन कैसे करें? (चरणबद्ध प्रक्रिया)
                </h2>
                <ol className="list-decimal pl-5 space-y-2.5 text-[17px] leading-relaxed">
                  {article.howToApply.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </section>

              {/* Important Dates & Official Links */}
              <section aria-labelledby="yojana-links-heading" className="space-y-3">
                <h2
                  id="yojana-links-heading"
                  className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                >
                  महत्वपूर्ण तिथियाँ एवं आधिकारिक लिंक
                </h2>

                {(article.importantDates.length > 0 || article.importantLinks.length > 0) && (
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
                                className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-md ${accentBtnClass} text-white font-bold text-sm whitespace-nowrap transition-colors`}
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
              <section aria-labelledby="yojana-faq-heading" className="space-y-3">
                <h2
                  id="yojana-faq-heading"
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

            {/* Author Card + Topics + Social + Related Blog Cards */}
            {articleTags.length > 0 && (
              <section
                aria-label="लेख टैग्स"
                className="bg-white border border-[#E5E0D8] rounded-md p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#1C1917]">
                    <Tag className={`w-4 h-4 ${accentTextClass}`} aria-hidden="true" />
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
                      className={`text-[#44403C] ${accentHoverTextClass} hover:underline font-medium whitespace-nowrap cursor-pointer`}
                    >
                      #{tag}
                    </a>
                  ))}
                </div>
              </section>
            )}

            {relatedYojanas.length > 0 && (
              <section aria-labelledby="related-yojana-heading" className="space-y-4">
                <h2
                  id="related-yojana-heading"
                  className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                >
                  {isScholarship
                    ? 'संबंधित छात्रवृत्तियाँ (Related Articles)'
                    : 'संबंधित सरकारी योजनाएँ (Related Articles)'}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {relatedYojanas.map((item) => (
                    <article
                      key={item.id}
                      className={`group bg-white border border-[#E5E0D8] ${accentHoverBorderClass} rounded-md overflow-hidden flex flex-col justify-between transition-colors`}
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
                            <span className={`font-semibold ${accentTextClass}`}>{badgeText}</span> ·{' '}
                            <span className="tabular-nums">{item.postDate}</span>
                          </div>
                          <h3 className="font-display text-base sm:text-lg font-bold text-[#1C1917] leading-snug">
                            <a
                              href={`/${item.id}/`}
                              onClick={(e) => {
                                e.preventDefault();
                                onOpenVacancy(item.id);
                              }}
                              className={`${accentGroupHoverTextClass} transition-colors cursor-pointer`}
                            >
                              {item.shortTitle}
                            </a>
                          </h3>
                          <p className="text-xs sm:text-sm text-[#44403C] line-clamp-2 leading-relaxed">
                            {getPostExcerpt(item)}
                          </p>
                        </div>
                      </div>
                      <div className="px-4 py-2.5 bg-[#FAF8F5] border-t border-[#EFECE6] flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#1C1917] truncate">
                          {item.blogMeta?.benefitSummary || item.totalPosts}
                        </span>
                        <a
                          href={`/${item.id}/`}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenVacancy(item.id);
                          }}
                          className={`inline-flex items-center gap-1 font-bold ${accentTextClass} hover:underline whitespace-nowrap shrink-0 cursor-pointer`}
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
                सरकारी योजनाओं, छात्रवृत्ति और Latest News सीधे मोबाइल पर पाएं:
              </p>
              <SocialJoinStrip lang="hi" variant="banner" />
              <AdSenseUnit
                slotId={import.meta.env.VITE_ADSENSE_SLOT_POST_BOTTOM}
                className="!px-0"
              />
              <p className="text-xs sm:text-sm text-[#57534E] leading-relaxed">
                <strong>अस्वीकरण (Disclaimer):</strong> यह लेख राजस्थान सरकार की आधिकारिक योजना सूचनाओं के आधार पर जन-जागरूकता हेतु प्रकाशित किया गया है। ऑनलाइन आवेदन करने से पूर्व संबंधित विभाग की आधिकारिक वेबसाइट या ई-मित्र केंद्र पर नवीनतम दिशानिर्देश अवश्य जांच लें।
              </p>
            </div>
          </main>

          {/* RIGHT 4-COL STICKY BLOG SIDEBAR */}
          <div className="lg:col-span-4 lg:sticky lg:top-[72px]">
            <BlogSidebar
              allPosts={allYojanaArticles}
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
