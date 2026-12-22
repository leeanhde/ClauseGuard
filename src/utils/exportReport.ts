import type { ContractSummary, Finding } from '../../shared/types.ts';

/**
 * Generates a single polite, consolidated negotiation email combining all
 * unlocked findings so freelancers can send one clean message to their client.
 */
export function buildCombinedNegotiationEmail(
  summary: ContractSummary,
  findings: Finding[]
): string {
  const topItems = findings.filter((f) => f.severity === 'HIGH' || f.severity === 'MEDIUM');
  const selected = topItems.length > 0 ? topItems : findings;

  const bullets = selected
    .map((f, idx) => {
      const actionLine = f.suggested_redline.replace(/\s+/g, ' ').trim();
      return `${idx + 1}. ${f.clause_title} (${f.section_reference})\n   Proposed wording: "${actionLine}"`;
    })
    .join('\n\n');

  return `Subject: Quick commercial tweaks on the ${summary.document_type} before signing

Hi [Client Name],

Thanks for sending over the ${summary.document_type}. Scope and timelines look great, and I'm excited to get started.

Before I countersign, I reviewed the commercial terms against my standard freelance business policies and would love to align on ${selected.length} quick point${selected.length === 1 ? '' : 's'} so everything is clear for both sides:

${bullets}

None of these change our deliverables or schedule—they are just my standard commercial terms for cash flow, background IP, and liability caps. If these look good on your end, feel free to drop them in or let me know and I can send back a redlined copy to sign today.

Best regards,
[Your Name]`;
}

/**
 * Generates a clean plain-text redline sheet ready to paste into Word or Google Docs comments.
 */
export function buildRedlineTextDocument(
  sourceLabel: string,
  summary: ContractSummary,
  findings: Finding[]
): string {
  const header = [
    'CLAUSEGUARD COMMERCIAL RISK & REDLINE SUMMARY',
    `Document: ${sourceLabel} (${summary.document_type})`,
    `Risk Score: ${summary.overall_risk_score}/100 (${summary.risk_level})`,
    `Flags: ${summary.high_risk_count} High | ${summary.medium_risk_count} Medium | ${summary.low_risk_count} Low`,
    '',
    'DISCLAIMER: Informational commercial analysis only. Not legal advice. Verify all quotes against your original document.',
    '='.repeat(72),
    '',
    `EXECUTIVE SUMMARY:\n${summary.executive_summary}`,
    '',
  ].join('\n');

  const body = findings
    .map((f, idx) => {
      const lines = [
        `${idx + 1}. [${f.severity}] ${f.clause_title}`,
        `   Category: ${f.category} | Section: ${f.section_reference} | Type: ${
          f.finding_type === 'missing_protection' ? 'Missing Protection' : 'Toxic Clause'
        }`,
      ];
      if (f.exact_quote) {
        lines.push(`   Original Quote: "${f.exact_quote}"`);
      }
      lines.push(`   Why It Hurts: ${f.why_it_hurts}`);
      lines.push(`   Suggested Redline:\n   ${f.suggested_redline}`);
      lines.push(`   Negotiation Email Snippet:\n   ${f.negotiation_email}`);
      lines.push('-'.repeat(72));
      return lines.join('\n');
    })
    .join('\n\n');

  return `${header}\n${body}\n`;
}
