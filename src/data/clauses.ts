import type { ClauseCategory, ClauseGuide } from './clauseTypes.ts';
import { PAYMENT_CLAUSE_GUIDES } from './clausesPayment.ts';
import { IP_CLAUSE_GUIDES } from './clausesIp.ts';
import { SCOPE_CLAUSE_GUIDES } from './clausesScope.ts';
import { LIABILITY_CLAUSE_GUIDES } from './clausesLiability.ts';

export type { ClauseCategory, ClauseEmailTemplate, ClauseFaq, ClauseGuide } from './clauseTypes.ts';

export const CLAUSE_CATEGORIES: readonly ClauseCategory[] = [
  'Payment & Cash Flow',
  'IP & Ownership',
  'Scope & Termination',
  'Liability & Restrictions',
];

export const CLAUSE_GUIDES: ClauseGuide[] = [
  ...PAYMENT_CLAUSE_GUIDES,
  ...IP_CLAUSE_GUIDES,
  ...SCOPE_CLAUSE_GUIDES,
  ...LIABILITY_CLAUSE_GUIDES,
];

export function getClauseGuideBySlug(slug: string): ClauseGuide | undefined {
  return CLAUSE_GUIDES.find((guide) => guide.slug === slug);
}

export function getRelatedClauseGuides(currentSlug: string, limit = 3): ClauseGuide[] {
  const current = getClauseGuideBySlug(currentSlug);
  const sameCategory = current
    ? CLAUSE_GUIDES.filter((g) => g.slug !== currentSlug && g.category === current.category)
    : [];
  const otherCategory = CLAUSE_GUIDES.filter(
    (g) => g.slug !== currentSlug && (!current || g.category !== current.category)
  );
  return [...sameCategory, ...otherCategory].slice(0, limit);
}
