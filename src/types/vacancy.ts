export type VacancyCategory =
  | 'result'
  | 'admit-card'
  | 'jobs'
  | 'answer-key'
  | 'syllabus'
  | 'admission'
  | 'yojana'
  | 'news'
  | 'scholarship';

export type DepartmentKey =
  | 'RPSC'
  | 'RSSB'
  | 'Police'
  | 'High Court'
  | 'Education'
  | 'Medical & Energy'
  | 'Central / Railway'
  | 'State Govt';

type QualificationLevel =
  | '10th Pass'
  | '12th Pass'
  | 'Graduate'
  | 'Diploma / ITI'
  | 'B.Ed / Professional';

interface DateEntry {
  label: string;
  value: string;
  highlight?: boolean;
  yellowHighlight?: boolean;
}

interface FeeEntry {
  category: string;
  amount: string;
}

interface VacancyPostRow {
  postName: string;
  totalPosts: string;
  eligibility?: string;
}

interface ImportantLinkItem {
  label: string;
  actionLabel: string;
  url: string;
  kind: 'apply' | 'admit' | 'result' | 'notification' | 'syllabus' | 'official';
}

interface PhysicalStandardMaleRow {
  category: string;
  height: string;
  chest: string;
}

interface PhysicalStandardFemaleRow {
  category: string;
  height: string;
  minWeight: string;
}

interface PhysicalEfficiencyRow {
  category: string;
  raceDistance: string;
  timeDuration: string;
}

export interface VacancyFaqItem {
  question: string;
  answer: string;
}

type YojanaBlogTopic = 'yuva-shiksha' | 'mahila-balika' | 'kisan-swasthya';

interface YojanaBlogMeta {
  topic: YojanaBlogTopic;
  categoryLabel: string;
  hindiDate: string;
  readTime: string;
  author: string;
  excerpt: string;
  benefitSummary: string;
  departmentHindi: string;
  beneficiaryHindi: string;
  applyModeHindi: string;
  statusHindi: string;
  introParagraphs: string[];
  keyBenefits: string[];
  eligibilityHindi: string[];
  documentsRequired: string[];
}

export type NewsBlogTopic = 'bharti-update' | 'exam-news' | 'shiksha-news' | 'rajasthan-news';

export interface NewsBlogSection {
  heading: string;
  paragraphs: string[];
}

export interface NewsBlogMeta {
  topic: NewsBlogTopic;
  categoryLabel: string;
  location: string;
  hindiDate: string;
  readTime: string;
  author: string;
  sourceLabel: string;
  excerpt: string;
  highlights: string[];
  sections: NewsBlogSection[];
  keyTakeaway?: string;
}

export interface ResultCutOffRow {
  category: string;
  marks: string;
  note?: string;
}

export interface ResultPostMeta {
  resultStatus: string;
  resultMode: string;
  examConductingBody: string;
  meritBasis?: string;
  nextStage: string;
  credentialsRequired: string[];
  cutOffDetails?: ResultCutOffRow[];
  cutOffNote?: string;
}

export interface AdmitCardPostMeta {
  examStatus: string;
  examSchedule: string;
  examMode: string;
  conductingBody: string;
  downloadCredentials: string[];
  examDayDocuments: string[];
  examDayGuidelines?: string[];
}

export interface AnswerKeyPostMeta {
  keyStatus: string;
  conductingBody: string;
  examHeldDate: string;
  objectionWindow: string;
  objectionFee: string;
  markingScheme?: string;
  matchingGuidelines: string[];
}

export interface SyllabusSubjectRow {
  subject: string;
  weightage: string;
  keyTopics: string;
}

export interface SyllabusPostMeta {
  conductingBody: string;
  examMode: string;
  totalQuestionsMarks: string;
  examDuration: string;
  negativeMarking: string;
  medium: string;
  subjectBreakdown: SyllabusSubjectRow[];
  preparationNote?: string;
}

export interface AdmissionPostMeta {
  authority: string;
  admissionType: string;
  statusOrDeadline: string;
  intakeOrBenefit: string;
  eligibilityOverview: string;
  documentsRequired: string[];
  importantNote?: string;
}

export interface VacancyRecord {
  id: string;
  title: string;
  shortTitle: string;
  isFeatured?: boolean;
  isNew?: boolean;
  category: VacancyCategory;
  department: DepartmentKey;
  qualification: QualificationLevel;
  postDate: string;
  lastDate: string;
  totalPosts: string;
  advtNo: string;
  shortInfo: string;
  importantDates: DateEntry[];
  applicationFee?: FeeEntry[];
  paymentModes?: string[];
  feeNote?: string;
  ageLimit?: {
    min: number;
    max: number;
    asOn: string;
    relaxationNote: string;
  };
  eligibilitySummary?: {
    postLabel: string;
    bullets: string[];
    importantPoints?: string[];
    preferencePoints?: string[];
  };
  vacancyDetails: VacancyPostRow[];
  physicalStandards?: {
    male?: PhysicalStandardMaleRow[];
    female?: PhysicalStandardFemaleRow[];
  };
  physicalEfficiency?: PhysicalEfficiencyRow[];
  selectionMode?: string[];
  howToApply: string[];
  importantLinks: ImportantLinkItem[];
  faqs?: VacancyFaqItem[];
  resultMeta?: ResultPostMeta;
  admitCardMeta?: AdmitCardPostMeta;
  answerKeyMeta?: AnswerKeyPostMeta;
  syllabusMeta?: SyllabusPostMeta;
  admissionMeta?: AdmissionPostMeta;
  blogMeta?: YojanaBlogMeta;
  newsMeta?: NewsBlogMeta;
  tags?: string[];
}
