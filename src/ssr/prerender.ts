import fs from 'node:fs/promises';
import path from 'node:path';
import { VACANCIES } from '../data/vacancies';
import { POLICY_NAV_ITEMS, PolicyPageId } from '../types/policy';
import { VacancyCategory, VacancyRecord } from '../types/vacancy';
import { getDiscoverImage } from '../utils/discoverImage';
import { getVacancyTags } from '../utils/tags';
import { getVacancyFaqs } from '../utils/faqs';
import {
  CATEGORY_BLOG_LABELS,
  getPostExcerpt,
  getVisibleImportantLinks,
  isPostImageExpired,
  sortPostsByDateDesc,
} from '../utils/blog';

const DEFAULT_ORIGIN = 'https://rajasthanvacancy.online';
const SITE_NAME = 'Rajasthan Vacancy';
const DEFAULT_TITLE = 'Rajasthan Vacancy 2026 – Govt Jobs, Admit Card, Result';
const DEFAULT_DESCRIPTION =
  'Apply for Rajasthan Govt Jobs, RPSC, RSSB, Police, High Court, REET Admit Cards, Results, Answer Keys & Sarkari Yojana at Rajasthan Vacancy.';
const DEFAULT_OG_IMAGE_PATH = '/images/discover/rajasthan-jobs.jpg';

const CATEGORY_SEO: Record<VacancyCategory, { title: string; description: string; heading: string }> = {
  jobs: {
    title: 'Rajasthan Latest Govt Jobs 2026 – Apply Online | Rajasthan Vacancy',
    description:
      'Latest Rajasthan Govt Jobs 2026 notifications from RPSC, RSSB, Rajasthan Police, High Court, and Education Department with apply links and dates.',
    heading: 'Latest Rajasthan & Central Govt Jobs 2026',
  },
  result: {
    title: 'Rajasthan Sarkari Results 2026 – Scorecard & Merit List | Rajasthan Vacancy',
    description:
      'Download latest Rajasthan Sarkari Exam Results 2026, merit lists, cut-off marks, and scorecards for RPSC, RSSB, REET, and Rajasthan Police.',
    heading: 'Latest Sarkari Exam Results 2026',
  },
  'admit-card': {
    title: 'Rajasthan Admit Card 2026 – Exam Hall Ticket Download | Rajasthan Vacancy',
    description:
      'Download Rajasthan Govt Exam Admit Cards 2026, exam city slips, and hall tickets for REET, Pashu Parichar, CET, and RPSC exams.',
    heading: 'Latest Admit Cards & Exam City Slips 2026',
  },
  'answer-key': {
    title: 'Rajasthan Exam Answer Key 2026 – Official PDF | Rajasthan Vacancy',
    description:
      'Check and download official Rajasthan Exam Answer Keys 2026 and question paper objection links for RPSC and RSSB recruitments.',
    heading: 'Latest Official Answer Keys 2026',
  },
  syllabus: {
    title: 'Rajasthan Exam Syllabus & Pattern 2026 PDF | Rajasthan Vacancy',
    description:
      'Download official Rajasthan Exam Syllabus and exam pattern PDFs for RPSC RAS, RSSB Patwari, REET, and Police recruitments.',
    heading: 'Exam Syllabus & Pattern PDFs 2026',
  },
  admission: {
    title: 'Rajasthan Admission, OTR & Scholarship 2026 | Rajasthan Vacancy',
    description:
      'Apply for Rajasthan Admissions, SSO OTR registration, SJED Scholarships, and Nursing/B.Ed entrance forms at Rajasthan Vacancy.',
    heading: 'Admissions, OTR & Scholarships 2026',
  },
  yojana: {
    title: 'सरकारी योजना 2026 – पात्रता, लाभ एवं ऑनलाइन आवेदन | Rajasthan Vacancy',
    description:
      'सरकारी योजना 2026: मुख्यमंत्री युवा संबल, लाडो प्रोत्साहन, कालीबाई स्कूटी, पालनहार, MAA आयुष्मान एवं किसान सम्मान निधि की पूरी जानकारी।',
    heading: 'सरकारी योजना 2026 (Sarkari Yojana)',
  },
  news: {
    title: 'Latest News 2026 – राजस्थान भर्ती एवं शिक्षा समाचार हिंदी में | Rajasthan Vacancy',
    description:
      'राजस्थान की ताज़ा भर्ती खबरें, RSSB परीक्षा कैलेंडर, REET सिलेबस अपडेट, पुलिस फिजिकल नियम और सरकारी नौकरी समाचार हिंदी ब्लॉग के रूप में पढ़ें।',
    heading: 'Latest News 2026',
  },
  scholarship: {
    title: 'छात्रवृत्ति 2026-27 – उत्तर मैट्रिक, CM उच्च शिक्षा, NMMS एवं स्कूटी योजना | Rajasthan Vacancy',
    description:
      'राजस्थान और केंद्र सरकार की प्रमुख छात्रवृत्तियाँ: उत्तर मैट्रिक (SJED), मुख्यमंत्री उच्च शिक्षा, NMMS व देवनारायण स्कूटी छात्रवृत्ति की पात्रता, राशि और आवेदन प्रक्रिया।',
    heading: 'छात्रवृत्ति 2026-27 (Scholarship)',
  },
};

const POLICY_SEO: Record<PolicyPageId, { title: string; description: string; heading: string; summary: string }> = {
  'privacy-policy': {
    title: 'Privacy Policy | Rajasthan Vacancy',
    description:
      'Read the Privacy Policy, cookie consent, GDPR, and CCPA compliance details for Rajasthan Vacancy.',
    heading: 'Privacy Policy',
    summary:
      'This Privacy Policy describes how Rajasthan Vacancy collects, uses, and protects user information, analytics, cookies, and Google AdSense advertising preferences.',
  },
  disclaimer: {
    title: 'Disclaimer | Rajasthan Vacancy',
    description:
      'Official notice disclaimer and government website verification policy for Rajasthan Vacancy portal.',
    heading: 'Disclaimer',
    summary:
      'Rajasthan Vacancy is an independent educational information portal and is not affiliated with any government agency. Always verify details on official government websites before applying.',
  },
  terms: {
    title: 'Terms & Conditions | Rajasthan Vacancy',
    description:
      'Terms and conditions governing the use of Rajasthan Vacancy recruitment notifications and portal tools.',
    heading: 'Terms & Conditions',
    summary:
      'By accessing Rajasthan Vacancy, you agree to use recruitment notifications, admit card links, and educational guides for lawful informational purposes only.',
  },
  'about-us': {
    title: 'About Us | Rajasthan Vacancy',
    description:
      'About Rajasthan Vacancy — an independent portal delivering fast RPSC, RSSB, Police, and REET recruitment updates.',
    heading: 'About Us',
    summary:
      'Rajasthan Vacancy delivers timely, verified recruitment notifications, exam city slips, admit cards, results, answer keys, syllabi, and state yojana guides.',
  },
  'contact-us': {
    title: 'Contact Us | Rajasthan Vacancy',
    description:
      'Contact Rajasthan Vacancy for recruitment notification corrections, support, and portal inquiries.',
    heading: 'Contact Us',
    summary:
      'Reach the Rajasthan Vacancy editorial team at support@rajasthanvacancy.online for notification updates, corrections, or portal inquiries.',
  },
  dmca: {
    title: 'DMCA & Copyright Policy | Rajasthan Vacancy',
    description:
      'DMCA takedown and copyright compliance guidelines for Rajasthan Vacancy.',
    heading: 'DMCA & Copyright Policy',
    summary:
      'Rajasthan Vacancy respects intellectual property rights and processes valid DMCA takedown notices sent to support@rajasthanvacancy.online within 48 hours.',
  },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function safeJsonLd(payload: unknown): string {
  return JSON.stringify(payload).replace(/<\/script/gi, '<\\/script');
}

function clampDescription(text: string): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= 158) return clean;
  return `${clean.slice(0, 155).trimEnd()}...`;
}

const MONTH_INDEX: Record<string, string> = {
  january: '01',
  jan: '01',
  february: '02',
  feb: '02',
  march: '03',
  mar: '03',
  april: '04',
  apr: '04',
  may: '05',
  june: '06',
  jun: '06',
  july: '07',
  jul: '07',
  august: '08',
  aug: '08',
  september: '09',
  sep: '09',
  sept: '09',
  october: '10',
  oct: '10',
  november: '11',
  nov: '11',
  december: '12',
  dec: '12',
};

function toIsoDate(raw: string): string | undefined {
  const clean = raw.trim();
  const mdy = clean.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})\b/);
  if (mdy) {
    const month = MONTH_INDEX[mdy[1].toLowerCase()];
    if (month) return `${mdy[3]}-${month}-${mdy[2].padStart(2, '0')}`;
  }
  const dmy = clean.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})\b/);
  if (dmy) {
    const month = MONTH_INDEX[dmy[2].toLowerCase()];
    if (month) return `${dmy[3]}-${month}-${dmy[1].padStart(2, '0')}`;
  }
  const parsed = Date.parse(clean);
  if (Number.isNaN(parsed)) return undefined;
  const d = new Date(parsed);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function parsePostTimestampUtcMs(raw: string): number {
  const isoDate = toIsoDate(raw);
  if (isoDate) {
    const timeMatch = raw.match(/\b(\d{1,2}):(\d{2})\s*([AP]M)\b/i);
    if (timeMatch) {
      let hour = Number(timeMatch[1]) % 12;
      if (timeMatch[3].toUpperCase() === 'PM') hour += 12;
      const minute = timeMatch[2];
      return Date.parse(`${isoDate}T${String(hour).padStart(2, '0')}:${minute}:00+05:30`);
    }
    return Date.parse(`${isoDate}T00:00:00+05:30`);
  }
  const parsed = Date.parse(raw);
  return Number.isNaN(parsed) ? Date.parse('2026-12-09T00:00:00+05:30') : parsed;
}

function toIsoDateTimeUtc(raw: string): string {
  return new Date(parsePostTimestampUtcMs(raw)).toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function toRfc2822(raw: string): string {
  return new Date(parsePostTimestampUtcMs(raw)).toUTCString();
}

function renderSiteHeaderHtml(): string {
  return `<header style="background:#1565C0;color:#fff;">
  <div style="width:100%;box-sizing:border-box;padding:14px 10px;display:flex;align-items:center;gap:14px;">
    <a href="/" style="display:flex;align-items:center;gap:16px;color:#fff;text-decoration:none;">
      <span style="display:inline-flex;align-items:center;justify-content:center;width:58px;height:58px;border-radius:999px;background:#fff;color:#1565C0;font-weight:800;font-size:9px;text-align:center;line-height:1.15;border:3px dotted #fff;box-shadow:0 2px 4px rgba(0,0,0,0.2);">Rajasthan<br/>Vacancy</span>
      <span style="display:flex;flex-direction:column;line-height:1.1;">
        <span style="font-weight:800;font-size:26px;letter-spacing:0.04em;text-transform:uppercase;">Rajasthan Vacancy</span>
        <span style="font-weight:700;font-size:12px;letter-spacing:0.14em;text-transform:uppercase;margin-top:4px;">WWW.RAJASTHANVACANCY.ONLINE</span>
      </span>
    </a>
  </div>
</header>
<nav aria-label="Main Navigation" style="background:#000;color:#fff;">
  <div style="width:100%;box-sizing:border-box;padding:10px;display:flex;flex-wrap:wrap;gap:16px;font-size:14px;">
    <a href="/" style="color:#fff;text-decoration:none;font-weight:600;">Home</a>
    <a href="/?category=news" style="color:#fff;text-decoration:none;">Latest News</a>
    <a href="/?category=yojana" style="color:#fff;text-decoration:none;">सरकारी योजना</a>
    <a href="/?category=scholarship" style="color:#fff;text-decoration:none;">छात्रवृत्ति</a>
  </div>
</nav>`;
}

function renderSiteFooterHtml(): string {
  const policyLinks = POLICY_NAV_ITEMS.map(
    (p) => `<a href="/${encodeURIComponent(p.id)}/" style="color:#1E3A8A;margin-right:14px;text-decoration:none;">${escapeHtml(p.label)}</a>`
  ).join('');
  return `<footer style="border-top:2px solid #1565C0;padding:24px 16px;margin-top:24px;background:#fff;">
  <div style="width:100%;box-sizing:border-box;font-size:14px;color:#44403C;">
    <p lang="hi" style="margin-bottom:12px;color:#44403C;"><strong>RAJASTHAN VACANCY</strong> एक विश्वसनीय सूचना पोर्टल है। आपको यहां भर्ती परीक्षाओं की लेटेस्ट अपडेट और सरकारी योजना की जानकारी सरल भाषा में उपलब्ध कराई जाती है।</p>
    <div style="margin-bottom:10px;">${policyLinks}</div>
    <p style="font-size:12px;color:#57534E;">© 2026 Rajasthan Vacancy (rajasthanvacancy.online) · All Rights Reserved</p>
  </div>
</footer>`;
}

function buildHeadReplacedHtml(
  templateHtml: string,
  opts: {
    lang: string;
    title: string;
    description: string;
    keywords: string;
    robots: string;
    canonicalUrl: string;
    ogType: string;
    ogLocale: string;
    ogImageUrl: string;
    ogImageAlt: string;
    articleMetaHtml?: string;
    jsonLd: Record<string, unknown>;
    bodyHtml: string;
  }
): string {
  let html = templateHtml;

  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${escapeHtml(opts.lang)}"`);
  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(opts.title)}</title>`);

  const replaceMeta = (attr: 'name' | 'property', key: string, content: string) => {
    const re = new RegExp(`<meta\\s+${attr}="${key}"\\s+content="[^"]*"\\s*\\/?>`, 'i');
    const tag = `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`;
    if (re.test(html)) {
      html = html.replace(re, tag);
    }
  };

  replaceMeta('name', 'description', opts.description);
  replaceMeta('name', 'keywords', opts.keywords);
  replaceMeta('name', 'robots', opts.robots);
  replaceMeta('name', 'googlebot', opts.robots);
  replaceMeta('name', 'bingbot', opts.robots);

  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(opts.canonicalUrl)}" />`
  );

  replaceMeta('property', 'og:title', opts.title);
  replaceMeta('property', 'og:description', opts.description);
  replaceMeta('property', 'og:url', opts.canonicalUrl);
  replaceMeta('property', 'og:locale', opts.ogLocale);
  replaceMeta('property', 'og:type', opts.ogType);
  replaceMeta('property', 'og:image', opts.ogImageUrl);
  replaceMeta('property', 'og:image:alt', opts.ogImageAlt);

  replaceMeta('name', 'twitter:title', opts.title);
  replaceMeta('name', 'twitter:description', opts.description);
  replaceMeta('name', 'twitter:image', opts.ogImageUrl);
  replaceMeta('name', 'twitter:image:alt', opts.ogImageAlt);

  if (opts.articleMetaHtml) {
    html = html.replace('</head>', `    ${opts.articleMetaHtml}\n  </head>`);
  }

  html = html.replace(
    /<script\s+id="dynamic-seo-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="dynamic-seo-jsonld" type="application/ld+json">${safeJsonLd(opts.jsonLd)}</script>`
  );

  html = html.replace(
    /<div\s+id="root"><\/div>/i,
    `<div id="root">${opts.bodyHtml}</div>`
  );

  return html;
}

function renderHomeBodyHtml(
  heading: string,
  description: string,
  items: VacancyRecord[],
  includeSections: boolean
): string {
  const activeItems = sortPostsByDateDesc(
    items.filter(
      (v) => v.category === 'news' || v.category === 'yojana' || v.category === 'scholarship'
    )
  );
  const listItems = activeItems
    .map(
      (v) =>
        `<li style="margin:6px 0;"><a href="/${encodeURIComponent(v.id)}/" style="color:#0000CC;">${escapeHtml(v.title)}</a> <span>(${escapeHtml(v.lastDate)})</span></li>`
    )
    .join('');

  const sectionCols = includeSections
    ? `<section style="margin-top:18px;border:1px solid #CBD5E1;border-radius:12px;padding:14px;background:#fff;">
        <h2><a href="/?category=news" style="color:#1E3A5F;text-decoration:none;">Latest News</a></h2>
        <ul style="list-style:none;padding:0;margin:8px 0;">${sortPostsByDateDesc(VACANCIES.filter((v) => v.category === 'news'))
          .slice(0, 10)
          .map(
            (v) =>
              `<li style="margin:10px 0;"><a href="/${encodeURIComponent(v.id)}/" style="color:#0B63CE;font-weight:500;text-decoration:none;">${escapeHtml(v.title)}</a></li>`
          )
          .join('')}</ul>
      </section>
      <section style="margin-top:18px;border:1px solid #CBD5E1;border-radius:12px;padding:14px;background:#fff;">
        <h2><a href="/?category=yojana" style="color:#14532D;text-decoration:none;">सरकारी योजना</a></h2>
        <ul style="list-style:none;padding:0;margin:8px 0;">${sortPostsByDateDesc(VACANCIES.filter((v) => v.category === 'yojana'))
          .slice(0, 10)
          .map(
            (v) =>
              `<li style="margin:10px 0;"><a href="/${encodeURIComponent(v.id)}/" style="color:#0B63CE;font-weight:500;text-decoration:none;">${escapeHtml(v.shortTitle)}</a></li>`
          )
          .join('')}</ul>
      </section>
      <section style="margin-top:18px;border:1px solid #CBD5E1;border-radius:12px;padding:14px;background:#fff;">
        <h2><a href="/?category=scholarship" style="color:#9A3412;text-decoration:none;">छात्रवृत्ति</a></h2>
        <ul style="list-style:none;padding:0;margin:8px 0;">${sortPostsByDateDesc(VACANCIES.filter((v) => v.category === 'scholarship'))
          .slice(0, 10)
          .map(
            (v) =>
              `<li style="margin:10px 0;"><a href="/${encodeURIComponent(v.id)}/" style="color:#0B63CE;font-weight:500;text-decoration:none;">${escapeHtml(v.shortTitle)}</a></li>`
          )
          .join('')}</ul>
      </section>`
    : '';

  return `${renderSiteHeaderHtml()}
<main style="width:100%;box-sizing:border-box;padding:14px 10px;background:#F8F7F4;">
  <h1>${escapeHtml(heading)}</h1>
  <p style="color:#44403C;">${escapeHtml(description)}</p>
  ${includeSections ? sectionCols : `<section style="margin-top:16px;"><ul>${listItems}</ul></section>`}
</main>
${renderSiteFooterHtml()}`;
}

function renderVacancyBodyHtml(vacancy: VacancyRecord, related: VacancyRecord[]): string {
  const isResult = vacancy.category === 'result';
  const isAdmitCard = vacancy.category === 'admit-card';
  const isAnswerKey = vacancy.category === 'answer-key';
  const isSyllabus = vacancy.category === 'syllabus';
  const isAdmission = vacancy.category === 'admission';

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

  const postRows = vacancy.vacancyDetails
    .map((r) =>
      isResult
        ? `<tr><td>${escapeHtml(r.postName)}</td><td>${escapeHtml(r.totalPosts)}</td></tr>`
        : `<tr><td>${escapeHtml(r.postName)}</td><td>${escapeHtml(r.totalPosts)}</td><td>${escapeHtml(r.eligibility || '')}</td></tr>`
    )
    .join('');
  const howList = vacancy.howToApply.map((step) => `<li>${escapeHtml(step)}</li>`).join('');
  const linksRows = getVisibleImportantLinks(vacancy)
    .map(
      (l) =>
        `<tr><td>${escapeHtml(l.label)}</td><td><a href="${escapeHtml(l.url)}" rel="nofollow noopener noreferrer">${escapeHtml(l.actionLabel)}</a></td></tr>`
    )
    .join('');
  const postFaqs = getVacancyFaqs(vacancy);
  const faqHtml =
    postFaqs.length > 0
      ? `<section><h2>Frequently Asked Questions</h2>${postFaqs
          .map(
            (faq, idx) =>
              `<div><h3>Q${idx + 1}. ${escapeHtml(faq.question)}</h3><p><strong>Ans:</strong> ${escapeHtml(faq.answer)}</p></div>`
          )
          .join('')}</section>`
      : '';

  const admitCardMetaHtml = admitCardMeta
    ? `<section>
        <h2>Exam Schedule &amp; Hall Ticket Details</h2>
        <table><tbody>
          <tr><th>Exam Conducting Body</th><td>${escapeHtml(admitCardMeta.conductingBody)}</td></tr>
          <tr><th>Admit Card Status</th><td>${escapeHtml(admitCardMeta.examStatus)}</td></tr>
          <tr><th>Exam Date / Schedule</th><td>${escapeHtml(admitCardMeta.examSchedule)}</td></tr>
          <tr><th>Exam Mode</th><td>${escapeHtml(admitCardMeta.examMode)}</td></tr>
          <tr><th>Credentials Needed to Download</th><td><ul>${admitCardMeta.downloadCredentials
            .map((c) => `<li>${escapeHtml(c)}</li>`)
            .join('')}</ul></td></tr>
          <tr><th>Mandatory Documents for Exam Hall</th><td><ul>${admitCardMeta.examDayDocuments
            .map((d) => `<li>${escapeHtml(d)}</li>`)
            .join('')}</ul></td></tr>
        </tbody></table>
        ${
          admitCardMeta.examDayGuidelines && admitCardMeta.examDayGuidelines.length > 0
            ? `<ul>${admitCardMeta.examDayGuidelines.map((g) => `<li>${escapeHtml(g)}</li>`).join('')}</ul>`
            : ''
        }
      </section>`
    : '';

  const answerKeyMetaHtml = answerKeyMeta
    ? `<section>
        <h2>Answer Key Status &amp; Objection Details</h2>
        <table><tbody>
          <tr><th>Exam Conducting Body</th><td>${escapeHtml(answerKeyMeta.conductingBody)}</td></tr>
          <tr><th>Answer Key Status</th><td>${escapeHtml(answerKeyMeta.keyStatus)}</td></tr>
          <tr><th>Exam Held / Shifts</th><td>${escapeHtml(answerKeyMeta.examHeldDate)}</td></tr>
          <tr><th>Objection Window</th><td>${escapeHtml(answerKeyMeta.objectionWindow)}</td></tr>
          <tr><th>Objection Fee</th><td>${escapeHtml(answerKeyMeta.objectionFee)}</td></tr>
          ${answerKeyMeta.markingScheme ? `<tr><th>Marking Scheme</th><td>${escapeHtml(answerKeyMeta.markingScheme)}</td></tr>` : ''}
          <tr><th>How to Match Responses</th><td><ul>${answerKeyMeta.matchingGuidelines
            .map((m) => `<li>${escapeHtml(m)}</li>`)
            .join('')}</ul></td></tr>
        </tbody></table>
      </section>`
    : '';

  const syllabusMetaHtml = syllabusMeta
    ? `<section>
        <h2>Exam Pattern &amp; Subject Breakdown</h2>
        <table><tbody>
          <tr><th>Exam Conducting Body</th><td>${escapeHtml(syllabusMeta.conductingBody)}</td></tr>
          <tr><th>Exam Mode</th><td>${escapeHtml(syllabusMeta.examMode)}</td></tr>
          <tr><th>Questions &amp; Total Marks</th><td>${escapeHtml(syllabusMeta.totalQuestionsMarks)}</td></tr>
          <tr><th>Exam Duration</th><td>${escapeHtml(syllabusMeta.examDuration)}</td></tr>
          <tr><th>Negative Marking</th><td>${escapeHtml(syllabusMeta.negativeMarking)}</td></tr>
          <tr><th>Medium</th><td>${escapeHtml(syllabusMeta.medium)}</td></tr>
        </tbody></table>
        ${
          syllabusMeta.subjectBreakdown.length > 0
            ? `<h3>Subject-Wise Weightage &amp; Topics</h3><table><thead><tr><th>Subject / Paper</th><th>Questions / Marks</th><th>Key Topics</th></tr></thead><tbody>${syllabusMeta.subjectBreakdown
                .map(
                  (s) =>
                    `<tr><td>${escapeHtml(s.subject)}</td><td>${escapeHtml(s.weightage)}</td><td>${escapeHtml(s.keyTopics)}</td></tr>`
                )
                .join('')}</tbody></table>`
            : ''
        }
        ${syllabusMeta.preparationNote ? `<p><strong>Preparation Note:</strong> ${escapeHtml(syllabusMeta.preparationNote)}</p>` : ''}
      </section>`
    : '';

  const admissionMetaHtml = admissionMeta
    ? `<section>
        <h2>Admission / Portal Overview &amp; Required Documents</h2>
        <table><tbody>
          <tr><th>Authority / Department</th><td>${escapeHtml(admissionMeta.authority)}</td></tr>
          <tr><th>Programme / Service Type</th><td>${escapeHtml(admissionMeta.admissionType)}</td></tr>
          <tr><th>Status / Deadline</th><td>${escapeHtml(admissionMeta.statusOrDeadline)}</td></tr>
          <tr><th>Seats / Benefit Summary</th><td>${escapeHtml(admissionMeta.intakeOrBenefit)}</td></tr>
          <tr><th>Eligibility</th><td>${escapeHtml(admissionMeta.eligibilityOverview)}</td></tr>
          <tr><th>Mandatory Documents Required</th><td><ul>${admissionMeta.documentsRequired
            .map((d) => `<li>${escapeHtml(d)}</li>`)
            .join('')}</ul></td></tr>
        </tbody></table>
        ${admissionMeta.importantNote ? `<p><strong>Important Note:</strong> ${escapeHtml(admissionMeta.importantNote)}</p>` : ''}
      </section>`
    : '';

  const blogSection = vacancy.blogMeta
    ? `<section>
        ${vacancy.blogMeta.introParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        <ul>${vacancy.blogMeta.keyBenefits.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul>
        <ul>${vacancy.blogMeta.eligibilityHindi.map((e) => `<li>${escapeHtml(e)}</li>`).join('')}</ul>
        <ul>${vacancy.blogMeta.documentsRequired.map((d) => `<li>${escapeHtml(d)}</li>`).join('')}</ul>
      </section>`
    : vacancy.newsMeta
      ? `<section>
          <ul>${vacancy.newsMeta.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}</ul>
          ${vacancy.newsMeta.sections
            .map(
              (s) =>
                `<h2>${escapeHtml(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}`
            )
            .join('')}
        </section>`
      : '';

  const relatedHtml =
    related.length > 0
      ? `<section><h2>Related Updates</h2><ul>${related
          .map(
            (r) =>
              `<li><a href="/${encodeURIComponent(r.id)}/">${escapeHtml(r.title)}</a></li>`
          )
          .join('')}</ul></section>`
      : '';


  const datesSectionHeading = isResult
    ? 'Important Exam &amp; Result Dates'
    : isAdmitCard
      ? 'Important Exam &amp; Admit Card Dates'
      : isAnswerKey
        ? 'Important Answer Key &amp; Objection Dates'
        : isSyllabus
          ? 'Syllabus Effective Cycle &amp; Exam Info'
          : isAdmission
            ? 'Important Admission / Registration Dates'
            : 'Important Dates';

  const summarySectionHeading = isResult
    ? 'Result &amp; Vacancy Summary'
    : isAdmitCard
      ? 'Exam / Post Summary'
      : isAnswerKey
        ? 'Paper / Shift Summary'
        : isSyllabus
          ? 'Paper / Level Summary'
          : isAdmission
            ? 'Course / Service Details'
            : 'Vacancy &amp; Eligibility Details';

  const howToSectionHeading = isResult
    ? 'How to Check Result'
    : isAdmitCard
      ? 'How to Download Admit Card'
      : isAnswerKey
        ? 'How to Download Key &amp; Raise Objections'
        : isSyllabus
          ? 'How to Download Official Syllabus PDF'
          : isAdmission
            ? 'How to Apply / Register'
            : 'How to Apply';

  const linksSectionHeading = isResult
    ? 'Important Result &amp; Scorecard Links'
    : isAdmitCard
      ? 'Important Admit Card &amp; Exam City Links'
      : isAnswerKey
        ? 'Important Answer Key &amp; Objection Links'
        : isSyllabus
          ? 'Important Syllabus PDF Links'
          : isAdmission
            ? 'Important Admission &amp; Portal Links'
            : 'Important Links';

  const hideImage = isPostImageExpired(vacancy);
  const img = getDiscoverImage(vacancy);
  const excerpt = getPostExcerpt(vacancy);
  const coverFigureHtml = hideImage
    ? ''
    : `<figure style="margin:16px 0;">
      <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" width="${img.width}" height="${img.height}" style="max-width:100%;height:auto;" />
      <figcaption style="font-size:12px;color:#57534E;">${escapeHtml(img.caption)}</figcaption>
    </figure>`;

  return `${renderSiteHeaderHtml()}
<main style="width:100%;box-sizing:border-box;padding:16px 10px;background:#FAF9F6;">
  <article style="background:#fff;border:1px solid #E5E0D8;padding:20px;">
    <p style="font-size:12px;color:#57534E;"><strong>${escapeHtml(CATEGORY_BLOG_LABELS[vacancy.category])}</strong> · ${escapeHtml(vacancy.department)}</p>
    <h1>${escapeHtml(vacancy.title)}</h1>
    <p>${escapeHtml(excerpt)}</p>
    ${coverFigureHtml}
    <table><tbody>
      <tr><th>${isResult ? 'Name of Result' : 'Name of Post'}</th><td>${escapeHtml(vacancy.title)}</td></tr>
      <tr><th>Post Date / Update</th><td>${escapeHtml(vacancy.postDate)}</td></tr>
      <tr><th>Short Information</th><td>${escapeHtml(vacancy.shortInfo)} (Advt. No. ${escapeHtml(vacancy.advtNo)})</td></tr>
    </tbody></table>
    ${blogSection}
    <section>
      <table>
        <thead><tr><th>${datesSectionHeading}</th><th>${isResult ? 'Result Status &amp; Overview' : isAnswerKey ? 'Objection Fee' : isAdmission ? 'Application / Counselling Fee' : 'Application Fee'}</th></tr></thead>
        <tbody><tr>
          <td><ul>${vacancy.importantDates.map((d) => `<li>${escapeHtml(d.label)}: <strong>${escapeHtml(d.value)}</strong></li>`).join('')}</ul></td>
          <td>${isResult && resultMeta
            ? `<ul><li>Conducting Body: ${escapeHtml(resultMeta.examConductingBody)}</li><li>Result Status: ${escapeHtml(resultMeta.resultStatus)}</li><li>Result Mode: ${escapeHtml(resultMeta.resultMode)}</li><li>Next Stage: ${escapeHtml(resultMeta.nextStage)}</li></ul>`
            : applicationFee.length > 0
              ? `<ul>${applicationFee.map((f) => `<li>${escapeHtml(f.category)}: <strong>${escapeHtml(f.amount)}</strong></li>`).join('')}</ul>`
              : `<p>No Application Fee (Check official notice)</p>`}</td>
        </tr></tbody>
      </table>
    </section>
    ${admitCardMetaHtml}
    ${answerKeyMetaHtml}
    ${syllabusMetaHtml}
    ${admissionMetaHtml}
    ${showAgeSection && ageLimit ? `<section><h2>Age Limit Details (As On ${escapeHtml(ageLimit.asOn)})</h2><table><thead><tr><th>Minimum Age</th><th>Maximum Age</th><th>Age Relaxation &amp; Rules</th></tr></thead><tbody><tr><td>${ageLimit.min} Years</td><td>${ageLimit.max} Years</td><td>${escapeHtml(ageLimit.relaxationNote)}</td></tr></tbody></table></section>` : ''}
    <section><h2>${summarySectionHeading}</h2><table><thead><tr><th>${isAnswerKey ? 'Paper / Shift' : isSyllabus ? 'Exam / Level' : isAdmission ? 'Course / Service Name' : 'Post Name'}</th><th>${isResult ? 'Vacancies / Qualified' : isAnswerKey || isSyllabus ? 'Questions / Marks' : isAdmission ? 'Seats / Benefit' : 'Total Post'}</th>${isResult ? '' : `<th>Eligibility</th>`}</tr></thead><tbody>${postRows}</tbody></table></section>
    <section><h2>${howToSectionHeading}</h2><ol>${howList}</ol></section>
    <section><h2>${linksSectionHeading}</h2><table><tbody>${linksRows}</tbody></table></section>
    ${faqHtml}
    ${relatedHtml}
  </article>
</main>
${renderSiteFooterHtml()}`;
}

export async function prerenderDist(outDir: string): Promise<void> {
  const templatePath = path.join(outDir, 'index.html');
  const templateHtml = await fs.readFile(templatePath, 'utf8');

  const activePosts = VACANCIES.filter(
    (v) => v.category === 'news' || v.category === 'yojana' || v.category === 'scholarship'
  );
  const sortedByDate = sortPostsByDateDesc(activePosts);

  // 1. Pre-render homepage (dist/index.html)
  const homeBody = renderHomeBodyHtml(
    'Rajasthan Vacancy — Latest News, सरकारी योजना एवं छात्रवृत्ति',
    'राजस्थान की Latest News, प्रमुख सरकारी योजनाओं और छात्रवृत्ति योजनाओं की विस्तृत जानकारी सरल हिंदी में।',
    sortedByDate,
    true
  );
  const homeHtml = buildHeadReplacedHtml(templateHtml, {
    lang: 'en',
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    keywords: 'Rajasthan Vacancy 2026, RPSC, RSSB, Rajasthan Police, REET, Sarkari Result, Rajasthan Sarkari Yojana',
    robots: 'index, follow, max-image-preview:large',
    canonicalUrl: `${DEFAULT_ORIGIN}/`,
    ogType: 'website',
    ogLocale: 'en_IN',
    ogImageUrl: `${DEFAULT_ORIGIN}${DEFAULT_OG_IMAGE_PATH}`,
    ogImageAlt: DEFAULT_TITLE,
    jsonLd: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: SITE_NAME,
          url: `${DEFAULT_ORIGIN}/`,
          potentialAction: {
            '@type': 'SearchAction',
            target: `${DEFAULT_ORIGIN}/?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        },
        {
          '@type': 'Organization',
          name: SITE_NAME,
          url: `${DEFAULT_ORIGIN}/`,
          logo: `${DEFAULT_ORIGIN}${DEFAULT_OG_IMAGE_PATH}`,
        },
        {
          '@type': 'ItemList',
          name: DEFAULT_TITLE,
          itemListElement: sortedByDate.slice(0, 12).map((v, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: v.title,
            url: `${DEFAULT_ORIGIN}/${encodeURIComponent(v.id)}/`,
          })),
        },
      ],
    },
    bodyHtml: homeBody,
  });
  await fs.writeFile(templatePath, homeHtml, 'utf8');

  // 2. Pre-render active news & yojana posts (dist/<slug>/index.html)
  for (const vacancy of sortedByDate) {
    const slugDir = path.join(outDir, vacancy.id);
    await fs.mkdir(slugDir, { recursive: true });
    const canonicalUrl = `${DEFAULT_ORIGIN}/${encodeURIComponent(vacancy.id)}/`;
    const title = `${vacancy.shortTitle} (${vacancy.totalPosts}) | ${SITE_NAME}`;
    const description = clampDescription(vacancy.shortInfo);
    const tags = getVacancyTags(vacancy);
    const img = getDiscoverImage(vacancy);
    const ogImageUrl = `${DEFAULT_ORIGIN}${img.src}`;
    const datePosted = toIsoDate(vacancy.postDate) || '2026-12-09';
    const validThrough = toIsoDate(vacancy.lastDate);
    const isHindi =
      vacancy.category === 'yojana' ||
      vacancy.category === 'news' ||
      vacancy.category === 'scholarship';
    const related = sortedByDate.filter(
      (v) => v.id !== vacancy.id && v.category === vacancy.category
    ).slice(0, 4);

    const primaryEntity =
      vacancy.category === 'jobs'
        ? {
            '@type': 'JobPosting',
            title: vacancy.title,
            description: vacancy.shortInfo,
            datePosted,
            ...(validThrough ? { validThrough } : {}),
            employmentType: 'FULL_TIME',
            hiringOrganization: { '@type': 'Organization', name: vacancy.department },
            jobLocation: {
              '@type': 'Place',
              address: { '@type': 'PostalAddress', addressRegion: 'Rajasthan', addressCountry: 'IN' },
            },
          }
        : {
            '@type': 'NewsArticle',
            headline: vacancy.title,
            description,
            keywords: tags.join(', '),
            mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
            image: [{ '@type': 'ImageObject', url: ogImageUrl, width: img.width, height: img.height }],
            datePublished: `${datePosted}T00:00:00+05:30`,
            dateModified: `${datePosted}T00:00:00+05:30`,
            author: { '@type': 'Organization', name: SITE_NAME },
            publisher: {
              '@type': 'Organization',
              name: SITE_NAME,
              logo: { '@type': 'ImageObject', url: `${DEFAULT_ORIGIN}${DEFAULT_OG_IMAGE_PATH}` },
            },
          };

    const faqs = getVacancyFaqs(vacancy);

    const pageHtml = buildHeadReplacedHtml(templateHtml, {
      lang: isHindi ? 'hi' : 'en',
      title,
      description,
      keywords: tags.join(', '),
      robots: 'index, follow, max-image-preview:large',
      canonicalUrl,
      ogType: 'article',
      ogLocale: isHindi ? 'hi_IN' : 'en_IN',
      ogImageUrl,
      ogImageAlt: img.alt,
      articleMetaHtml: `<meta property="article:published_time" content="${datePosted}T00:00:00+05:30" />`,
      jsonLd: {
        '@context': 'https://schema.org',
        '@graph': [
          primaryEntity,
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${DEFAULT_ORIGIN}/` },
              {
                '@type': 'ListItem',
                position: 2,
                name:
                  vacancy.category === 'yojana' || vacancy.category === 'news'
                    ? 'Latest News'
                    : CATEGORY_SEO[vacancy.category].heading,
                item: `${DEFAULT_ORIGIN}/?category=${
                  vacancy.category === 'yojana' || vacancy.category === 'news'
                    ? 'latest-update'
                    : vacancy.category
                }`,
              },
              { '@type': 'ListItem', position: 3, name: vacancy.shortTitle, item: canonicalUrl },
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: { '@type': 'Answer', text: f.answer },
            })),
          },
        ],
      },
      bodyHtml: renderVacancyBodyHtml(vacancy, related),
    });

    await fs.writeFile(path.join(slugDir, 'index.html'), pageHtml, 'utf8');
  }

  // 3. Pre-render policy pages (dist/<policyId>/index.html)
  for (const policy of POLICY_NAV_ITEMS) {
    const pDir = path.join(outDir, policy.id);
    await fs.mkdir(pDir, { recursive: true });
    const meta = POLICY_SEO[policy.id];
    const canonicalUrl = `${DEFAULT_ORIGIN}/${encodeURIComponent(policy.id)}/`;
    const bodyHtml = `${renderSiteHeaderHtml()}
<main style="max-width:960px;margin:0 auto;padding:20px 16px;">
  <h1>${escapeHtml(meta.heading)} — ${SITE_NAME}</h1>
  <p>${escapeHtml(meta.summary)}</p>
  <p><a href="/">Back to Rajasthan Vacancy Home</a></p>
</main>
${renderSiteFooterHtml()}`;

    const pHtml = buildHeadReplacedHtml(templateHtml, {
      lang: 'en',
      title: meta.title,
      description: meta.description,
      keywords: 'Rajasthan Vacancy, Privacy Policy, Disclaimer, Terms, Contact, DMCA',
      robots: 'index, follow, max-image-preview:large',
      canonicalUrl,
      ogType: 'website',
      ogLocale: 'en_IN',
      ogImageUrl: `${DEFAULT_ORIGIN}${DEFAULT_OG_IMAGE_PATH}`,
      ogImageAlt: meta.title,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: meta.title,
        description: meta.description,
        url: canonicalUrl,
      },
      bodyHtml,
    });
    await fs.writeFile(path.join(pDir, 'index.html'), pHtml, 'utf8');
  }

  // 4. Pre-render category pages into dist/_ssr/category-<cat>.html
  const ssrDir = path.join(outDir, '_ssr');
  await fs.mkdir(ssrDir, { recursive: true });
  for (const cat of Object.keys(CATEGORY_SEO) as VacancyCategory[]) {
    const meta = CATEGORY_SEO[cat];
    const catItems = VACANCIES.filter((v) => v.category === cat);
    const isMergedNews = cat === 'yojana' || cat === 'news';
    const canonicalUrl = isMergedNews
      ? `${DEFAULT_ORIGIN}/?category=latest-update`
      : `${DEFAULT_ORIGIN}/?category=${encodeURIComponent(cat)}`;
    const isHindi = isMergedNews || cat === 'scholarship';
    const catHtml = buildHeadReplacedHtml(templateHtml, {
      lang: isHindi ? 'hi' : 'en',
      title: meta.title,
      description: meta.description,
      keywords: `${meta.heading}, Rajasthan Vacancy 2026`,
      robots: isMergedNews ? 'noindex, follow' : 'index, follow, max-image-preview:large',
      canonicalUrl,
      ogType: 'website',
      ogLocale: isHindi ? 'hi_IN' : 'en_IN',
      ogImageUrl: `${DEFAULT_ORIGIN}${DEFAULT_OG_IMAGE_PATH}`,
      ogImageAlt: meta.title,
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'CollectionPage',
        name: meta.title,
        description: meta.description,
        url: canonicalUrl,
      },
      bodyHtml: renderHomeBodyHtml(meta.heading, meta.description, catItems, false),
    });
    await fs.writeFile(path.join(ssrDir, `category-${cat}.html`), catHtml, 'utf8');
  }

  // Merged Latest News (Sarkari Yojana + Bharti News) SSR category page
  const latestUpdateItems = VACANCIES.filter(
    (v) => v.category === 'yojana' || v.category === 'news'
  );
  const latestUpdateCanonical = `${DEFAULT_ORIGIN}/?category=latest-update`;
  const latestUpdateTitle = `Latest News 2026 – सरकारी योजना एवं भर्ती अपडेट | ${SITE_NAME}`;
  const latestUpdateDesc =
    'सरकारी योजना, भर्ती समाचार और Latest News हिंदी ब्लॉग के रूप में एक ही स्थान पर पढ़ें।';
  const latestUpdateHtml = buildHeadReplacedHtml(templateHtml, {
    lang: 'hi',
    title: latestUpdateTitle,
    description: latestUpdateDesc,
    keywords: 'Latest News, सरकारी योजना, राजस्थान भर्ती समाचार, Rajasthan Vacancy 2026',
    robots: 'index, follow, max-image-preview:large',
    canonicalUrl: latestUpdateCanonical,
    ogType: 'website',
    ogLocale: 'hi_IN',
    ogImageUrl: `${DEFAULT_ORIGIN}/images/discover/yojana-yuva-sambal.jpg`,
    ogImageAlt: latestUpdateTitle,
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: latestUpdateTitle,
      description: latestUpdateDesc,
      url: latestUpdateCanonical,
    },
    bodyHtml: renderHomeBodyHtml(
      'Latest News 2026',
      latestUpdateDesc,
      latestUpdateItems,
      false
    ),
  });
  await fs.writeFile(path.join(ssrDir, 'category-latest-update.html'), latestUpdateHtml, 'utf8');

  // 5. Write true 404 page (dist/404.html) with noindex
  const notFoundHtml = buildHeadReplacedHtml(templateHtml, {
    lang: 'en',
    title: `Page Not Found (404) | ${SITE_NAME}`,
    description: 'The requested page could not be found.',
    keywords: SITE_NAME,
    robots: 'noindex, nofollow',
    canonicalUrl: `${DEFAULT_ORIGIN}/`,
    ogType: 'website',
    ogLocale: 'en_IN',
    ogImageUrl: `${DEFAULT_ORIGIN}${DEFAULT_OG_IMAGE_PATH}`,
    ogImageAlt: SITE_NAME,
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage', name: '404 Not Found' },
    bodyHtml: `${renderSiteHeaderHtml()}
<main style="max-width:760px;margin:0 auto;padding:48px 16px;text-align:center;">
  <h1>404 – Page Not Found</h1>
  <p>The page you requested does not exist or has moved.</p>
  <p><a href="/">Go to Rajasthan Vacancy Home</a></p>
</main>
${renderSiteFooterHtml()}`,
  });
  await fs.writeFile(path.join(outDir, '404.html'), notFoundHtml, 'utf8');

  // 6. Generate accurate sitemaps and RSS directly into dist/
  const latestDate = toIsoDate(sortedByDate[0]?.postDate || '') || '2026-12-16';
  const canonicalCategories = ['news', 'yojana', 'scholarship'];

  const postSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sortedByDate
  .map((v) => {
    const lastmod = toIsoDate(v.postDate) || latestDate;
    return `  <url>
    <loc>${DEFAULT_ORIGIN}/${escapeXml(encodeURIComponent(v.id))}/</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.9</priority>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

  const newsItems = sortedByDate.slice(0, 12);
  const newsSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">
${newsItems
  .map((v) => {
    const lang =
      v.category === 'yojana' || v.category === 'news' || v.category === 'scholarship'
        ? 'hi'
        : 'en';
    const pubDate = toIsoDateTimeUtc(v.postDate);
    return `  <url>
    <loc>${DEFAULT_ORIGIN}/${escapeXml(encodeURIComponent(v.id))}/</loc>
    <news:news>
      <news:publication>
        <news:name>Rajasthan Vacancy</news:name>
        <news:language>${lang}</news:language>
      </news:publication>
      <news:publication_date>${pubDate}</news:publication_date>
      <news:title>${escapeXml(v.title)}</news:title>
    </news:news>
  </url>`;
  })
  .join('\n')}
</urlset>
`;

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${DEFAULT_ORIGIN}/</loc>
    <lastmod>${latestDate}</lastmod>
    <changefreq>hourly</changefreq>
    <priority>1.0</priority>
  </url>
${canonicalCategories
  .map(
    (cat) => `  <url>
    <loc>${DEFAULT_ORIGIN}/?category=${escapeXml(cat)}</loc>
    <lastmod>${latestDate}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`
  )
  .join('\n')}
${POLICY_NAV_ITEMS.map(
  (p) => `  <url>
    <loc>${DEFAULT_ORIGIN}/${escapeXml(p.id)}/</loc>
    <lastmod>${latestDate}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.5</priority>
  </url>`
).join('\n')}
</urlset>
`;

  const sitemapIndexXml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${DEFAULT_ORIGIN}/post-sitemap.xml</loc>
    <lastmod>${latestDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${DEFAULT_ORIGIN}/news-sitemap.xml</loc>
    <lastmod>${latestDate}</lastmod>
  </sitemap>
  <sitemap>
    <loc>${DEFAULT_ORIGIN}/sitemap.xml</loc>
    <lastmod>${latestDate}</lastmod>
  </sitemap>
</sitemapindex>
`;

  const rssXml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Rajasthan Vacancy — Latest Sarkari Jobs, Admit Card &amp; Results</title>
    <link>${DEFAULT_ORIGIN}/</link>
    <description>${escapeXml(DEFAULT_DESCRIPTION)}</description>
    <language>en-IN</language>
    <lastBuildDate>${toRfc2822(sortedByDate[0]?.postDate || '')}</lastBuildDate>
    <atom:link href="${DEFAULT_ORIGIN}/rss.xml" rel="self" type="application/rss+xml" />
    <atom:link href="https://pubsubhubbub.appspot.com/" rel="hub" />
${sortedByDate.slice(0, 15)
  .map(
    (v) => `    <item>
      <title>${escapeXml(v.title)}</title>
      <link>${DEFAULT_ORIGIN}/${escapeXml(encodeURIComponent(v.id))}/</link>
      <guid isPermaLink="true">${DEFAULT_ORIGIN}/${escapeXml(encodeURIComponent(v.id))}/</guid>
      <pubDate>${toRfc2822(v.postDate)}</pubDate>
      <description>${escapeXml(clampDescription(v.shortInfo))}</description>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>
`;

  await Promise.all([
    fs.writeFile(path.join(outDir, 'post-sitemap.xml'), postSitemapXml, 'utf8'),
    fs.writeFile(path.join(outDir, 'news-sitemap.xml'), newsSitemapXml, 'utf8'),
    fs.writeFile(path.join(outDir, 'sitemap.xml'), sitemapXml, 'utf8'),
    fs.writeFile(path.join(outDir, 'sitemap_index.xml'), sitemapIndexXml, 'utf8'),
    fs.writeFile(path.join(outDir, 'rss.xml'), rssXml, 'utf8'),
  ]);
}
