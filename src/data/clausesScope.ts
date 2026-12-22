import type { ClauseGuide } from './clauseTypes.ts';

export const SCOPE_CLAUSE_GUIDES: ClauseGuide[] = [
  {
    slug: 'unlimited-revisions-scope-creep-clause',
    riskId: 'unlimited_revisions',
    title: 'Unlimited Revisions Clauses in Freelance Contracts: Risks, Redlines & Emails',
    shortTitle: 'Unlimited Revisions & Scope Creep',
    metaDescription:
      'How unlimited revision clauses destroy fixed-fee freelance margins, plus copy-ready 2-round revision cap redlines and polite emails.',
    category: 'Scope & Termination',
    severity: 'HIGH',
    readTime: '4 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'On a fixed-fee $8,500 contract, "unlimited revisions until approved" turns a 4-week project into a 14-week grind—slashing your effective hourly rate by 70%.',
        'Without a defined revision cap, stakeholders who skipped earlier check-ins can jump in at week 5 and demand total redesigns for free.',
        'Cap revisions cleanly at 2 consolidated rounds per milestone, with additional iterations billed at your standard hourly or day rate.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Contractor agrees to perform unlimited revisions and modifications to the Deliverables at no additional cost until Client approves the final product.',
      riskyNotes: [
        'Zero ceiling on labor hours inside a fixed-price quote.',
        'Allows piecemeal, contradictory feedback from multiple stakeholders.',
        'Delays final milestone billing indefinitely.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'REVISION CAP. The fixed fee includes up to two (2) consolidated rounds of reasonable revisions per Deliverable within the agreed SOW scope. Client shall submit each round of feedback as a single consolidated list within five (5) business days. Additional revision rounds or changes outside the original brief shall be billed at Contractor\'s standard rate of $[Rate]/hour upon written approval.',
      safeNotes: [
        'Clearly caps fixed-fee iterations at 2 rounds per deliverable.',
        'Requires consolidated feedback (no scattered Slack drip edits).',
        'Creates a clean paid path for extra polish without awkward conflict.',
      ],
    },
    whyItMatters: {
      heading: 'Why Revision Caps Actually Improve Outcomes for Clients Too',
      paragraphs: [
        'Unlimited revisions invite internal indecision. When a client knows they have 2 structured, consolidated review rounds, they align stakeholders upfront and give sharper, faster feedback—launching sooner.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Friendly 2-Round Cap Request',
        audience: 'Design, web dev, copywriting, and video clients',
        subject: 'Quick tweak to revision rounds in Section 1',
        body: `Hi [Client Name],

Excited to kick off! Looking at Section 1, I noticed the wording currently says "unlimited revisions." To protect our launch date and keep the fixed quote accurate, I include 2 consolidated rounds of revisions per milestone (which is almost always plenty), with any extra rounds billed at $[Rate]/hr only if you request them.

Mind if we update Section 1 with that 2-round cap?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: 3-Round Buffer for Multi-Stakeholder Teams',
        audience: 'Larger teams worried 2 rounds might feel tight',
        subject: 'Re: Revision cap — happy to include 3 rounds',
        body: `Hi [Client Name],

I totally understand wanting extra polish room with multiple reviewers. While I can't leave revisions completely uncapped on a fixed fee, I'm happy to bump it to 3 consolidated rounds per deliverable within the original brief, with any out-of-scope additions quoted separately before work starts.

Does 3 rounds feel comfortable for your team?

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'What counts as a "consolidated round" of revisions?',
        answer:
          'All stakeholders review the deliverable and submit one unified set of non-contradictory notes at once, rather than sending 12 separate emails over two weeks.',
      },
      {
        question: 'Do bug fixes count against revision rounds in software projects?',
        answer:
          'No—genuine defects that break agreed SOW specifications should be fixed under a short warranty window (e.g., 14–30 days), while design changes, new features, or altered requirements count as revisions or change orders.',
      },
      {
        question: 'How many revision rounds do most freelancers include?',
        answer:
          'Two (2) rounds per milestone is the universal freelance standard across web design, branding, copywriting, and product development.',
      },
    ],
  },
  {
    slug: 'missing-change-order-clause-freelance-contract',
    riskId: 'no_change_order',
    title: 'Missing Change-Order Clauses in Freelance Contracts: Risks & Safe Redlines',
    shortTitle: 'Missing Change-Order Mechanism',
    metaDescription:
      'Stop "just one tiny feature" from destroying your fixed-fee project. Add a clean written change-order clause to every freelance SOW.',
    category: 'Scope & Termination',
    severity: 'MEDIUM',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Without a written change-order clause, informal Slack messages and call requests ("can we also add Stripe webhooks?") silently expand your deliverables with no extra pay or timeline adjustment.',
        'When scope creeps without written sign-off, you either eat thousands in unpaid labor or trigger an uncomfortable dispute right before invoicing.',
        'A 3-sentence change-order clause makes pricing out-of-scope additions routine, polite, and automatic.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Omission',
      riskyClause:
        '[Scope section describes general project goals with no written change-order procedure for requests outside the initial Statement of Work.]',
      riskyNotes: [
        'Informal feature requests blur into fixed-fee deliverables.',
        'No automatic deadline extension when client adds new work.',
        'Forces awkward renegotiations mid-project.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'CHANGE ORDERS. Any services, features, or revisions outside the written Statement of Work require a written Change Order (email approval suffices) signed or confirmed by both parties specifying the adjusted fee and delivery schedule prior to Contractor commencing the additional work.',
      safeNotes: [
        'Email approval counts—zero heavy legal bureaucracy.',
        'Adjusts BOTH fee and timeline before extra work starts.',
        'Gives you a friendly contract reference whenever scope expands.',
      ],
    },
    whyItMatters: {
      heading: 'Why Email-Approved Change Orders Keep Client Relationships Warm',
      paragraphs: [
        'A change-order clause isn\'t about saying "no" to clients—it lets you say "Yes, happy to add that! Here\'s the quick +$800 / +2 days email estimate—reply Approved and I\'ll jump right on it."',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Standard Scope Alignment Addition',
        audience: 'All fixed-fee clients and agencies',
        subject: 'Adding a quick change-order line to keep scope clear',
        body: `Hi [Client Name],

The SOW looks super clear. Before signing, mind if we add one standard sentence stating that any extra features added mid-project get a quick email quote and timeline update before I start? It keeps both of us aligned with zero surprises on either side.

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Using Your Change-Order Clause Mid-Project',
        audience: 'Clients requesting an out-of-scope addition mid-build',
        subject: 'Quick scope add-on estimate for [New Feature]',
        body: `Hi [Client Name],

Great idea adding [New Feature]—that will make the launch even stronger! Since it's outside our original SOW, per our change-order clause I can add it for $[Amount] and shift the launch target by [X] days. Just reply "Approved" and I'll fold it straight into this sprint.

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Does a Change Order need a formal PDF signature?',
        answer:
          'No—stating "(email approval suffices)" in the contract lets a simple client email reply ("Approved") serve as a legally binding Change Order in seconds.',
      },
      {
        question: 'Should hourly contracts also have a change-order clause?',
        answer:
          'Hourly contracts should still define a weekly/monthly cap and require written approval before exceeding the budget cap.',
      },
      {
        question: 'What if the client forgets to respond to a change-order quote?',
        answer:
          'Never start out-of-scope work until written confirmation arrives; continue executing the original SOW cleanly.',
      },
    ],
  },
  {
    slug: 'zero-day-termination-for-convenience-clause',
    riskId: 'zero_day_termination',
    title: '24-Hour / Zero-Day Termination for Convenience Clauses: Freelance Redlines',
    shortTitle: 'Zero-Day Termination for Convenience',
    metaDescription:
      'Protect your monthly freelance retainer and booked projects against 24-hour termination without notice or severance. Copy-ready 14–30 day notice redlines.',
    category: 'Scope & Termination',
    severity: 'HIGH',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Allowing a client to terminate "immediately" or on "24 hours notice" wipes out your booked income overnight with zero runway to replace the client.',
        'On retainers, instant termination means you kept your calendar open all month only to get cut on day 3 with no pay for the rest of the month.',
        'Require 14 to 30 days written notice for termination for convenience (with normal billing during the notice period) plus payment for all completed and in-progress work.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Client may terminate this Agreement at any time for convenience upon twenty-four (24) hours written notice without penalty or further payment obligation.',
      riskyNotes: [
        'Zero runway to backfill your schedule.',
        'Cuts off recurring retainer income overnight.',
        'Often paired with zero obligation to pay for partially completed milestones.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'TERMINATION NOTICE. Either party may terminate this Agreement for convenience upon fourteen (14) calendar days\' prior written notice (or thirty (30) days for monthly retainers). During the notice period, Client shall pay for all Services performed, work in progress, and scheduled retainer fees through the effective termination date.',
      safeNotes: [
        'Provides 14–30 days of predictable financial runway.',
        'Makes termination notice mutual rather than one-sided.',
        'Guarantees payment through the end of the notice period.',
      ],
    },
    whyItMatters: {
      heading: 'Why 14–30 Days Notice Protects Both Handover Quality and Cash Flow',
      paragraphs: [
        'A 14-day (or 30-day retainer) notice period doesn\'t trap the client—it gives them clean documentation handover while giving you two to four weeks to line up your next engagement.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Standard 14-Day Mutual Notice Request',
        audience: 'Project and retainer clients',
        subject: 'Quick tweak to termination notice window (Section 4)',
        body: `Hi [Client Name],

Looking at Section 4, termination for convenience is currently set at 24 hours. Because I block dedicated calendar capacity for my clients, could we make termination for convenience mutual with 14 days' written notice (and payment for work completed through the termination date)?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Immediate Exit Allowed With Notice-Period Buyout',
        audience: 'Enterprise legal teams requiring immediate stop-work rights',
        subject: 'Re: Immediate stop-work with 14-day buyout',
        body: `Hi [Client Name],

I understand your team may occasionally need to halt active work immediately for security or strategy reasons. We can keep immediate stop-work rights as long as Client still pays for work completed to date plus the equivalent of 14 days of scheduled fees (or a 25% kill fee on remaining milestones).

Would that balance both sides cleanly?

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'What is the difference between termination for convenience and termination for cause?',
        answer:
          'Termination for convenience lets a party exit for any reason (like budget changes). Termination for cause applies when a party materially breaches the contract and fails to cure it after written notice (typically 7–14 days).',
      },
      {
        question: 'How much notice should a monthly freelance retainer require?',
        answer:
          '30 calendar days written notice (typically effective at the end of the billing cycle) is the market standard for retainers above $2,500/month.',
      },
      {
        question: 'What if the client terminates mid-milestone?',
        answer:
          'Always ensure your termination clause requires pro-rata payment for all work completed and in progress up to the termination date—never just completed milestones.',
      },
    ],
  },
  {
    slug: 'asymmetric-termination-freelance-contract',
    riskId: 'asymmetric_termination',
    title: 'Asymmetric Termination Clauses in Freelance Contracts: Risks & Safe Redlines',
    shortTitle: 'Asymmetric Termination Rights',
    metaDescription:
      'Never sign a contract where the client can quit anytime while you are forbidden from exiting—even if they stop paying or turn abusive.',
    category: 'Scope & Termination',
    severity: 'MEDIUM',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Asymmetric termination clauses let the client walk away at any moment for convenience while forbidding the contractor from terminating prior to full completion.',
        'If a client stops responding for months, misses payments, or becomes hostile, you have no clean contractual exit.',
        'Always make termination rights mutual: both parties get termination for convenience with 14 days notice AND termination for material breach (including non-payment) after a 7–10 day cure period.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Client may terminate this Agreement at any time for convenience. Contractor may not terminate this Agreement prior to full completion and final acceptance of all Services.',
      riskyNotes: [
        'Locks you in permanently even if the client becomes non-responsive or abusive.',
        'Gives you no exit if the client breaches payment terms.',
        'Completely one-sided commercial leverage.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'MUTUAL TERMINATION RIGHTS. Either party may terminate this Agreement for convenience upon fourteen (14) days\' written notice, or immediately upon written notice if the other party commits a material breach (including Client\'s failure to pay undisputed invoices when due) that remains uncured for seven (7) days after written notice.',
      safeNotes: [
        'Symmetric notice rights for both client and contractor.',
        'Explicit right to exit immediately if client fails to cure non-payment.',
        'Clean, professional exit ramp with handover cooperation.',
      ],
    },
    whyItMatters: {
      heading: 'Why Mutual Termination Signals an Equal B2B Partnership',
      paragraphs: [
        'You are an independent business owner, not an indentured employee. Mutual termination rights with a 14-day handover window protect the client from sudden abandonment while ensuring you are never trapped in a toxic or non-paying engagement.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Simple Mutual Termination Request',
        audience: 'Direct clients and agencies',
        subject: 'Making termination rights mutual in Section 4',
        body: `Hi [Client Name],

Section 4 currently lets Client exit for convenience while restricting Contractor from terminating early. I always keep termination rights mutual—14 days' written notice on either side (plus cure rights for material breach/non-payment) so both sides are protected and handover is always smooth.

Good to make Section 4 mutual?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Breach-Only Contractor Exit Compromise (Fixed Short Projects)',
        audience: 'Clients worried about a contractor quitting mid-sprint',
        subject: 'Re: Contractor termination rights for non-payment / breach',
        body: `Hi [Client Name],

I totally understand wanting confidence I'll see this 4-week sprint through to launch! I'm happy to commit to finishing the fixed sprint without convenience termination on my side, provided I retain the explicit right to terminate (and pause work) if an undisputed invoice goes unpaid past 7 days or if Client breaches the agreement.

Does that give your team full peace of mind?

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'If I terminate for convenience, do I have to refund the client?',
        answer:
          'You should refund any unearned portion of prepaid fees for work not yet performed, while keeping fees for completed deliverables handed over cleanly.',
      },
      {
        question: 'Is non-payment automatically a "material breach"?',
        answer:
          'Usually yes, but spelling out "(including Client\'s failure to pay undisputed invoices when due)" removes all ambiguity.',
      },
      {
        question: 'Why do client templates ban contractor termination?',
        answer:
          'Standard corporate procurement templates are drafted defensively by client counsel to prevent vendor lock-in failures—most accept mutual termination immediately once flagged.',
      },
    ],
  },
  {
    slug: 'auto-renewal-trap-freelance-contract',
    riskId: 'auto_renewal_trap',
    title: 'Auto-Renewal Traps in Freelance Contracts: Risks, Safe Redlines & Emails',
    shortTitle: 'Auto-Renewal Lock-In Traps',
    metaDescription:
      'Avoid getting locked into outdated freelance rates for another year due to 60-day auto-renewal windows. Copy-ready safe redlines.',
    category: 'Scope & Termination',
    severity: 'MEDIUM',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Auto-renewal clauses with long 30–60+ day opt-out windows can silently lock you into last year\'s hourly or retainer rate for another 6–12 months if you miss a calendar reminder.',
        'If your rates rise 20% or your schedule fills with higher-value work, an evergreen lock-in restricts your freedom.',
        'Switch to written mutual renewal (opt-in) or month-to-month rollover with a short 14-day cancellation notice and annual rate-review rights.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'This Agreement shall automatically renew for successive twelve (12) month terms at the same rates unless either party delivers written notice of non-renewal at least sixty (60) days prior to expiration.',
      riskyNotes: [
        'Locks in old pricing automatically for a full extra year.',
        '60-day opt-out window is easy to miss.',
        'Restricts capacity flexibility for solo contractors.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'RENEWAL. Following the initial term, this Agreement shall renew only upon mutual written agreement (email confirmation suffices) or continue on a flexible month-to-month basis terminable by either party upon fourteen (14) days\' written notice. Contractor may adjust rates for any renewal period upon thirty (30) days\' prior written notice.',
      safeNotes: [
        'Eliminates silent 12-month rate lock-ins.',
        'Keeps continuing retainers effortless via month-to-month flexibility.',
        'Preserves your right to adjust rates with 30 days notice.',
      ],
    },
    whyItMatters: {
      heading: 'Why Opt-In or Month-to-Month Renewal Fits Independent Contractors',
      paragraphs: [
        'SaaS companies love 60-day annual auto-renewals, but freelance capacity and pricing evolve quickly. A simple month-to-month continuation with 14–30 days notice keeps long-term clients happy without trapping your rates.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Switch to Month-to-Month Rollover',
        audience: 'Retainer and ongoing consulting clients',
        subject: 'Quick tweak to renewal wording in Section 4',
        body: `Hi [Client Name],

I noticed the agreement has a 12-month automatic renewal with a 60-day notice window. Would you be okay shifting that to an automatic month-to-month rollover after the initial term (with 14–30 days notice on either side and an annual rate check-in)? It keeps things seamless without locking either of us into a blind renewal window.

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Keep Annual Renewal With Rate Adjustment & Reminder',
        audience: 'Enterprise clients needing annual PO continuity',
        subject: 'Re: Annual renewal term — adding 15-day notice & rate review',
        body: `Hi [Client Name],

Happy to keep an annual renewal structure if that simplifies your annual PO process—could we shorten the non-renewal window to 15 days and confirm that renewal rates are subject to mutual written confirmation at least 30 days prior?

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Isn\'t auto-renewal good for freelancers because it locks in client revenue?',
        answer:
          'Only if the client cannot also terminate for convenience! Most client templates pair a 12-month auto-renewal with a client-only 14-day termination clause—meaning only YOU are locked into old rates.',
      },
      {
        question: 'How often should freelancers review rates on long retainers?',
        answer:
          'At least once every 12 months with 30–60 days advance notice.',
      },
      {
        question: 'Does email confirmation count as mutual written renewal?',
        answer:
          'Yes, explicitly noting "(email confirmation suffices)" keeps renewals fast and frictionless.',
      },
    ],
  },
  {
    slug: 'strict-subcontracting-ban-clause',
    riskId: 'strict_subcontracting_ban',
    title: 'Strict Subcontracting Bans in Freelance Contracts: Risks & Safe Redlines',
    shortTitle: 'Blanket Subcontracting Ban',
    metaDescription:
      'How blanket subcontracting bans block freelancers from using specialist helpers or scaling into a studio, plus safe approval-based redlines.',
    category: 'Scope & Termination',
    severity: 'LOW',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'A blanket ban on subcontracting prohibits you from bringing in a QA tester, copyeditor, illustrator, or junior assistant—even under your direct supervision and NDA.',
        'It also creates tax/misclassification friction in some jurisdictions where the right to delegate work is a key marker of genuine independent contractor status.',
        'Allow subcontracting with prior written consent (not unreasonably withheld) while you remain 100% responsible for quality, IP, and confidentiality.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Contractor shall perform all Services personally and is strictly prohibited from delegating or subcontracting any portion of the Services to any third party under any circumstances.',
      riskyNotes: [
        'Prevents getting specialist help (e.g., QA, motion, accessibility audit) to hit deadlines.',
        'Creates a single point of failure if you get sick.',
        'Undermines independent business autonomy.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'SUBCONTRACTORS. Contractor may engage qualified assistants or subcontractors to assist with portions of the Services upon Client\'s prior written approval (not to be unreasonably withheld), provided that Contractor remains fully responsible for all Deliverables, IP assignment, and confidentiality obligations of such subcontractors.',
      safeNotes: [
        'Client retains visibility and reasonable approval.',
        'You stay accountable for quality and NDA compliance.',
        'Lets you scale cleanly or bring in specialists when needed.',
      ],
    },
    whyItMatters: {
      heading: 'Why Approval-Based Delegation Protects Client Quality and Your Growth',
      paragraphs: [
        'Clients add subcontracting bans because they don\'t want you secretly outsourcing their project to an unvetted random person. Requiring their prior written approval (not unreasonably withheld) while you stay 100% accountable solves their fear completely.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Approval-Based Subcontracting Tweak',
        audience: 'Direct clients and agencies',
        subject: 'Quick clarification on specialist support / subcontracting',
        body: `Hi [Client Name],

I'll be leading and doing the core work personally, of course! In Section [X], could we adjust the blanket subcontracting ban to allow specialist helpers (like QA or illustration support if ever needed) with your prior written approval, with me staying 100% responsible for quality and NDA?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Pre-Approved Team Member List',
        audience: 'Enterprise security/compliance teams',
        subject: 'Re: Pre-approving specialist support under NDA',
        body: `Hi [Client Name],

Totally respect your security controls. I'm happy to work personally on the project and only involve any specialist assistant if pre-approved in writing by your team and bound by matching confidentiality and IP terms.

Let me know if that wording works for compliance.

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Does a subcontracting ban matter if I work completely solo?',
        answer:
          'Even solo freelancers sometimes hire a proofreader, voice actor, QA tester, or backup developer during illness. Having an approval-based clause keeps your options open.',
      },
      {
        question: 'Who is liable if my subcontractor makes a mistake?',
        answer:
          'Under the safe redline, you remain responsible to the client—which is why you should always sign a matching back-to-back contractor NDA and IP assignment with your own helpers.',
      },
      {
        question: 'Why does delegation relate to worker classification?',
        answer:
          'In the UK (IR35) and several US tests, the right to substitute or delegate work is a recognized indicator of running an independent business rather than being a disguised employee.',
      },
    ],
  },
];
