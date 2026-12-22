import type { ClauseGuide } from './clauseTypes.ts';

export const LIABILITY_CLAUSE_GUIDES: ClauseGuide[] = [
  {
    slug: 'uncapped-liability-freelance-contract',
    riskId: 'uncapped_liability',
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
        "Contractor shall indemnify, defend, and hold harmless Client from any and all claims, damages, losses, lost profits, and legal fees arising out of or related to this Agreement or the Services, with no limit or cap on Contractor's financial liability.",
      riskyNotes: [
        'Zero financial ceiling—your downside is literally unlimited on a fixed-fee engagement.',
        'Includes "lost profits" and "any and all claims", exposing you to speculative downstream business losses.',
        "Forces you to pay the client's defense legal fees upfront before fault is even proven.",
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        "LIMITATION OF LIABILITY. TO THE MAXIMUM EXTENT PERMITTED BY LAW, NEITHER PARTY SHALL BE LIABLE TO THE OTHER FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUE. CONTRACTOR'S TOTAL AGGREGATE LIABILITY ARISING OUT OF OR RELATED TO THIS AGREEMENT, WHETHER IN CONTRACT, TORT, OR OTHERWISE, SHALL NOT EXCEED THE TOTAL FEES ACTUALLY PAID BY CLIENT TO CONTRACTOR UNDER THE APPLICABLE STATEMENT OF WORK DURING THE TWELVE (12) MONTHS IMMEDIATELY PRECEDING THE EVENT GIVING RISE TO THE CLAIM.",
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
  {
    slug: 'one-sided-indemnification-freelance-contract',
    riskId: 'one_sided_indemnity',
    title: 'One-Sided Indemnification Clauses in Freelance Contracts: Risks & Safe Redlines',
    shortTitle: 'One-Sided Indemnification',
    metaDescription:
      'Stop agreeing to pay a client\'s legal bills for claims you didn\'t cause. Copy-ready mutual, fault-based indemnification redlines and emails.',
    category: 'Liability & Restrictions',
    severity: 'HIGH',
    readTime: '4 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Broad indemnity clauses force you to "indemnify, defend, and hold harmless Client from any and all claims arising out of or related to this Agreement"—even if the claim stems from materials the client supplied to you.',
        'The word "defend" is especially dangerous: it obligates you to pay the client\'s lawyers upfront the moment someone threatens a lawsuit, even if you did nothing wrong.',
        'Make indemnification mutual, tie it strictly to third-party claims finally determined to be caused by gross negligence, willful misconduct, or direct IP infringement of your original work, and subject it to your liability cap.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Contractor shall indemnify, defend, and hold harmless Client and its affiliates from any and all claims, allegations, damages, and attorneys\' fees arising out of or related to the Services.',
      riskyNotes: [
        'Covers mere "allegations" before fault is proven.',
        'Forces upfront payment of client legal defense fees ("defend").',
        'No reciprocal protection if client gives you unlicensed photos, data, or specs.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'MUTUAL INDEMNIFICATION. Each party shall indemnify the other against direct third-party claims finally adjudicated by a court of competent jurisdiction to result from the indemnifying party\'s gross negligence, willful misconduct, or material infringement of third-party intellectual property rights (excluding any materials, data, or instructions supplied by the other party). Contractor\'s indemnification obligations remain subject to the Limitation of Liability cap in this Agreement.',
      safeNotes: [
        'Makes indemnification mutual (protects you if client supplies infringing assets).',
        'Eliminates upfront "defend" obligation on unproven allegations.',
        'Keeps indemnity under your overall fee-based liability cap.',
      ],
    },
    whyItMatters: {
      heading: 'Why "Defend" + Client-Supplied Assets Is a Hidden Trap',
      paragraphs: [
        'Imagine a client hands you stock photos, brand copy, or customer data to put into a website—and six months later the true copyright holder sues the client. Under a one-sided indemnity clause, you could end up funding their defense unless client-supplied materials are explicitly excluded and covered by mutual indemnity.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Mutual & Fault-Based Indemnity Request',
        audience: 'Direct clients, startups, and agencies',
        subject: 'Making indemnification mutual in Section 6',
        body: `Hi [Client Name],

In Section 6, the indemnification clause currently applies one-way to "any and all claims" related to the agreement. Could we make it mutual—so I cover third-party claims caused by my original work/gross negligence (up to our liability cap), and Client covers claims arising from assets, data, or instructions Client provides to me?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Removing the Upfront "Defend" Obligation',
        audience: 'Enterprise legal teams',
        subject: 'Re: Indemnity wording — insurance compliance note',
        body: `Hi [Client Name / Legal Team],

My professional liability (E&O) insurance policy restricts assuming an upfront contractual duty to "defend" unproven claims or uncapped third-party indemnity. If we narrow indemnity to mutually covered third-party claims resulting from proven fault/IP infringement (excluding client-provided materials) and keep it under our agreed liability cap, my insurer can clear this right away.

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Does E&O insurance cover contractual indemnification?',
        answer:
          'Standard E&O policies cover your own professional negligence—NOT broad contractual promises to defend a client regardless of fault. Overbroad indemnity clauses can leave you personally exposed even if you pay for insurance.',
      },
      {
        question: 'Why should client-supplied assets be excluded?',
        answer:
          'Because you cannot audit whether a client actually paid for the fonts, photos, datasets, or copy they send you to integrate.',
      },
      {
        question: 'Should indemnity be subject to the Limitation of Liability cap?',
        answer:
          'Yes! Otherwise, an uncapped indemnity clause acts as a backdoor that completely erases your liability cap.',
      },
    ],
  },
  {
    slug: 'overbroad-non-compete-freelance-contract',
    riskId: 'overbroad_non_compete',
    title: 'Overbroad Non-Compete Clauses in Freelance Contracts: Risks & Safe Redlines',
    shortTitle: 'Overbroad Non-Compete Clauses',
    metaDescription:
      'Stop a single $5,000 client from banning you from working in your entire industry for 2 years. Copy-ready NDA replacement redlines.',
    category: 'Liability & Restrictions',
    severity: 'HIGH',
    readTime: '4 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Overbroad non-competes forbid you from serving any business in an entire sector (like "technology", "SaaS", or "e-commerce") for 12–24 months—effectively banning you from earning a living.',
        'Unlike full-time executives with severance packages, freelancers build specialized industry niches and cannot afford to lock themselves out of their own market for one project.',
        'Replace industry non-competes with a strong Confidentiality / NDA clause (plus at most a narrow 3–6 month restriction on 2–3 specifically named direct competitors if heavily paid).',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'During the term of this Agreement and for twenty-four (24) months thereafter, Contractor shall not directly or indirectly provide web design or software development services to any business operating in the technology or e-commerce sector worldwide.',
      riskyNotes: [
        'Bans you from your entire profession worldwide for 2 full years.',
        'Pays zero garden-leave or exclusivity fee for taking you off the market.',
        'Even where unenforceable, the threat of a cease-and-desist letter can scare away future clients.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'NON-EXCLUSIVITY & CONFIDENTIALITY. Contractor is an independent business providing similar services to other clients in the same and adjacent industries. Nothing in this Agreement restricts Contractor from working with other clients, provided Contractor strictly protects Client\'s Confidential Information and never uses Client\'s proprietary materials for any third party.',
      safeNotes: [
        'Protects what the client actually cares about: their trade secrets and data.',
        'Preserves your right to earn a living in your niche.',
        'Standard commercial stance for independent contractors.',
      ],
    },
    whyItMatters: {
      heading: 'What Clients Really Want Is an NDA—Not to Bankrupt Your Niche',
      paragraphs: [
        'Most clients drop a non-compete into a contractor contract out of habit from their employee handbook. When you explain that you are an independent specialist serving multiple companies and will strictly guard their Confidential Information under NDA, 9 out of 10 clients strike the non-compete immediately.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Strike Non-Compete & Reaffirm Strong NDA',
        audience: 'Direct clients, startups, and agencies',
        subject: 'Quick note on the non-compete clause (Section 5)',
        body: `Hi [Client Name],

I noticed Section 5 includes a 24-month worldwide non-compete across the tech/e-commerce sector. As an independent specialist, working across multiple clients in this space is how I run my business—so I can't sign industry-wide non-competes.

I take confidentiality seriously and am 100% committed to a strict NDA protecting your proprietary code, data, and strategy. Could we remove Section 5 and rely on the confidentiality terms instead?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Named Direct-Competitor Compromise (Only for High-Value Deals)',
        audience: 'Enterprise clients insisting on some competitive wall',
        subject: 'Re: Narrowing non-compete to named direct competitors',
        body: `Hi [Client Name],

While I can't accept a broad sector-wide non-compete, if your team needs a narrow competitive wall for this engagement, I'm happy to agree not to work for up to three (3) specifically named direct competitors strictly during the active project term (or for 90 days after) while maintaining full NDA confidentiality indefinitely.

Would listing 2–3 named competitors work for your legal team?

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Aren\'t non-competes unenforceable in places like California anyway?',
        answer:
          'Even in states or countries where broad non-competes are void, signing one invites legal threats, delayed payments, and expensive defense letters. Never sign a toxic clause hoping a judge will rescue you later.',
      },
      {
        question: 'What if a client insists on locking me out of their industry for 12 months?',
        answer:
          'Price the restriction like an exclusivity buyout—if they want you off the market for a year, they need to pay a full-year exclusivity retainer.',
      },
      {
        question: 'Does a strong NDA protect the client just as well?',
        answer:
          'Yes. Confidentiality and non-use obligations legally prohibit sharing trade secrets, customer lists, pricing, or proprietary roadmaps without barring you from serving the industry.',
      },
    ],
  },
  {
    slug: 'aggressive-non-solicit-freelance-contract',
    riskId: 'aggressive_non_solicit',
    title: 'Aggressive Non-Solicitation Clauses in Freelance Contracts: Risks & Redlines',
    shortTitle: 'Aggressive Non-Solicitation Clauses',
    metaDescription:
      'Prevent overbroad non-solicit clauses from blocking inbound work from a client\'s entire vendor or customer ecosystem. Safe redlines included.',
    category: 'Liability & Restrictions',
    severity: 'MEDIUM',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'A fair non-solicit stops you from poaching the specific client contacts an agency introduced you to. An aggressive non-solicit bans working with ANY customer, vendor, or partner of a giant company for 2+ years—even ones you knew beforehand or who find you inbound.',
        'If you subcontract for an agency that serves Fortune 500 brands, an overbroad non-solicit could accidentally ban you from working with dozens of unrelated companies.',
        'Narrow non-solicitation to 6–12 months, limited strictly to specific individuals/accounts you directly served during the engagement, with carve-outs for pre-existing relationships and general inbound inquiries.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'For thirty-six (36) months after termination, Contractor shall not directly or indirectly solicit, accept work from, or engage with any current, past, or prospective customer, partner, or vendor of Client.',
      riskyNotes: [
        'Covers "prospective" customers and vendors you don\'t even know exist.',
        'Bans accepting unsolicited inbound inquiries.',
        '36-month duration is excessively long for freelance work.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'NARROW NON-SOLICITATION. During the term and for twelve (12) months thereafter, Contractor shall not knowingly and directly solicit for competing services any specific end-client account to which Contractor was directly introduced by Client under this Agreement. This restriction excludes: (a) Contractor\'s pre-existing relationships, and (b) unsolicited inbound inquiries or general public marketing.',
      safeNotes: [
        'Respects agency introductions fairly for 12 months.',
        'Carves out pre-existing relationships and unsolicited inbound leads.',
        'Removes unknowable "prospective customer" traps.',
      ],
    },
    whyItMatters: {
      heading: 'Why Agencies Respect a Clean, Narrow Non-Solicit',
      paragraphs: [
        'Agencies genuinely fear subcontractors going around their back to poach the end client they introduced. Agreeing not to directly poach the exact accounts they introduced you to—while carving out your own prior clients and inbound leads—builds immediate trust.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Fair Agency-Friendly Narrowing Request',
        audience: 'Subcontracting agencies and consulting firms',
        subject: 'Quick clarification on non-solicitation scope',
        body: `Hi [Client Name],

I completely respect protecting your client relationships and never poach agency accounts. In Section [X], the non-solicit currently covers all "prospective customers and vendors" for 3 years. Could we narrow it to 12 months covering the specific end-client accounts you directly introduce me to, with standard carve-outs for my pre-existing contacts and unsolicited inbound inquiries?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: 6-Month Direct-Contact Limit',
        audience: 'Short-term project engagements',
        subject: 'Re: Non-solicit duration for short project',
        body: `Hi [Client Name],

Since this is a short 4-week engagement, could we align the non-solicit to 6 months covering only the specific team members and accounts I directly work with during the project, excluding prior relationships and general inbound inquiries?

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Why is "accept work from" worse than "solicit"?',
        answer:
          'If a former client contact moves to a brand-new company and emails you organically, "solicit" allows accepting inbound business, whereas "accept work from" can restrict even unsolicited work.',
      },
      {
        question: 'What is a fair non-solicitation duration for freelancers?',
        answer:
          '6 to 12 months following the end of the project is market standard; 24–36 months is excessive.',
      },
      {
        question: 'Should I list pre-existing clients if working with a competitor agency?',
        answer:
          'You don\'t need to expose confidential client names—just include the general carve-out for "pre-existing commercial relationships documented prior to the Effective Date."',
      },
    ],
  },
  {
    slug: 'exclusivity-clause-freelance-contract',
    riskId: 'exclusivity_clause',
    title: 'Exclusivity Clauses in Freelance Contracts: Risks, Safe Redlines & Emails',
    shortTitle: 'Unpaid Exclusivity Clauses',
    metaDescription:
      'Never give a part-time freelance client 100% exclusivity without full-time guaranteed pay. Copy-ready non-exclusivity redlines.',
    category: 'Liability & Restrictions',
    severity: 'HIGH',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'An exclusivity clause prevents you from taking on other clients during the engagement—turning you into a de facto employee without benefits, severance, or guaranteed full-time hours.',
        'If the client pauses work or gives you only 10 hours a week while holding exclusivity, your income collapses.',
        'Always confirm explicitly that the relationship is non-exclusive—or charge a full-time guaranteed monthly retainer for true exclusivity.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'During the term of this Agreement, Contractor shall devote Contractor\'s full business time exclusively to Client and shall not perform services for any other client without Client\'s prior written consent.',
      riskyNotes: [
        'Bans secondary clients without guaranteeing full-time 40-hour/week income.',
        'Creates worker misclassification risk for both you and the client.',
        'Leaves you with zero pipeline when the contract ends.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'NON-EXCLUSIVE ENGAGEMENT. This Agreement is non-exclusive. Contractor remains free to market and perform services for other clients during the term of this Agreement, provided such work does not breach Contractor\'s confidentiality obligations or delay the agreed delivery schedule.',
      safeNotes: [
        'Confirms genuine independent contractor status.',
        'Reassures the client that their milestones and confidentiality remain protected.',
        'Preserves your multi-client income safety net.',
      ],
    },
    whyItMatters: {
      heading: 'Exclusivity Has a Price Tag: Full-Time Guaranteed Retainer',
      paragraphs: [
        'Real exclusivity is a premium product. If a client truly needs 100% of your weekly capacity reserved exclusively for them, quote a dedicated full-time retainer with a minimum 3-month commitment and 30-day termination notice.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Standard Non-Exclusivity Clarification',
        audience: 'Part-time, project, and retainer clients',
        subject: 'Quick tweak to exclusivity wording in Section 5',
        body: `Hi [Client Name],

I noticed Section 5 currently requires full-time exclusivity during the project. As an independent contractor, I balance multiple clients (while always hitting agreed milestones and keeping everything strictly confidential). Could we switch that line to standard non-exclusive contractor wording?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Dedicated Exclusivity Retainer Quote',
        audience: 'Clients genuinely asking for 100% dedicated availability',
        subject: 'Re: Pricing for a dedicated exclusive retainer',
        body: `Hi [Client Name],

If your team specifically needs 100% exclusive availability without other clients on my plate, I can offer a dedicated full-time exclusivity retainer at $[Full-Time Monthly Rate]/month with a 3-month minimum commitment. Otherwise, at the current project quote, we'll keep the engagement non-exclusive with full commitment to our agreed milestones.

Let me know which option fits your budget best!

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Why is exclusivity risky for the client too?',
        answer:
          'In the US, UK, and EU, forcing an independent contractor to work exclusively for one company is one of the top triggers for tax authorities reclassifying the contractor as a misclassified employee.',
      },
      {
        question: 'Should I disclose my other clients to prove there is no conflict?',
        answer:
          'No—never breach another client\'s NDA. Simply warrant that you have no conflicting obligations that prevent delivering the SOW.',
      },
      {
        question: 'What if the exclusivity only applies to direct competitors?',
        answer:
          'A narrow, active-term restriction on 2–3 specifically named direct competitors can be reasonable on large engagements—just avoid blanket exclusivity across all clients.',
      },
    ],
  },
  {
    slug: 'unfavorable-venue-jurisdiction-freelance-contract',
    riskId: 'unfavorable_venue',
    title: 'Unfavorable Venue & Distant Jurisdiction Clauses: Freelance Redlines & Emails',
    shortTitle: 'Unfavorable Dispute Venue',
    metaDescription:
      'Avoid getting forced to litigate a $4,000 invoice in a distant state or foreign country. Copy-ready remote arbitration & small-claims redlines.',
    category: 'Liability & Restrictions',
    severity: 'LOW',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Exclusive venue clauses force all disputes into courts located in the client\'s distant city or country—making it financially impossible to pursue an unpaid $5,000 invoice due to travel and local counsel fees.',
        'For cross-border or remote freelance work, exclusive in-person court litigation heavily favors whichever party has deeper pockets.',
        'Add remote/online arbitration (or mutual video mediation first) plus a carve-out allowing either party to use local small-claims court for unpaid invoices.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Any dispute arising out of this Agreement shall be litigated exclusively in the state or federal courts located in [Client\'s Distant City], and Contractor irrevocably waives any objection to venue or inconvenient forum.',
      riskyNotes: [
        'Hiring out-of-state or foreign attorneys costs more than most freelance invoices.',
        'Blocks convenient remote arbitration or small-claims collection.',
        'Creates asymmetric leverage during payment disputes.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'DISPUTE RESOLUTION. Before filing formal proceedings, the parties agree to attempt good-faith resolution via video conference within ten (10) business days. Any unresolved dispute may be resolved by binding remote/online arbitration (conducted via video conference) or, for unpaid invoice claims within statutory limits, in small-claims court—without requiring in-person travel.',
      safeNotes: [
        'Fast 10-day executive call resolves 95% of disputes for free.',
        'Allows remote video arbitration instead of expensive travel.',
        'Preserves small-claims access for straightforward unpaid invoices.',
      ],
    },
    whyItMatters: {
      heading: 'Why Remote Arbitration Saves Both Sides Thousands',
      paragraphs: [
        'Even clients rarely want to spend $25,000 in court fees over a $6,000 scope disagreement. Adding a short good-faith negotiation step and remote arbitration option keeps dispute resolution fast, private, and affordable for both parties.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Remote Arbitration Option Request',
        audience: 'Out-of-state and international clients',
        subject: 'Quick tweak to remote dispute resolution',
        body: `Hi [Client Name],

Since we're working remotely across different locations, could we add a quick option for remote/online arbitration (after a 10-day good-faith call) instead of requiring exclusive in-person litigation in [Client City]? It keeps things fast and low-cost for both sides if anything ever came up.

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Keep Governing Law, Add Remote Proceeding & Small-Claims Carve-Out',
        audience: 'Enterprise legal teams refusing to change governing law',
        subject: 'Re: Governing law — happy to keep [State] law with remote proceedings',
        body: `Hi [Client Name / Legal Team],

Totally fine keeping [Client State] governing law. My only minor tweak is allowing remote video proceedings / online arbitration (or small-claims filing for straightforward unpaid invoices) so neither side has to buy plane tickets over a minor billing issue.

Does that work for counsel?

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Is governing law the same as venue?',
        answer:
          'No. Governing law decides WHICH state or country\'s rules interpret the contract; venue decides WHERE you physically have to appear. Agreeing to a client\'s governing law is usually fine if you allow remote arbitration for venue.',
      },
      {
        question: 'Should I fight hard over a venue clause on a small $2,000 project?',
        answer:
          'Venue is LOW priority compared to payment deposits, IP-on-payment, and liability caps. Protect yourself first with a 50% upfront deposit and milestone billing so you never need a courtroom in the first place.',
      },
      {
        question: 'Does online arbitration actually exist for freelance disputes?',
        answer:
          'Yes—providers like AAA, JAMS, FairClaims, and ICC offer streamlined remote/document-only commercial arbitration specifically designed for lower-dollar B2B disputes.',
      },
    ],
  },
];
