import { VacancyRecord } from '../types/vacancy';
import { YojanaBlogArticleView } from './YojanaBlogArticleView';
import { NewsBlogArticleView } from './NewsBlogArticleView';
import type { NavSectionId } from './Navbar';
import type { NotifyStatus } from './NotificationPrompt';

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
