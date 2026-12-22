import { DepartmentKey, VacancyCategory, VacancyRecord } from '../types/vacancy';
import { PolicyPageId } from '../types/policy';
import { getVacancyTags, matchesVacancyTag } from './tags';
import { getVacancyFaqs } from './faqs';
import { getDiscoverImage } from './discoverImage';
import { CATEGORY_BLOG_LABELS, getPostTimestampMs, isPostImageExpired } from './blog';

const SITE_NAME = 'Rajasthan Vacancy';
const DEFAULT_TITLE = 'Rajasthan Vacancy 2026 – Govt Jobs, Admit Card, Result';
const DEFAULT_DESCRIPTION =
  'Apply for Rajasthan Govt Jobs, RPSC, RSSB, Police, High Court, REET Admit Cards, Results, Answer Keys & Sarkari Yojana at Rajasthan Vacancy.';
const DEFAULT_OG_IMAGE_PATH = '/images/discover/rajasthan-jobs.jpg';
const DEFAULT_OG_IMAGE_ALT =
  'Rajasthan Vacancy 2026 – Govt Jobs, Admit Card, Result & Sarkari Yojana';

const CATEGORY_SEO: Record<VacancyCategory, { title: string; description: string }> = {
  jobs: {
    title: 'Rajasthan Latest Govt Jobs 2026 – Apply Online | Rajasthan Vacancy',
    description:
      'Latest Rajasthan Govt Jobs 2026 notifications from RPSC, RSSB, Rajasthan Police, High Court, and Education Department with apply links and dates.',
  },
  result: {
    title: 'Rajasthan Sarkari Results 2026 – Scorecard & Merit List | Rajasthan Vacancy',
    description:
      'Download latest Rajasthan Sarkari Exam Results 2026, merit lists, cut-off marks, and scorecards for RPSC, RSSB, REET, and Rajasthan Police.',
  },
  'admit-card': {
    title: 'Rajasthan Admit Card 2026 – Exam Hall Ticket Download | Rajasthan Vacancy',
    description:
      'Download Rajasthan Govt Exam Admit Cards 2026, exam city slips, and hall tickets for REET, Pashu Parichar, CET, and RPSC exams.',
  },
  'answer-key': {
    title: 'Rajasthan Exam Answer Key 2026 – Official PDF | Rajasthan Vacancy',
    description:
      'Check and download official Rajasthan Exam Answer Keys 2026 and question paper objection links for RPSC and RSSB recruitments.',
  },
  syllabus: {
    title: 'Rajasthan Exam Syllabus & Pattern 2026 PDF | Rajasthan Vacancy',
    description:
      'Download official Rajasthan Exam Syllabus and exam pattern PDFs for RPSC RAS, RSSB Patwari, REET, and Police recruitments.',
  },
  admission: {
    title: 'Rajasthan Admission, OTR & Scholarship 2026 | Rajasthan Vacancy',
    description:
      'Apply for Rajasthan Admissions, SSO OTR registration, SJED Scholarships, and Nursing/B.Ed entrance forms at Rajasthan Vacancy.',
  },
  yojana: {
    title: 'सरकारी योजना 2026 – पात्रता, लाभ एवं ऑनलाइन आवेदन | Rajasthan Vacancy',
    description:
      'सरकारी योजना 2026: मुख्यमंत्री युवा संबल, लाडो प्रोत्साहन, कालीबाई स्कूटी, पालनहार, MAA आयुष्मान एवं किसान सम्मान निधि की पूरी जानकारी।',
  },
  news: {
    title: 'Latest News 2026 – राजस्थान भर्ती एवं शिक्षा समाचार हिंदी में | Rajasthan Vacancy',
    description:
      'राजस्थान की ताज़ा भर्ती खबरें, RSSB परीक्षा कैलेंडर, REET सिलेबस अपडेट, पुलिस फिजिकल नियम और सरकारी नौकरी समाचार हिंदी ब्लॉग के रूप में पढ़ें।',
  },
  scholarship: {
    title: 'छात्रवृत्ति 2026-27 – उत्तर मैट्रिक, CM उच्च शिक्षा, NMMS एवं स्कूटी योजना | Rajasthan Vacancy',
    description:
      'राजस्थान और केंद्र सरकार की प्रमुख छात्रवृत्तियाँ: उत्तर मैट्रिक (SJED), मुख्यमंत्री उच्च शिक्षा, NMMS व देवनारायण स्कूटी छात्रवृत्ति की पात्रता, राशि और आवेदन प्रक्रिया।',
  },
};

const POLICY_SEO: Record<PolicyPageId, { title: string; description: string }> = {
  'privacy-policy': {
    title: 'Privacy Policy | Rajasthan Vacancy',
    description:
      'Read the Privacy Policy, cookie consent, GDPR, and CCPA compliance details for Rajasthan Vacancy (rajasthanvacancy.online).',
  },
  disclaimer: {
    title: 'Disclaimer | Rajasthan Vacancy',
    description:
      'Official notice disclaimer and government website verification policy for Rajasthan Vacancy portal.',
  },
  terms: {
    title: 'Terms & Conditions | Rajasthan Vacancy',
    description:
      'Terms and conditions governing the use of Rajasthan Vacancy recruitment notifications and portal tools.',
  },
  'about-us': {
    title: 'About Us | Rajasthan Vacancy',
    description:
      'About Rajasthan Vacancy — an independent portal delivering fast RPSC, RSSB, Police, and REET recruitment updates.',
  },
  'contact-us': {
    title: 'Contact Us | Rajasthan Vacancy',
    description:
      'Contact Rajasthan Vacancy for recruitment notification corrections, support, and portal inquiries.',
  },
  dmca: {
    title: 'DMCA & Copyright Policy | Rajasthan Vacancy',
    description:
      'DMCA takedown and copyright compliance guidelines for Rajasthan Vacancy (rajasthanvacancy.online).',
  },
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') return;
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function removeMetaTag(attr: 'name' | 'property', key: string) {
  if (typeof document === 'undefined') return;
  const el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (el) el.remove();
}

function setDocumentLangAndLocale(isHindi: boolean) {
  if (typeof document === 'undefined') return;
  document.documentElement.lang = isHindi ? 'hi' : 'en';
  setMetaTag('property', 'og:locale', isHindi ? 'hi_IN' : 'en_IN');
}

function applySocialImageMeta(
  imageUrl: string,
  imageAlt: string,
  width = 768,
  height = 432
) {
  setMetaTag('property', 'og:image', imageUrl);
  setMetaTag('property', 'og:image:width', String(width));
  setMetaTag('property', 'og:image:height', String(height));
  setMetaTag('property', 'og:image:alt', imageAlt);
  setMetaTag('name', 'twitter:card', 'summary_large_image');
  setMetaTag('name', 'twitter:image', imageUrl);
  setMetaTag('name', 'twitter:image:alt', imageAlt);
}

function clearArticleMetaTags() {
  removeMetaTag('property', 'article:published_time');
  removeMetaTag('property', 'article:modified_time');
  removeMetaTag('property', 'article:section');
  removeMetaTag('property', 'article:tag');
}

const INDEX_ROBOTS_DIRECTIVE = 'index, follow, max-image-preview:large';

const CANONICAL_ORIGIN = 'https://rajasthanvacancy.online';

function isProductionHost(): boolean {
  if (typeof window === 'undefined') return true;
  return window.location.hostname.toLowerCase() === 'rajasthanvacancy.online';
}

function setRobotsMeta(directive = INDEX_ROBOTS_DIRECTIVE) {
  if (typeof document === 'undefined') return;
  const resolved = isProductionHost() ? directive : 'noindex, nofollow';
  setMetaTag('name', 'robots', resolved);
  setMetaTag('name', 'googlebot', resolved);
  setMetaTag('name', 'bingbot', resolved);
}

function getSiteOrigin(): string {
  return CANONICAL_ORIGIN;
}

function setCanonical(url: string) {
  if (typeof document === 'undefined') return;
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}

function setJsonLd(payload: Record<string, unknown>) {
  if (typeof document === 'undefined') return;
  const id = 'dynamic-seo-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(payload);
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
    if (month) {
      return `${mdy[3]}-${month}-${mdy[2].padStart(2, '0')}`;
    }
  }
  const dmy = clean.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})\b/);
  if (dmy) {
    const month = MONTH_INDEX[dmy[2].toLowerCase()];
    if (month) {
      return `${dmy[3]}-${month}-${dmy[1].padStart(2, '0')}`;
    }
  }
  const parsed = Date.parse(clean);
  if (Number.isNaN(parsed)) return undefined;
  const d = new Date(parsed);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function applyHomeSeo(
  activeSection: VacancyCategory | 'all' | 'vibhag' | 'latest-update',
  vacancies: VacancyRecord[],
  activeTag?: string,
  activeDepartment: DepartmentKey | 'all' = 'all'
) {
  const origin = getSiteOrigin();
  const homeUrl = `${origin}/`;
  const trimmedTag = activeTag?.trim();
  const normalizedSection =
    activeSection === 'latest-update' ? 'news' : activeSection;
  const isVibhagView = !trimmedTag && (normalizedSection === 'vibhag' || activeDepartment !== 'all');
  const canonicalUrl = trimmedTag
    ? `${origin}/?tag=${encodeURIComponent(trimmedTag)}`
    : isVibhagView
      ? homeUrl
      : normalizedSection === 'all'
        ? homeUrl
        : `${origin}/?category=${encodeURIComponent(normalizedSection)}`;

  const meta = trimmedTag
    ? {
        title: `${trimmedTag} – Rajasthan Vacancy 2026 Updates | ${SITE_NAME}`,
        description: `Latest Rajasthan Govt Jobs, Admit Cards, Results & Sarkari Yojana updates tagged with ${trimmedTag} at ${SITE_NAME}.`,
      }
    : activeDepartment !== 'all'
      ? {
          title: `${activeDepartment} – विभाग अनुसार पोस्ट 2026 | ${SITE_NAME}`,
          description: `Check latest ${activeDepartment} recruitment notifications, exam dates, admit cards, and results at ${SITE_NAME}.`,
        }
      : normalizedSection === 'vibhag'
        ? {
            title: `विभाग अनुसार पोस्ट 2026 | ${SITE_NAME}`,
            description: `Check Rajasthan Govt Jobs, Admit Cards, Results & Sarkari Yojana department-wise (RPSC, RSSB, Police, High Court, Education, Railway) at ${SITE_NAME}.`,
          }
        : normalizedSection === 'all'
          ? { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION }
          : CATEGORY_SEO[normalizedSection];

  const keywords = trimmedTag
    ? `${trimmedTag}, Rajasthan Vacancy 2026, Rajasthan Govt Jobs, RPSC, RSSB, Sarkari Yojana`
    : isVibhagView
      ? `${activeDepartment === 'all' ? 'विभाग अनुसार पोस्ट' : activeDepartment}, Rajasthan Vacancy 2026, RPSC, RSSB, Police, High Court`
      : 'Rajasthan Vacancy 2026, RPSC, RSSB, Rajasthan Police, REET, Sarkari Result, Rajasthan Sarkari Yojana';

  const isHindiSection =
    !trimmedTag &&
    !isVibhagView &&
    (normalizedSection === 'news' ||
      normalizedSection === 'yojana' ||
      normalizedSection === 'scholarship');
  const sectionImagePath =
    !trimmedTag && (normalizedSection === 'yojana' || normalizedSection === 'news')
      ? '/images/discover/yojana-yuva-sambal.jpg'
      : !trimmedTag && normalizedSection === 'scholarship'
        ? '/images/discover/uttar-matric-scholarship.jpg'
        : DEFAULT_OG_IMAGE_PATH;
  const socialImageUrl = `${origin}${sectionImagePath}`;

  clearArticleMetaTags();
  setDocumentLangAndLocale(isHindiSection);
  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('name', 'keywords', keywords);
  setRobotsMeta(trimmedTag || isVibhagView ? 'noindex, follow' : INDEX_ROBOTS_DIRECTIVE);
  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  applySocialImageMeta(socialImageUrl, meta.title);
  setCanonical(canonicalUrl);

  const visibleList = trimmedTag
    ? vacancies.filter((v) => matchesVacancyTag(v, trimmedTag)).slice(0, 12)
    : (normalizedSection === 'all' || normalizedSection === 'vibhag'
        ? vacancies
        : vacancies.filter((v) => v.category === normalizedSection)
      )
        .filter((v) => activeDepartment === 'all' || v.department === activeDepartment)
        .slice(0, 12);

  setJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: homeUrl,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'Organization',
        name: SITE_NAME,
        url: homeUrl,
        logo: `${origin}${DEFAULT_OG_IMAGE_PATH}`,
        sameAs: [
          homeUrl,
          'https://t.me/rajasthanvacancyonline',
          'https://whatsapp.com/channel/0029VbEGx3v6mYPUlPfpXg1V',
        ],
      },
      {
        '@type': 'ItemList',
        name: meta.title,
        itemListElement: visibleList.map((v, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: v.title,
          url: `${origin}/${encodeURIComponent(v.id)}/`,
        })),
      },
    ],
  });
}

function toIsoDateTimeIst(raw: string): string {
  const ms = getPostTimestampMs(raw);
  if (!ms) return '2026-12-09T00:00:00+05:30';
  const ist = new Date(ms + 5.5 * 60 * 60 * 1000);
  return `${ist.toISOString().slice(0, 19)}+05:30`;
}

export function applyVacancySeo(vacancy: VacancyRecord) {
  const origin = getSiteOrigin();
  const homeUrl = `${origin}/`;
  const canonicalUrl = `${origin}/${encodeURIComponent(vacancy.id)}/`;
  const title = `${vacancy.shortTitle} (${vacancy.totalPosts}) | ${SITE_NAME}`;
  const description = clampDescription(vacancy.shortInfo);
  const postTags = getVacancyTags(vacancy);
  const hideImage = isPostImageExpired(vacancy);
  const discoverImage = getDiscoverImage(vacancy);
  const socialImageUrl = hideImage
    ? `${origin}${DEFAULT_OG_IMAGE_PATH}`
    : `${origin}${discoverImage.src}`;
  const socialImageAlt = hideImage ? DEFAULT_OG_IMAGE_ALT : discoverImage.alt;
  const socialImageWidth = hideImage ? 768 : discoverImage.width;
  const socialImageHeight = hideImage ? 432 : discoverImage.height;
  const datePosted = toIsoDate(vacancy.postDate) || '2026-12-09';
  const datePublishedIso = toIsoDateTimeIst(vacancy.postDate);
  const validThrough = toIsoDate(vacancy.lastDate);
  const categoryName = CATEGORY_BLOG_LABELS[vacancy.category] || 'Updates';
  const categoryUrl = `${origin}/?category=${encodeURIComponent(vacancy.category)}`;
  const isHindi =
    vacancy.category === 'yojana' ||
    vacancy.category === 'news' ||
    vacancy.category === 'scholarship';

  setDocumentLangAndLocale(isHindi);
  document.title = title;
  setMetaTag('name', 'description', description);
  setMetaTag('name', 'keywords', postTags.join(', '));
  setRobotsMeta();
  setMetaTag('property', 'og:type', 'article');
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('property', 'article:published_time', datePublishedIso);
  setMetaTag('property', 'article:modified_time', datePublishedIso);
  setMetaTag('property', 'article:section', categoryName);
  setMetaTag('property', 'article:tag', postTags.slice(0, 6).join(', '));
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  applySocialImageMeta(socialImageUrl, socialImageAlt, socialImageWidth, socialImageHeight);
  setCanonical(canonicalUrl);

  const faqs = getVacancyFaqs(vacancy);

  const primaryEntity =
    vacancy.category === 'jobs'
      ? {
          '@type': 'JobPosting',
          title: vacancy.title,
          description: vacancy.shortInfo,
          datePosted,
          ...(validThrough ? { validThrough } : {}),
          employmentType: 'FULL_TIME',
          hiringOrganization: {
            '@type': 'Organization',
            name: vacancy.department,
          },
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              addressRegion: 'Rajasthan',
              addressCountry: 'IN',
            },
          },
        }
      : {
          '@type': vacancy.category === 'yojana' || vacancy.category === 'scholarship' ? 'Article' : 'NewsArticle',
          headline: vacancy.title,
          description,
          url: canonicalUrl,
          inLanguage: isHindi ? 'hi-IN' : 'en-IN',
          isAccessibleForFree: true,
          keywords: postTags.join(', '),
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': canonicalUrl,
          },
          image: [
            {
              '@type': 'ImageObject',
              url: socialImageUrl,
              width: socialImageWidth,
              height: socialImageHeight,
            },
          ],
          datePublished: datePublishedIso,
          dateModified: datePublishedIso,
          author: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: homeUrl,
          },
          publisher: {
            '@type': 'Organization',
            name: SITE_NAME,
            url: homeUrl,
            logo: {
              '@type': 'ImageObject',
              url: `${origin}${DEFAULT_OG_IMAGE_PATH}`,
            },
          },
        };

  setJsonLd({
    '@context': 'https://schema.org',
    '@graph': [
      primaryEntity,
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: homeUrl },
          {
            '@type': 'ListItem',
            position: 2,
            name: categoryName,
            item: categoryUrl,
          },
          { '@type': 'ListItem', position: 3, name: vacancy.shortTitle, item: canonicalUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  });
}

export function applyPolicySeo(pageId: PolicyPageId) {
  const origin = getSiteOrigin();
  const canonicalUrl = `${origin}/${encodeURIComponent(pageId)}/`;
  const meta = POLICY_SEO[pageId];
  const socialImageUrl = `${origin}${DEFAULT_OG_IMAGE_PATH}`;

  clearArticleMetaTags();
  setDocumentLangAndLocale(false);
  document.title = meta.title;
  setMetaTag('name', 'description', meta.description);
  setMetaTag('name', 'keywords', 'Rajasthan Vacancy, Privacy Policy, Disclaimer, Terms, Contact');
  setRobotsMeta();
  setMetaTag('property', 'og:type', 'website');
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:site_name', SITE_NAME);
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);
  applySocialImageMeta(socialImageUrl, DEFAULT_OG_IMAGE_ALT);
  setCanonical(canonicalUrl);

  setJsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: meta.title,
    description: meta.description,
    url: canonicalUrl,
  });
}

