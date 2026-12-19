import { VacancyCategory, VacancyRecord } from '../types/vacancy';

const CATEGORY_TAG_LABEL: Record<VacancyCategory, string> = {
  jobs: 'Rajasthan Govt Jobs',
  result: 'Rajasthan Result',
  'admit-card': 'Admit Card',
  'answer-key': 'Answer Key',
  syllabus: 'Exam Syllabus',
  admission: 'Admission & OTR',
  yojana: 'Sarkari Yojana',
  news: 'Latest News',
  scholarship: 'छात्रवृत्ति',
};

export function getVacancyTags(vacancy: VacancyRecord): string[] {
  if (vacancy.tags && vacancy.tags.length > 0) {
    return vacancy.tags;
  }

  const derived = [
    vacancy.department,
    vacancy.qualification,
    CATEGORY_TAG_LABEL[vacancy.category],
    'Rajasthan Vacancy 2026',
  ];

  return Array.from(new Set(derived));
}

export function matchesVacancyTag(vacancy: VacancyRecord, tag: string): boolean {
  const normalized = tag.trim().toLowerCase();
  if (!normalized) return true;

  const tags = getVacancyTags(vacancy);
  if (tags.some((t) => t.toLowerCase() === normalized)) {
    return true;
  }

  return (
    vacancy.title.toLowerCase().includes(normalized) ||
    vacancy.shortTitle.toLowerCase().includes(normalized) ||
    vacancy.department.toLowerCase().includes(normalized) ||
    vacancy.qualification.toLowerCase().includes(normalized)
  );
}

export function getPopularTags(vacancies: VacancyRecord[], limit = 14): { tag: string; count: number }[] {
  const counts = new Map<string, number>();

  for (const item of vacancies) {
    for (const tag of getVacancyTags(item)) {
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  }

  return Array.from(counts.entries())
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag))
    .slice(0, limit);
}
