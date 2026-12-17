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
  title: string;
  shortTitle: string;
  metaDescription: string;
  category: string;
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

export const CLAUSE_GUIDES: ClauseGuide[] = [
  {
    slug: 'uncapped-liability-freelance-contract',
    title: 'Uncapped Liability in Freelance Contracts: Risks, Safe Redlines & Email Template',
    shortTitle: 'Uncapped Liability in Freelance Contracts',
    metaDescription:
      'Learn why uncapped liability clauses in freelance contracts can expose personal savings to $500,000+ claims, with copy-ready safe redlines and client negotiation email templates.',
    category: 'Liability & Restrictions',
    severity: 'HIGH',
    readTime: '4 min read',
    updatedDate: 'December 17, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Without a liability cap, a $5,000 freelance project can legally expose your personal bank account, home equity, or LLC assets to $500,000+ in consequential damage claims if a client blames your work for lost revenue or downtime.',
        'Enterprise procurement templates routinely leave contractor liability uncapped by default—not out of malice, but because their template was copied from a Fortune 500 vendor agreement.',
        'Market-standard freelance agreements cap total financial liability at the total fees actually paid by the client under the agreement (or fees paid in the preceding 6–12 months), and explicitly exclude indirect or consequential damages.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Contractor shall indemnify, defend, and hold harmless Client from any and all claims, damages, losses, lost profits, and legal fees arising out of or related to this Agreement or the Services, with no limit or cap on Contractor\'s financial liability.',
      riskyNotes: [
        'Zero financial ceiling—your downside is literally unlimited on a fixed-fee engagement.',
        'Includes "lost profits" and "any and all claims", exposing you to speculative downstream business losses.',
        'Forces you to pay the client\'s defense legal fees upfront before fault is even proven.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'LIMITATION OF LIABILITY. TO THE MAXIMUM EXTENT PERMITTED BY LAW, NEITHER PARTY SHALL BE LIABLE TO THE OTHER FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUE. CONTRACTOR\'S TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATED TO THIS AGREEMENT, WHETHER IN CONTRACT, TORT, OR OTHERWISE, SHALL NOT EXCEED THE TOTAL FEES ACTUALLY PAID BY CLIENT TO CONTRACTOR UNDER THE APPLICABLE STATEMENT OF WORK DURING THE TWELVE (12) MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO THE CLAIM.',
      safeNotes: [
        'Caps maximum aggregate exposure at fees actually paid under the project/SOW.',
        'Excludes speculative indirect, consequential, and lost-profit claims for both sides.',
        'Standard commercial phrasing widely accepted by startup founders and agency legal teams.',
      ],
    },
    whyItMatters: {
      heading: 'Why Clients Accept a Fee-Based Liability Cap Almost Every Time',
      paragraphs: [
        'Independent contractors price engagements around labor and deliverables—not around underwriting enterprise business risk. When an agency or SaaS company asks a solo developer, designer, or consultant to carry unlimited liability on an $8,500 contract, the risk-to-reward ratio is fundamentally broken.',
        'Even if you carry professional liability (Errors & Omissions) insurance, most policies exclude purely contractual assumptions of unlimited indemnity or cap payouts at your policy limit. Asking for a clean mutual exclusion of consequential damages plus a 1x (or 2x) fee cap signals commercial maturity and rarely slows down a deal.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Polite & Collaborative (Best for Direct Clients & Startups)',
        audience: 'Direct founders, marketing leads, and small-to-midsize agencies',
        subject: 'Quick commercial tweak on Section 6 before I sign',
        body: `Hi [Client Name],

Thanks for sending over the agreement—everything on scope, milestones, and timeline looks great, and I'm excited to kick off.

Before I countersign, I noticed Section 6 (Liability & Indemnification) currently leaves contractor liability uncapped. As an independent contractor, my standard business policy requires capping aggregate liability at the total fees paid under the engagement and excluding consequential damages (such as lost profits), which is standard for project-based consulting.

Here is the clean replacement language I normally use:

"Neither party shall be liable for indirect, incidental, or consequential damages, and Contractor's total aggregate liability under this Agreement shall not exceed the total fees actually paid by Client to Contractor under the applicable SOW."

If that works on your end, feel free to drop it in or let me know and I can send back a redlined copy to sign today.

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Firm Pushback (2x Fee Cap or E&O Insurance Limit)',
        audience: 'Enterprise procurement teams or in-house counsel pushing back on a 1x cap',
        subject: 'Re: Liability cap language — proposed compromise',
        body: `Hi [Client Name / Legal Team],

Thank you for reviewing the redline. I understand your team needs reasonable coverage for direct damages on this engagement.

While I cannot accept unlimited liability on a fixed-fee contract (my business insurance and risk policy strictly prohibit uncapped contractual exposure), I'm happy to meet in the middle with either of the following standard compromises:

1. Cap aggregate liability at two times (2x) the total fees paid under this Statement of Work; OR
2. Cap aggregate liability at the available payout limits of my active Professional Liability (E&O) insurance policy for covered claims, while keeping consequential and indirect damages mutually excluded.

Please let me know which option aligns best with your procurement guidelines so we can finalize and stay on schedule for our kickoff date.

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Does forming an LLC completely protect me from an uncapped liability clause?',
        answer:
          'No. While an LLC can help separate personal assets from business liabilities in many situations, an uncapped claim can still wipe out your entire business bank account, receivables, and company IP—and clients can sometimes allege personal negligence or seek personal guarantees if corporate formalities are not strictly maintained. A written contractual cap is your primary commercial line of defense.',
      },
      {
        question: 'What is the market-standard liability cap for freelancers and independent contractors?',
        answer:
          'For most freelance software, design, marketing, and consulting contracts under $50,000, the market standard is 1x total fees actually paid under the agreement (or fees paid during the prior 6 to 12 months for retainers), paired with a mutual waiver of indirect and consequential damages. Enterprise clients occasionally negotiate up to 2x fees or your E&O insurance policy limit.',
      },
      {
        question: 'Will asking for a liability cap make a client walk away from my project?',
        answer:
          'Almost never. Most uncapped liability clauses appear simply because the client reused a generic template drafted by counsel years ago. Framing the request calmly around standard business policy and insurance requirements makes it a routine commercial adjustment rather than a hostile argument.',
      },
    ],
  },
];

export function getClauseGuideBySlug(slug: string): ClauseGuide | undefined {
  return CLAUSE_GUIDES.find((guide) => guide.slug === slug);
}
