import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_CLAUSE_SLUGS } from './clauseSlugs.ts';
import { CLAUSE_GUIDES, getClauseGuideBySlug, getRelatedClauseGuides } from './clauses.ts';

test('CLAUSE_GUIDES includes all 24 unique pSEO guides matching ALL_CLAUSE_SLUGS', () => {
  assert.equal(ALL_CLAUSE_SLUGS.length, 24);
  assert.equal(CLAUSE_GUIDES.length, 24);

  const guideSlugs = CLAUSE_GUIDES.map((g) => g.slug);
  const uniqueSlugs = new Set(guideSlugs);
  assert.equal(uniqueSlugs.size, 24);

  for (const slug of ALL_CLAUSE_SLUGS) {
    const found = getClauseGuideBySlug(slug);
    assert.ok(found, `Missing clause guide for slug: ${slug}`);
    assert.ok(found.title.length > 10, `Title too short for ${slug}`);
    assert.ok(found.summary30s.headline.length > 10, `30s headline too short for ${slug}`);
    assert.ok(found.summary30s.points.length >= 2, `Expected >=2 summary points for ${slug}`);
    assert.ok(found.comparison.riskyClause.length > 30, `Risky clause too short for ${slug}`);
    assert.ok(found.comparison.safeRedline.length > 30, `Safe redline too short for ${slug}`);
    assert.equal(found.negotiationEmails.length, 2, `Expected 2 email templates for ${slug}`);
    assert.equal(found.faqs.length, 3, `Expected 3 FAQs for ${slug}`);
  }
});

test('getRelatedClauseGuides returns 3 distinct guides excluding current slug', () => {
  const related = getRelatedClauseGuides('uncapped-liability-freelance-contract', 3);
  assert.equal(related.length, 3);
  assert.ok(related.every((g) => g.slug !== 'uncapped-liability-freelance-contract'));
  const slugs = new Set(related.map((g) => g.slug));
  assert.equal(slugs.size, 3);
});
