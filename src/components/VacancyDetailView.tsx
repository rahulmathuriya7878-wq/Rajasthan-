import { ArrowRight, Tag } from 'lucide-react';
import { VacancyRecord } from '../types/vacancy';
import { getVacancyTags } from '../utils/tags';
import { getVacancyFaqs } from '../utils/faqs';
import {
  CATEGORY_BLOG_LABELS,
  getPostExcerpt,
  getVisibleImportantLinks,
} from '../utils/blog';
import { AdSenseUnit } from './AdSenseUnit';
import { EditorialCoverImage } from './EditorialCoverImage';
import { BlogSidebar } from './BlogSidebar';
import { YojanaBlogArticleView } from './YojanaBlogArticleView';
import { NewsBlogArticleView } from './NewsBlogArticleView';
import { PostShareBar } from './PostShareBar';
import type { NavSectionId } from './Navbar';
import type { NotifyStatus } from './NotificationPrompt';
import {
  SocialJoinStrip,
  TELEGRAM_CHANNEL_URL,
  TelegramIcon,
  WHATSAPP_CHANNEL_URL,
  WhatsAppIcon,
} from './SocialJoinStrip';

interface VacancyDetailViewProps {
  vacancy: VacancyRecord;
  relatedVacancies: VacancyRecord[];
  latestVacancies: VacancyRecord[];
  onOpenVacancy: (id: string) => void;
  onSelectTag?: (tag: string) => void;
  onSelectCategory?: (section: NavSectionId) => void;
  notifyStatus?: NotifyStatus;
  onOpenNotifyPrompt?: () => void;
}

export function VacancyDetailView({
  vacancy,
  relatedVacancies,
  latestVacancies,
  onOpenVacancy,
  onSelectTag,
  onSelectCategory,
  notifyStatus,
  onOpenNotifyPrompt,
}: VacancyDetailViewProps) {
  if (vacancy.category === 'yojana' || vacancy.category === 'scholarship') {
    return (
      <YojanaBlogArticleView
        article={vacancy}
        allYojanaArticles={latestVacancies}
        onOpenVacancy={onOpenVacancy}
        onSelectTag={onSelectTag}
        onSelectCategory={onSelectCategory}
        notifyStatus={notifyStatus}
        onOpenNotifyPrompt={onOpenNotifyPrompt}
      />
    );
  }

  if (vacancy.category === 'news') {
    return (
      <NewsBlogArticleView
        article={vacancy}
        allNewsArticles={latestVacancies}
        onOpenVacancy={onOpenVacancy}
        onSelectTag={onSelectTag}
        onSelectCategory={onSelectCategory}
        notifyStatus={notifyStatus}
        onOpenNotifyPrompt={onOpenNotifyPrompt}
      />
    );
  }

  const postTags = getVacancyTags(vacancy);
  const displayFaqs = getVacancyFaqs(vacancy);

  const isResult = vacancy.category === 'result';
  const isAdmitCard = vacancy.category === 'admit-card';
  const isAnswerKey = vacancy.category === 'answer-key';
  const isSyllabus = vacancy.category === 'syllabus';
  const isAdmission = vacancy.category === 'admission';
  const isNonRecruitmentCore = isResult || isAdmitCard || isAnswerKey || isSyllabus;

  const resultMeta = isResult ? vacancy.resultMeta : undefined;
  const admitCardMeta = isAdmitCard ? vacancy.admitCardMeta : undefined;
  const answerKeyMeta = isAnswerKey ? vacancy.answerKeyMeta : undefined;
  const syllabusMeta = isSyllabus ? vacancy.syllabusMeta : undefined;
  const admissionMeta = isAdmission ? vacancy.admissionMeta : undefined;

  const applicationFee = vacancy.applicationFee ?? [];
  const ageLimit = vacancy.ageLimit;

  const showAgeSection =
    !isResult &&
    !isAnswerKey &&
    !isSyllabus &&
    Boolean(ageLimit && !/^n\/?a$/i.test(ageLimit.relaxationNote.trim()));

  const bottomLatest = latestVacancies.filter((v) => v.id !== vacancy.id).slice(0, 4);
  const bottomRelated = relatedVacancies.length > 0 ? relatedVacancies : bottomLatest;

  const topTitleLabel = isResult
    ? 'Name of Result :'
    : isAdmitCard
      ? 'Exam / Admit Card :'
      : isAnswerKey
        ? 'Exam Answer Key :'
        : isSyllabus
          ? 'Exam Syllabus :'
          : isAdmission
            ? 'Admission / Service :'
            : 'Name of Post :';

  const topDateLabel = 'Post Date / Update :';
  const topInfoLabel = 'Short Information :';

  const boxHeaderTitle =
    isNonRecruitmentCore || isAdmission
      ? `${vacancy.shortTitle} — ${vacancy.totalPosts}`
      : `${vacancy.shortTitle} (${vacancy.totalPosts} Posts)`;

  const boxHeaderSubtitle = isResult
    ? `${vacancy.title} : Result Details`
    : isAdmitCard
      ? `${vacancy.title} : Admit Card & Exam Guidelines`
      : isAnswerKey
        ? `${vacancy.title} : Master Key & Objection Details`
        : isSyllabus
          ? `${vacancy.title} : Syllabus & Exam Pattern`
          : isAdmission
            ? `${vacancy.title} : Admission & Portal Details`
            : `${vacancy.title} : Short Details of Notification`;

  const datesHeading = isResult
    ? 'Important Dates'
    : isAdmitCard
      ? 'Important Exam & Admit Card Dates'
      : isAnswerKey
        ? 'Important Answer Key & Objection Dates'
        : isSyllabus
          ? 'Syllabus Cycle & Exam Info'
          : isAdmission
            ? 'Important Admission Dates'
            : 'Important Dates';

  const rightShortHeading = isResult
    ? 'Result Status & Overview'
    : isAnswerKey
      ? 'Objection Fee'
      : isAdmission
        ? 'Application / Counselling Fee'
        : 'Application Fee';

  const formattedPostDate = vacancy.postDate.replace(
    /^(.+?\d{4})\s+(\d{1,2}:\d{2}\s*[AP]M)$/i,
    '$1 | $2'
  );

  const categoryLabel = CATEGORY_BLOG_LABELS[vacancy.category];

  return (
    <div className="bg-[#FAF9F6] border-b border-[#E5E0D8]">
      <div className="w-full px-2 sm:px-3 py-4 sm:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-start">
          {/* LEFT 8-COL EDITORIAL ARTICLE COLUMN */}
          <main className="lg:col-span-8 min-w-0 space-y-5">
            {/* Editorial Meta, Title & Cover Image */}
            <header className="bg-white border border-[#E5E0D8] rounded-md p-3.5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                <span className="font-semibold text-[#1E3A8A]">{categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{vacancy.department}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-[32px] font-bold text-[#1C1917] leading-[1.2] [text-wrap:balance]">
                {vacancy.title}
              </h1>

              <p className="text-[15px] sm:text-base text-[#44403C] leading-relaxed">
                {getPostExcerpt(vacancy)}
              </p>

              <EditorialCoverImage
                vacancy={vacancy}
                aspectClass="aspect-[16/9]"
                showCaption={true}
                priority={true}
                className="pt-1"
              />

              {/* 1. TOP SUMMARY TABLE */}
              <div className="pt-2 border-t border-[#E5E0D8] overflow-x-auto">
                <table className="w-full min-w-[460px] border-collapse text-sm">
                  <tbody className="divide-y divide-[#EFECE6]">
                    <tr>
                      <th
                        scope="row"
                        className="w-[155px] sm:w-[185px] align-top text-left py-2.5 pr-4 font-semibold text-[#9B1C1C] whitespace-nowrap"
                      >
                        {topTitleLabel}
                      </th>
                      <td className="align-top py-2.5 font-semibold text-[#1C1917] leading-snug">
                        {vacancy.title}
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="w-[155px] sm:w-[185px] align-top text-left py-2.5 pr-4 font-semibold text-[#9B1C1C] whitespace-nowrap"
                      >
                        {topDateLabel}
                      </th>
                      <td className="align-top py-2.5 font-medium text-[#1C1917] tabular-nums leading-snug">
                        {formattedPostDate}
                      </td>
                    </tr>
                    <tr>
                      <th
                        scope="row"
                        className="w-[155px] sm:w-[185px] align-top text-left py-2.5 pr-4 font-semibold text-[#9B1C1C] whitespace-nowrap"
                      >
                        {topInfoLabel}
                      </th>
                      <td className="align-top py-2.5 text-[#292524] leading-relaxed">
                        {vacancy.shortInfo}{' '}
                        <span className="font-semibold text-[#1C1917]">
                          (Advt. No. {vacancy.advtNo})
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 2. COMPACT SOCIAL JOIN BAR */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <a
                  href={TELEGRAM_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 px-4 py-2.5 rounded-md bg-[#075985] hover:bg-[#0C4A6E] text-white transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <TelegramIcon className="w-5 h-5 shrink-0" />
                    <span className="font-semibold text-xs sm:text-sm truncate">
                      Join Telegram Channel
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-white text-[#075985] font-bold text-xs whitespace-nowrap shrink-0">
                    Join Now
                  </span>
                </a>

                <a
                  href={WHATSAPP_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 px-4 py-2.5 rounded-md bg-[#14532D] hover:bg-[#166534] text-white transition-colors"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span className="font-semibold text-xs sm:text-sm truncate">
                      Join WhatsApp Channel
                    </span>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-white text-[#14532D] font-bold text-xs whitespace-nowrap shrink-0">
                    Follow Now
                  </span>
                </a>
              </div>

              <PostShareBar
                title={vacancy.title}
                vacancyId={vacancy.id}
                totalPosts={vacancy.totalPosts}
                lastDate={vacancy.lastDate}
                lang="en"
              />
            </header>

            <AdSenseUnit
              slotId={import.meta.env.VITE_ADSENSE_SLOT_POST_TOP}
              className="!px-0"
            />

            {/* ==================== CLEAN EDITORIAL NOTIFICATION DATA SHEET ==================== */}
            <article className="border border-[#D6D0C4] rounded-md overflow-hidden bg-white text-[#1C1917]">
              {/* Sheet Top Branded Header */}
              <div className="px-4 py-4 text-center border-b border-[#D6D0C4] bg-[#FAF8F5]">
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#9B1C1C]">
                  {boxHeaderTitle}
                </h2>
                <p className="text-sm sm:text-base font-semibold text-[#14532D] mt-0.5">
                  {boxHeaderSubtitle}
                </p>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1E3A8A] mt-1">
                  RajasthanVacancy.Online · Official Notification Reference
                </p>
              </div>

              {/* 3. SHORT DETAILS TABLE (2 COLUMNS: Important Dates Left | Application Fee / Result Status Right) */}
              <section className="border-b border-[#D6D0C4]">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] table-fixed border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#1C1917] text-white border-b border-[#D6D0C4]">
                        <th className="w-1/2 py-2.5 px-4 text-center font-semibold text-sm sm:text-base border-r border-[#44403C]">
                          {datesHeading}
                        </th>
                        <th className="w-1/2 py-2.5 px-4 text-center font-semibold text-sm sm:text-base">
                          {rightShortHeading}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        {/* Left Column: Important Dates */}
                        <td className="w-1/2 align-top p-4 sm:px-5 border-r border-[#D6D0C4]">
                          <ul className="list-disc pl-5 space-y-1.5 text-sm">
                            {vacancy.importantDates.map((item) => (
                              <li key={item.label} className="leading-snug">
                                <span>{item.label} : </span>
                                <span
                                  className={
                                    item.yellowHighlight
                                      ? 'bg-[#FEF08A] text-[#1C1917] font-bold px-1'
                                      : item.highlight
                                        ? 'text-[#9B1C1C] font-bold'
                                        : 'font-bold text-[#1C1917]'
                                  }
                                >
                                  {item.value}
                                </span>
                              </li>
                            ))}
                            <li className="text-[#44403C]">
                              Verify official schedule on <strong>{vacancy.department}</strong> portal.
                            </li>
                          </ul>
                        </td>

                        {/* Right Column: Application Fee (Non-Result) OR Result Status Overview (Result) */}
                        <td className="w-1/2 align-top p-4 sm:px-5">
                          {isResult && resultMeta ? (
                            <ul className="list-disc pl-5 space-y-1.5 text-sm">
                              <li className="leading-snug">
                                <span>Conducting Body : </span>
                                <strong>{resultMeta.examConductingBody}</strong>
                              </li>
                              <li className="leading-snug">
                                <span>Result Status : </span>
                                <strong className="text-[#14532D]">{resultMeta.resultStatus}</strong>
                              </li>
                              <li className="leading-snug">
                                <span>Result Mode : </span>
                                <strong>{resultMeta.resultMode}</strong>
                              </li>
                              <li className="leading-snug">
                                <span>Next Stage : </span>
                                <strong className="text-[#9B1C1C]">{resultMeta.nextStage}</strong>
                              </li>
                              <li className="leading-snug">
                                <span>Details Needed : </span>
                                <span>{resultMeta.credentialsRequired.join(' / ')}</span>
                              </li>
                            </ul>
                          ) : (
                            <div className="space-y-2 text-sm">
                              <ul className="list-disc pl-5 space-y-1.5">
                                {applicationFee.length > 0 ? (
                                  applicationFee.map((fee) => (
                                    <li key={fee.category} className="leading-snug">
                                      <span>{fee.category} : </span>
                                      <strong className="text-[#9B1C1C] tabular-nums">
                                        {fee.amount}
                                      </strong>
                                    </li>
                                  ))
                                ) : (
                                  <li>
                                    <strong>No Application Fee</strong> (Check official notice)
                                  </li>
                                )}
                                {!isNonRecruitmentCore &&
                                  vacancy.paymentModes &&
                                  vacancy.paymentModes.length > 0 && (
                                    <li>
                                      <strong>Payment Mode :</strong>{' '}
                                      <span>{vacancy.paymentModes.join(', ')}</span>
                                    </li>
                                  )}
                              </ul>
                              {vacancy.feeNote && (
                                <p className="text-xs sm:text-sm text-[#44403C] pt-1.5 border-t border-dashed border-[#D6D0C4]">
                                  <strong>Note:</strong> {vacancy.feeNote}
                                </p>
                              )}
                            </div>
                          )}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 4. AGE LIMIT TABLE (Jobs / Admit Card / Admission — omitted on Result category) */}
              {showAgeSection && ageLimit && (
                <section className="border-b border-[#D6D0C4]">
                  <div className="bg-[#14532D] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                    {vacancy.shortTitle} : Age Limit Details (As On {ageLimit.asOn})
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[520px] text-sm border-collapse text-center">
                      <thead>
                        <tr className="border-b border-[#D6D0C4] bg-[#FAF8F5] font-bold">
                          <th className="py-2.5 px-3 border-r border-[#D6D0C4] w-[22%]">
                            Minimum Age
                          </th>
                          <th className="py-2.5 px-3 border-r border-[#D6D0C4] w-[22%]">
                            Maximum Age
                          </th>
                          <th className="py-2.5 px-3">Age Relaxation &amp; Rules</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td className="py-3 px-3 border-r border-[#D6D0C4] font-bold text-[#9B1C1C] tabular-nums">
                            {ageLimit.min} Years
                          </td>
                          <td className="py-3 px-3 border-r border-[#D6D0C4] font-bold text-[#9B1C1C] tabular-nums">
                            {ageLimit.max} Years
                          </td>
                          <td className="py-3 px-4 text-left leading-relaxed text-[#292524]">
                            {ageLimit.relaxationNote}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* ADMIT CARD OVERVIEW & EXAM DAY DETAILS (Admit Card posts only) */}
              {isAdmitCard && admitCardMeta && (
                <section className="border-b border-[#D6D0C4]">
                  <div className="bg-[#14532D] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                    {vacancy.shortTitle} : Exam Schedule &amp; Hall Ticket Details
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[500px] text-sm border-collapse">
                      <tbody className="divide-y divide-[#E5E0D8]">
                        <tr>
                          <th className="w-[38%] sm:w-[32%] py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Exam Conducting Body
                          </th>
                          <td className="py-2.5 px-4 font-medium">{admitCardMeta.conductingBody}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Admit Card Status
                          </th>
                          <td className="py-2.5 px-4 font-bold text-[#14532D]">
                            {admitCardMeta.examStatus}
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Exam Date / Schedule
                          </th>
                          <td className="py-2.5 px-4 font-bold text-[#9B1C1C]">
                            {admitCardMeta.examSchedule}
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Exam Mode
                          </th>
                          <td className="py-2.5 px-4 font-medium">{admitCardMeta.examMode}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold align-top">
                            Credentials Needed to Download
                          </th>
                          <td className="py-2.5 px-4">
                            <ul className="list-disc pl-4 space-y-1">
                              {admitCardMeta.downloadCredentials.map((cred) => (
                                <li key={cred}>{cred}</li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold align-top">
                            Mandatory Documents for Exam Hall
                          </th>
                          <td className="py-2.5 px-4">
                            <ul className="list-disc pl-4 space-y-1 font-medium">
                              {admitCardMeta.examDayDocuments.map((doc) => (
                                <li key={doc}>{doc}</li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  {admitCardMeta.examDayGuidelines &&
                    admitCardMeta.examDayGuidelines.length > 0 && (
                      <div className="px-4 py-3 text-xs sm:text-sm text-[#1C1917] bg-[#FAF8F5] border-t border-[#E5E0D8]">
                        <strong>Important Exam Centre Guidelines:</strong>
                        <ul className="list-disc pl-5 mt-1 space-y-1">
                          {admitCardMeta.examDayGuidelines.map((g) => (
                            <li key={g}>{g}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                </section>
              )}

              {/* ANSWER KEY OVERVIEW & OBJECTION DETAILS (Answer Key posts only) */}
              {isAnswerKey && answerKeyMeta && (
                <section className="border-b border-[#D6D0C4]">
                  <div className="bg-[#14532D] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                    {vacancy.shortTitle} : Key Status &amp; Objection Details
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[500px] text-sm border-collapse">
                      <tbody className="divide-y divide-[#E5E0D8]">
                        <tr>
                          <th className="w-[38%] sm:w-[32%] py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Exam Conducting Body
                          </th>
                          <td className="py-2.5 px-4 font-medium">{answerKeyMeta.conductingBody}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Answer Key Status
                          </th>
                          <td className="py-2.5 px-4 font-bold text-[#14532D]">
                            {answerKeyMeta.keyStatus}
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Exam Held / Shifts
                          </th>
                          <td className="py-2.5 px-4 font-medium">{answerKeyMeta.examHeldDate}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Objection Window
                          </th>
                          <td className="py-2.5 px-4 font-bold text-[#9B1C1C]">
                            {answerKeyMeta.objectionWindow}
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Objection Fee
                          </th>
                          <td className="py-2.5 px-4 font-semibold">{answerKeyMeta.objectionFee}</td>
                        </tr>
                        {answerKeyMeta.markingScheme && (
                          <tr>
                            <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                              Marking Scheme
                            </th>
                            <td className="py-2.5 px-4 font-medium">
                              {answerKeyMeta.markingScheme}
                            </td>
                          </tr>
                        )}
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold align-top">
                            How to Match Responses
                          </th>
                          <td className="py-2.5 px-4">
                            <ul className="list-disc pl-4 space-y-1">
                              {answerKeyMeta.matchingGuidelines.map((mg) => (
                                <li key={mg}>{mg}</li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* SYLLABUS OVERVIEW & SUBJECT BREAKDOWN (Syllabus posts only) */}
              {isSyllabus && syllabusMeta && (
                <section className="border-b border-[#D6D0C4]">
                  <div className="bg-[#14532D] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                    {vacancy.shortTitle} : Exam Pattern &amp; Subject Breakdown
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[500px] text-sm border-collapse">
                      <tbody className="divide-y divide-[#E5E0D8]">
                        <tr>
                          <th className="w-[38%] sm:w-[32%] py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Exam Conducting Body
                          </th>
                          <td className="py-2.5 px-4 font-medium">{syllabusMeta.conductingBody}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Exam Mode
                          </th>
                          <td className="py-2.5 px-4 font-medium">{syllabusMeta.examMode}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Questions &amp; Total Marks
                          </th>
                          <td className="py-2.5 px-4 font-bold text-[#1E3A8A]">
                            {syllabusMeta.totalQuestionsMarks}
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Exam Duration
                          </th>
                          <td className="py-2.5 px-4 font-medium">{syllabusMeta.examDuration}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Negative Marking
                          </th>
                          <td className="py-2.5 px-4 font-bold text-[#9B1C1C]">
                            {syllabusMeta.negativeMarking}
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Question Paper Medium
                          </th>
                          <td className="py-2.5 px-4 font-medium">{syllabusMeta.medium}</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {syllabusMeta.subjectBreakdown.length > 0 && (
                    <div className="border-t border-[#E5E0D8] overflow-x-auto">
                      <div className="py-2 px-4 text-center font-bold text-sm bg-[#FAF8F5] border-b border-[#E5E0D8] text-[#14532D]">
                        Subject-Wise Weightage &amp; Topics
                      </div>
                      <table className="w-full min-w-[520px] text-sm border-collapse">
                        <thead>
                          <tr className="border-b border-[#E5E0D8] bg-[#FAF8F5] font-bold text-center">
                            <th className="py-2 px-3 border-r border-[#E5E0D8]">Subject / Paper</th>
                            <th className="py-2 px-3 border-r border-[#E5E0D8] w-[26%]">
                              Questions / Marks
                            </th>
                            <th className="py-2 px-3">Key Topics Covered</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E5E0D8]">
                          {syllabusMeta.subjectBreakdown.map((sub) => (
                            <tr key={sub.subject}>
                              <td className="py-2.5 px-3 border-r border-[#E5E0D8] font-semibold">
                                {sub.subject}
                              </td>
                              <td className="py-2.5 px-3 border-r border-[#E5E0D8] text-center font-bold text-[#9B1C1C] tabular-nums">
                                {sub.weightage}
                              </td>
                              <td className="py-2.5 px-3 text-[#292524] leading-relaxed">
                                {sub.keyTopics}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {syllabusMeta.preparationNote && (
                    <div className="px-4 py-3 text-xs sm:text-sm text-[#44403C] bg-[#FAF8F5] border-t border-dashed border-[#D6D0C4]">
                      <strong>Preparation Note:</strong> {syllabusMeta.preparationNote}
                    </div>
                  )}
                </section>
              )}

              {/* ADMISSION / SERVICE OVERVIEW & REQUIRED DOCUMENTS (Admission posts only) */}
              {isAdmission && admissionMeta && (
                <section className="border-b border-[#D6D0C4]">
                  <div className="bg-[#14532D] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                    {vacancy.shortTitle} : Admission / Portal Overview &amp; Required Documents
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[500px] text-sm border-collapse">
                      <tbody className="divide-y divide-[#E5E0D8]">
                        <tr>
                          <th className="w-[38%] sm:w-[32%] py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Authority / Department
                          </th>
                          <td className="py-2.5 px-4 font-medium">{admissionMeta.authority}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Programme / Service Type
                          </th>
                          <td className="py-2.5 px-4 font-medium">{admissionMeta.admissionType}</td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Application Status / Deadline
                          </th>
                          <td className="py-2.5 px-4 font-bold text-[#9B1C1C]">
                            {admissionMeta.statusOrDeadline}
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Seats / Benefit Summary
                          </th>
                          <td className="py-2.5 px-4 font-bold text-[#14532D]">
                            {admissionMeta.intakeOrBenefit}
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold">
                            Who Can Apply / Eligibility
                          </th>
                          <td className="py-2.5 px-4 font-medium">
                            {admissionMeta.eligibilityOverview}
                          </td>
                        </tr>
                        <tr>
                          <th className="py-2.5 px-4 border-r border-[#E5E0D8] bg-[#FAF8F5] text-left font-bold align-top">
                            Mandatory Documents Required
                          </th>
                          <td className="py-2.5 px-4">
                            <ul className="list-disc pl-4 space-y-1">
                              {admissionMeta.documentsRequired.map((doc) => (
                                <li key={doc}>{doc}</li>
                              ))}
                            </ul>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  {admissionMeta.importantNote && (
                    <div className="px-4 py-3 text-xs sm:text-sm text-[#44403C] bg-[#FAF8F5] border-t border-dashed border-[#D6D0C4]">
                      <strong>Important Note:</strong> {admissionMeta.importantNote}
                    </div>
                  )}
                </section>
              )}

              {/* TOTAL POST STRIP (Jobs / Admission) */}
              {!isNonRecruitmentCore && (
                <section className="border-b border-[#D6D0C4]">
                  <div className="bg-[#9B1C1C] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                    {isAdmission ? 'Seats / Benefit / Scope' : 'Vacancy Total Post'}
                  </div>
                  <div className="py-3 px-4 text-center font-display text-lg sm:text-xl font-bold text-[#1C1917] tabular-nums bg-[#FAF8F5]">
                    {isAdmission ? vacancy.totalPosts : `${vacancy.totalPosts} Posts`}
                  </div>
                </section>
              )}

              {/* 5. VACANCY DETAILS TABLE: Post Name, Total Post, and Eligibility */}
              <section className="border-b border-[#D6D0C4]">
                <div className="bg-[#1E3A8A] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                  {isResult
                    ? `${vacancy.shortTitle} : Result & Vacancy Summary`
                    : isAdmitCard
                      ? `${vacancy.shortTitle} : Exam / Post Summary`
                      : isAnswerKey
                        ? `${vacancy.shortTitle} : Paper / Shift Summary`
                        : isSyllabus
                          ? `${vacancy.shortTitle} : Paper / Level Summary`
                          : isAdmission
                            ? `${vacancy.shortTitle} : Course / Service Details`
                            : `${vacancy.shortTitle} : Vacancy Details`}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[520px] text-sm border-collapse text-center">
                    <thead>
                      <tr className="border-b border-[#D6D0C4] bg-[#FAF8F5] font-bold">
                        <th className="py-2.5 px-3 border-r border-[#D6D0C4]">
                          {isResult || isAdmitCard
                            ? 'Exam / Post Name'
                            : isAnswerKey
                              ? 'Paper / Shift'
                              : isSyllabus
                                ? 'Exam / Level'
                                : isAdmission
                                  ? 'Course / Service Name'
                                  : 'Post Name'}
                        </th>
                        <th className={`py-2.5 px-3 ${!isResult ? 'border-r border-[#D6D0C4]' : ''}`}>
                          {isResult
                            ? 'Vacancies / Qualified'
                            : isAnswerKey || isSyllabus
                              ? 'Questions / Marks'
                              : isAdmission
                                ? 'Seats / Benefit'
                                : 'Total Post'}
                        </th>
                        {!isResult && (
                          <th className="py-2.5 px-3">
                            {isAnswerKey
                              ? 'Matching Rule'
                              : isSyllabus
                                ? 'Pattern / Key Focus'
                                : 'Eligibility'}
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E0D8]">
                      {vacancy.vacancyDetails.map((row) => (
                        <tr key={row.postName}>
                          <td className="py-2.5 px-3 border-r border-[#E5E0D8] font-medium text-left sm:text-center">
                            {row.postName}
                          </td>
                          <td
                            className={`py-2.5 px-3 ${
                              !isResult ? 'border-r border-[#E5E0D8]' : ''
                            } font-bold tabular-nums whitespace-nowrap`}
                          >
                            {row.totalPosts}
                          </td>
                          {!isResult && (
                            <td className="py-2.5 px-3 text-left leading-relaxed text-[#292524]">
                              {row.eligibility || vacancy.qualification}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Additional detailed eligibility points (non-Result only) */}
                {!isResult && vacancy.eligibilitySummary && (
                  <div className="border-t border-[#E5E0D8] p-4 sm:px-5 text-sm bg-[#FAF8F5]">
                    <div className="font-bold text-[#1C1917] mb-1.5">
                      {vacancy.eligibilitySummary.postLabel} — Eligibility Summary:
                    </div>
                    <ul className="list-disc pl-5 space-y-1 leading-relaxed text-[#292524]">
                      {vacancy.eligibilitySummary.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                      {vacancy.eligibilitySummary.importantPoints &&
                        vacancy.eligibilitySummary.importantPoints.length > 0 && (
                          <li className="list-none pt-1">
                            <strong>Important Points:</strong>
                            <ul className="list-disc pl-5 mt-1 space-y-0.5">
                              {vacancy.eligibilitySummary.importantPoints.map((pt, i) => (
                                <li key={i}>{pt}</li>
                              ))}
                            </ul>
                          </li>
                        )}
                    </ul>
                  </div>
                )}
              </section>

              {/* PHYSICAL STANDARD TEST (PST) — non-Result only */}
              {!isResult && vacancy.physicalStandards && (
                <section className="border-b border-[#D6D0C4]">
                  <div className="bg-[#1E3A8A] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                    {vacancy.shortTitle} : Physical Standard Test
                  </div>
                  {vacancy.physicalStandards.male && (
                    <div>
                      <div className="py-1.5 text-center font-bold text-[#14532D] text-sm border-b border-[#E5E0D8] bg-[#FAF8F5]">
                        For Male Candidates
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[440px] text-sm border-collapse text-center">
                          <thead>
                            <tr className="border-b border-[#E5E0D8] font-bold bg-[#FAF8F5]">
                              <th className="py-2 px-3 border-r border-[#E5E0D8]">Category</th>
                              <th className="py-2 px-3 border-r border-[#E5E0D8]">Height</th>
                              <th className="py-2 px-3">Chest</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E5E0D8]">
                            {vacancy.physicalStandards.male.map((m) => (
                              <tr key={m.category}>
                                <td className="py-2 px-3 border-r border-[#E5E0D8] font-medium">
                                  {m.category}
                                </td>
                                <td className="py-2 px-3 border-r border-[#E5E0D8] tabular-nums">
                                  {m.height}
                                </td>
                                <td className="py-2 px-3 tabular-nums">{m.chest}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                  {vacancy.physicalStandards.female && (
                    <div className="border-t border-[#D6D0C4]">
                      <div className="py-1.5 text-center font-bold text-[#14532D] text-sm border-b border-[#E5E0D8] bg-[#FAF8F5]">
                        For Female Candidates
                      </div>
                      <div className="overflow-x-auto">
                        <table className="w-full min-w-[440px] text-sm border-collapse text-center">
                          <thead>
                            <tr className="border-b border-[#E5E0D8] font-bold bg-[#FAF8F5]">
                              <th className="py-2 px-3 border-r border-[#E5E0D8]">Category</th>
                              <th className="py-2 px-3 border-r border-[#E5E0D8]">Height</th>
                              <th className="py-2 px-3">Min. Weight</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#E5E0D8]">
                            {vacancy.physicalStandards.female.map((f) => (
                              <tr key={f.category}>
                                <td className="py-2 px-3 border-r border-[#E5E0D8] font-medium">
                                  {f.category}
                                </td>
                                <td className="py-2 px-3 border-r border-[#E5E0D8] tabular-nums">
                                  {f.height}
                                </td>
                                <td className="py-2 px-3 tabular-nums">{f.minWeight}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </section>
              )}

              {/* PHYSICAL EFFICIENCY TEST (PET) — non-Result only */}
              {!isResult && vacancy.physicalEfficiency && (
                <section className="border-b border-[#D6D0C4]">
                  <div className="bg-[#1E3A8A] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                    {vacancy.shortTitle} : Physical Efficiency Test
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[460px] text-sm border-collapse text-center">
                      <thead>
                        <tr className="border-b border-[#E5E0D8] font-bold bg-[#FAF8F5]">
                          <th className="py-2 px-3 border-r border-[#E5E0D8]">Category</th>
                          <th className="py-2 px-3 border-r border-[#E5E0D8]">Event / Distance</th>
                          <th className="py-2 px-3">Time / Marks</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E0D8]">
                        {vacancy.physicalEfficiency.map((p) => (
                          <tr key={p.category}>
                            <td className="py-2 px-3 border-r border-[#E5E0D8] font-medium">
                              {p.category}
                            </td>
                            <td className="py-2 px-3 border-r border-[#E5E0D8]">
                              {p.raceDistance}
                            </td>
                            <td className="py-2 px-3 tabular-nums font-medium">{p.timeDuration}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {/* MODE OF SELECTION — non-Result only */}
              {!isResult && vacancy.selectionMode && vacancy.selectionMode.length > 0 && (
                <section className="border-b border-[#D6D0C4]">
                  <div className="bg-[#1E3A8A] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                    {isAdmitCard
                      ? `${vacancy.shortTitle} : Exam Pattern & Selection Stages`
                      : `${vacancy.shortTitle} : Mode of Selection`}
                  </div>
                  <div className="p-4 sm:px-5 text-sm">
                    <ul className="list-disc pl-5 space-y-1 font-medium text-[#292524]">
                      {vacancy.selectionMode.map((stage) => (
                        <li key={stage}>{stage}</li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}

              {/* ACTION STEPS: How to Apply / How to Check Result */}
              <section className="border-b border-[#D6D0C4]">
                <div className="bg-[#1C1917] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                  {isResult
                    ? `How to Check / Download ${vacancy.shortTitle}`
                    : isAdmitCard
                      ? `How to Download ${vacancy.shortTitle}`
                      : isAnswerKey
                        ? `How to Download Key & Raise Objections (${vacancy.shortTitle})`
                        : isSyllabus
                          ? `How to Download Official ${vacancy.shortTitle} PDF`
                          : isAdmission
                            ? `How to Apply / Register for ${vacancy.shortTitle}`
                            : `How to Apply for ${vacancy.shortTitle}`}
                </div>
                <div className="p-4 sm:px-5 text-sm">
                  <ol className="list-decimal pl-5 space-y-1.5 leading-relaxed text-[#292524]">
                    {vacancy.howToApply.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>
              </section>

              {/* 6. SOME USEFUL IMPORTANT LINKS TABLE */}
              <section className="border-b border-[#D6D0C4]">
                <div className="py-2.5 px-3 text-center font-bold text-sm sm:text-base text-[#9B1C1C] border-b border-[#D6D0C4] bg-[#FAF8F5]">
                  {isResult
                    ? 'SOME USEFUL IMPORTANT RESULT LINKS'
                    : isAdmitCard
                      ? 'SOME USEFUL IMPORTANT ADMIT CARD LINKS'
                      : isAnswerKey
                        ? 'SOME USEFUL IMPORTANT ANSWER KEY LINKS'
                        : isSyllabus
                          ? 'SOME USEFUL IMPORTANT SYLLABUS LINKS'
                          : 'SOME USEFUL IMPORTANT LINKS'}
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[440px] border-collapse bg-[#FEFCE8] text-sm">
                    <tbody className="divide-y divide-[#E5E0D8]">
                      {getVisibleImportantLinks(vacancy).map((link) => (
                        <tr key={link.label}>
                          <td className="w-1/2 py-3 px-4 border-r border-[#E5E0D8] text-center font-semibold text-[#1C1917]">
                            {link.label}
                          </td>
                          <td className="w-1/2 py-2.5 px-4 text-center">
                            <a
                              href={link.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center min-h-[36px] px-4 py-1.5 rounded-md bg-[#1E3A8A] hover:bg-[#9B1C1C] text-white font-bold text-xs sm:text-sm whitespace-nowrap transition-colors"
                            >
                              {link.actionLabel || 'Click Here'}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 7. FREQUENTLY ASKED QUESTIONS (FAQ) — synced with FAQPage JSON-LD */}
              <section>
                <div className="bg-[#1C1917] text-white text-center font-semibold text-sm sm:text-base py-2 px-3">
                  {vacancy.shortTitle} : Frequently Asked Questions (FAQ)
                </div>
                <div className="p-4 sm:px-5 text-sm">
                  <dl className="space-y-3.5">
                    {displayFaqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="pb-3 border-b border-dashed border-[#E5E0D8] last:border-b-0 last:pb-0"
                      >
                        <dt className="font-bold text-[#1C1917]">
                          Q{idx + 1}. {faq.question}
                        </dt>
                        <dd className="text-[#44403C] mt-1 leading-relaxed">
                          <strong>Ans:</strong> {faq.answer}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </section>
            </article>

            {/* Editorial Author Desk Attribution */}
            <section
              aria-label="Editorial Attribution"
              className="bg-white border border-[#E5E0D8] rounded-md p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9B1C1C]">
                  Published by Rajasthan Vacancy Editorial Desk
                </p>
                <p className="text-xs sm:text-sm text-[#44403C] mt-1 leading-relaxed max-w-[60ch]">
                  Jaipur-based editorial verification team reviewing official RPSC, RSSB, High Court, Police, and State Government circulars for accurate dates, fees, and direct links.
                </p>
              </div>
              <span className="text-xs font-semibold text-[#57534E] tabular-nums whitespace-nowrap shrink-0">
                Updated: {formattedPostDate}
              </span>
            </section>

            {/* Post Tags (Zero-Pill Clean Inline Links) */}
            {postTags.length > 0 && (
              <section
                aria-label="Post Tags"
                className="bg-white border border-[#E5E0D8] rounded-md p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#1C1917]">
                    <Tag className="w-3.5 h-3.5 text-[#9B1C1C]" aria-hidden="true" />
                    <span>Topics :</span>
                  </span>
                  {postTags.map((tag) => (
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

            {/* Related Articles Grid */}
            {bottomRelated.length > 0 && (
              <section aria-labelledby="related-articles-heading" className="space-y-4">
                <h2
                  id="related-articles-heading"
                  className="font-display text-lg sm:text-xl font-bold text-[#1C1917] pb-2 border-b border-[#E5E0D8]"
                >
                  Related Articles &amp; Notifications
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {bottomRelated.map((item) => (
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
                            <span className="font-semibold text-[#9B1C1C]">
                              {CATEGORY_BLOG_LABELS[item.category]}
                            </span>{' '}
                            · <span className="tabular-nums">{item.postDate}</span>
                          </div>
                          <h3 className="font-display text-base font-bold text-[#1C1917] leading-snug [text-wrap:balance]">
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
                          <p className="text-xs text-[#44403C] line-clamp-2 leading-relaxed">
                            {getPostExcerpt(item)}
                          </p>
                        </div>
                      </div>
                      <div className="px-4 py-2.5 bg-[#FAF8F5] border-t border-[#EFECE6] flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#1C1917] tabular-nums truncate">
                          {item.totalPosts}
                        </span>
                        <a
                          href={`/${item.id}/`}
                          onClick={(e) => {
                            e.preventDefault();
                            onOpenVacancy(item.id);
                          }}
                          className="inline-flex items-center gap-1 font-bold text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <span>Read Article</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Bottom Portal Social Buttons + Disclaimer */}
            <div className="bg-white border border-[#E5E0D8] rounded-md p-5 space-y-4">
              <SocialJoinStrip lang="en" variant="compact" />
              <AdSenseUnit
                slotId={import.meta.env.VITE_ADSENSE_SLOT_POST_BOTTOM}
                className="!px-0"
              />
              <p className="text-xs text-[#57534E] leading-relaxed">
                <strong>Disclaimer:</strong>{' '}
                {isResult
                  ? 'Information regarding any Exam Result, Scorecard, Merit List, or Cut-Off Marks published on RajasthanVacancy.Online is provided for immediate reference of examinees. Candidates must verify their final result and roll number on the respective official board websites.'
                  : 'Information Regarding Any Exam Form, Results/Marks, Answer Key Published On RajasthanVacancy.Online Are Provided For Immediate Reference Of Examinees. Candidates Must Verify All Details On Official Government Portals (RPSC / RSSB / SSO Rajasthan).'}
              </p>
            </div>
          </main>

          {/* RIGHT 4-COL STICKY BLOG SIDEBAR */}
          <div className="lg:col-span-4 lg:sticky lg:top-[72px]">
            <BlogSidebar
              allPosts={latestVacancies}
              currentPostId={vacancy.id}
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
