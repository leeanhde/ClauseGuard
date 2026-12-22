export type ClauseCategory =
  | 'Payment & Cash Flow'
  | 'IP & Ownership'
  | 'Scope & Termination'
  | 'Liability & Restrictions';

export interface ClauseFaq {
  question: string;
  answer: string;
}

export interface ClauseEmailTemplate {
  id: string;
  label: string;
  audience: string;
  subject: string;
  body: string;
}

export interface ClauseGuide {
  slug: string;
  riskId: string;
  title: string;
  shortTitle: string;
  metaDescription: string;
  category: ClauseCategory;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  readTime: string;
  updatedDate: string;
  summary30s: {
    headline: string;
    points: string[];
  };
  comparison: {
    riskyTitle: string;
    riskyClause: string;
    riskyNotes: string[];
    safeTitle: string;
    safeRedline: string;
    safeNotes: string[];
  };
  whyItMatters: {
    heading: string;
    paragraphs: string[];
  };
  negotiationEmails: ClauseEmailTemplate[];
  faqs: ClauseFaq[];
}
