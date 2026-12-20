import { VacancyCategory, VacancyRecord } from '../types/vacancy';

export const CATEGORY_BLOG_LABELS: Record<VacancyCategory, string> = {
  jobs: 'Latest Jobs',
  result: 'Results',
  'admit-card': 'Admit Cards',
  'answer-key': 'Answer Keys',
  syllabus: 'Syllabus',
  admission: 'Admissions & OTR',
  yojana: 'Sarkari Yojana',
  news: 'Latest News',
  scholarship: 'छात्रवृत्ति',
};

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

export function getPostTimestampMs(raw: string): number {
  const clean = raw.trim();
  const mdy = clean.match(/^([A-Za-z]+)\s+(\d{1,2}),?\s+(\d{4})\b/);
  if (mdy) {
    const month = MONTH_INDEX[mdy[1].toLowerCase()];
    if (month) {
      const isoDate = `${mdy[3]}-${month}-${mdy[2].padStart(2, '0')}`;
      const timeMatch = clean.match(/\b(\d{1,2}):(\d{2})\s*([AP]M)\b/i);
      if (timeMatch) {
        let hour = Number(timeMatch[1]) % 12;
        if (timeMatch[3].toUpperCase() === 'PM') hour += 12;
        return Date.parse(`${isoDate}T${String(hour).padStart(2, '0')}:${timeMatch[2]}:00+05:30`);
      }
      return Date.parse(`${isoDate}T00:00:00+05:30`);
    }
  }
  const parsed = Date.parse(clean);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export const POST_IMAGE_MAX_AGE_DAYS = 60;
const MS_PER_DAY = 24 * 60 * 60 * 1000;

export function isPostImageExpired(
  item: VacancyRecord,
  nowMs: number = Date.now()
): boolean {
  const ts = getPostTimestampMs(item.postDate);
  if (!ts) return false;
  return nowMs - ts > POST_IMAGE_MAX_AGE_DAYS * MS_PER_DAY;
}

export function isImageAssetUrl(url: string): boolean {
  return /\.(jpe?g|png|webp|avif|gif)$/i.test(url.split('?')[0].trim());
}

export function getVisibleImportantLinks(
  item: VacancyRecord,
  nowMs: number = Date.now()
): VacancyRecord['importantLinks'] {
  if (!isPostImageExpired(item, nowMs)) return item.importantLinks;
  return item.importantLinks.filter((link) => !isImageAssetUrl(link.url));
}

export function sortPostsByDateDesc(items: VacancyRecord[]): VacancyRecord[] {
  return [...items]
    .map((item, index) => ({
      item,
      index,
      ts: getPostTimestampMs(item.postDate),
    }))
    .sort((a, b) => {
      if (b.ts !== a.ts) return b.ts - a.ts;
      return a.index - b.index;
    })
    .map((entry) => entry.item);
}

export function getPostExcerpt(item: VacancyRecord): string {
  return item.blogMeta?.excerpt || item.newsMeta?.excerpt || item.shortInfo;
}

export function estimateReadTime(item: VacancyRecord): string {
  if (item.blogMeta?.readTime) return item.blogMeta.readTime;
  if (item.newsMeta?.readTime) return item.newsMeta.readTime;

  const chunks: string[] = [
    item.title,
    item.shortInfo,
    ...item.howToApply,
    ...item.vacancyDetails.map((v) => `${v.postName} ${v.eligibility || ''}`),
    ...(item.faqs || []).map((f) => `${f.question} ${f.answer}`),
  ];
  const wordCount = chunks
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const mins = Math.max(2, Math.min(8, Math.ceil(wordCount / 160)));
  return `${mins} min read`;
}

export function getCategoryDateLabel(category: VacancyCategory): string {
  if (category === 'result') return 'Result Status';
  if (category === 'admit-card') return 'Exam Date';
  if (category === 'answer-key') return 'Objection / Status';
  if (category === 'syllabus') return 'Cycle';
  if (category === 'admission') return 'Status / Deadline';
  if (category === 'yojana' || category === 'news' || category === 'scholarship') return 'स्थिति';
  return 'Last Date';
}
