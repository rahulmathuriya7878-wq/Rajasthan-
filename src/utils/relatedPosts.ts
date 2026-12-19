import { VacancyRecord } from '../types/vacancy';
import { getVacancyTags } from './tags';

export function getRelatedPostsForArticle(
  article: VacancyRecord,
  allPosts: VacancyRecord[],
  limit = 5
): VacancyRecord[] {
  const currentTags = new Set(getVacancyTags(article).map((t) => t.toLowerCase()));
  const titleWords = new Set(
    article.shortTitle
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length >= 3)
  );

  return allPosts
    .filter((item) => item.id !== article.id)
    .map((item, index) => {
      let score = 0;

      if (item.department === article.department) score += 5;
      if (item.category === article.category) score += 3;
      if (item.category === 'news' || item.category === 'yojana' || item.category === 'scholarship') score += 2;

      const itemTags = getVacancyTags(item);
      for (const tag of itemTags) {
        if (currentTags.has(tag.toLowerCase())) {
          score += 4;
        }
      }

      const itemTitleLower = item.title.toLowerCase();
      for (const word of titleWords) {
        if (itemTitleLower.includes(word)) {
          score += 2;
        }
      }

      const parsedDate = Date.parse(item.postDate);
      const timestamp = Number.isNaN(parsedDate) ? 0 : parsedDate;

      return { item, score, timestamp, index };
    })
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      if (b.timestamp !== a.timestamp) return b.timestamp - a.timestamp;
      return b.index - a.index;
    })
    .slice(0, limit)
    .map((entry) => entry.item);
}
