import type { ClauseGuide } from './clauseTypes.ts';

export const PAYMENT_CLAUSE_GUIDES: ClauseGuide[] = [
  {
    slug: 'net-60-90-payment-terms-freelance-contract',
    riskId: 'net_60_90_terms',
    title: 'Net-60 & Net-90 Payment Terms in Freelance Contracts: Risks, Redlines & Emails',
    shortTitle: 'Net-60 & Net-90 Payment Terms',
    metaDescription:
      'Why Net-60 and Net-90 invoice cycles drain freelance cash flow, plus copy-ready Net-15/30 contract redlines and polite negotiation emails.',
    category: 'Payment & Cash Flow',
    severity: 'HIGH',
    readTime: '4 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Accepting Net-60 or Net-90 terms means extending an interest-free 3-month business loan to your client while you still pay rent, taxes, and software bills today.',
        'Combined with 30 days of project delivery, Net-90 means waiting 4+ months from kickoff to see your first dollar—and late payments often stretch to 120+ days.',
        'Enterprise AP departments frequently grant Net-15 or Net-30 "small-vendor exceptions" when freelancers ask calmly before signing.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'All undisputed invoices submitted by Contractor shall be payable within ninety (90) calendar days following receipt and internal approval by Client Accounts Payable.',
      riskyNotes: [
        'Forces a 90-day cash-flow gap after project completion.',
        '"Internal approval" creates an undefined delay before the 90-day clock even starts.',
        'No upfront deposit or milestone billing schedule included.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'PAYMENT TERMS. Client shall pay an upfront deposit of 30% upon execution of this Agreement. All subsequent milestone or monthly invoices shall be due and payable within fifteen (15) calendar days of invoice date ("Net 15"). Any invoice objection must be raised in writing within five (5) business days of receipt.',
      safeNotes: [
        'Establishes an upfront deposit to de-risk kickoff.',
        'Starts the Net-15 clock from invoice date—not vague internal approval.',
        'Requires prompt written notice if Client disputes a line item.',
      ],
    },
    whyItMatters: {
      heading: 'Why Big Companies Default to Net-90 (and How Solo Contractors Opt Out)',
      paragraphs: [
        'Large enterprises copy Net-60 or Net-90 vendor terms built for multi-million-dollar supply-chain vendors that have revolving credit lines. Solo consultants and small studios do not operate as banks.',
        'Most finance teams already have an expedited Net-15 or Net-30 payment tier for individual independent contractors—you simply have to ask for it before countersigning.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Polite Small-Vendor Exception Request',
        audience: 'Mid-market companies, agencies, and startups',
        subject: 'Quick note on payment terms (Section 2) before signing',
        body: `Hi [Client Name],

Thanks for sending over the agreement—scope and milestones look great.

I noticed Section 2 lists Net-90 payment terms. As an independent solo contractor without a corporate credit line, I work on Net-15 (or Net-30 max) terms with a 30% kickoff deposit. Many enterprise teams have a small-vendor payment exception for solo contractors—would we be able to update Section 2 to Net-15 so I can get started right away?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Firm Trade-Off (Upfront Milestone or 5% Financing Fee)',
        audience: 'Enterprise procurement teams claiming Net-60 is non-negotiable',
        subject: 'Re: Payment cycle options for the SOW',
        body: `Hi [Client Name],

I understand your AP system is locked to Net-60 for standard invoices. To bridge that 60-day cash-flow gap on my end, we can handle it in one of two ways:

1. Keep Net-60 on the final invoice, paired with a 50% upfront kickoff deposit due Net-15; OR
2. Keep Net-60 across all invoices with a 5% extended-terms fee built into the project rate to cover working-capital financing.

Let me know which structure works best for procurement and I'll sign today.

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'What are standard payment terms for freelancers in 2026?',
        answer:
          'For independent contractors and solo studios, Net-15 with a 30%–50% upfront deposit is the healthy commercial standard. Net-30 is acceptable for established enterprise clients with reliable AP cycles.',
      },
      {
        question: 'Can I charge more if a client insists on Net-60 or Net-90?',
        answer:
          'Yes. Adding a 5%–10% working-capital fee or asking for milestone invoices billed earlier in the schedule is a completely normal B2B commercial adjustment.',
      },
      {
        question: 'Why is "following internal approval" dangerous in a payment clause?',
        answer:
          'If the Net clock only begins after internal approval rather than invoice date, a single manager going on vacation can silently push your payment out by weeks without breaching the contract.',
      },
    ],
  },
  {
    slug: 'pay-when-paid-clause-freelance-contract',
    riskId: 'pay_when_paid',
    title: 'Pay-When-Paid Clauses in Freelance Contracts: Risks, Redlines & Email Templates',
    shortTitle: 'Pay-When-Paid Clauses',
    metaDescription:
      'Learn how pay-when-paid clauses shift agency credit risk onto freelancers, plus safe contract redlines and polite pushback emails.',
    category: 'Payment & Cash Flow',
    severity: 'HIGH',
    readTime: '4 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'A pay-when-paid (or pay-if-paid) clause makes your paycheck depend on whether your client collects money from their own end customer—a party you never vetted or contracted with.',
        'If the agency loses the account, botches project management, or their end client goes bankrupt, you can legally wait indefinitely or never get paid for completed work.',
        'You are hired by the agency, not taking equity in their accounts receivable. Always decouple your invoice due date from third-party collections.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Invoices are payable within thirty (30) days following Client\'s actual receipt of cleared payment from Client\'s end customer for the underlying project.',
      riskyNotes: [
        'Transfers 100% of the agency\'s client-collection risk onto you.',
        'No maximum backstop date if the end customer pays late or disputes unrelated work.',
        'You have zero visibility or legal standing to chase the end customer.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'INDEPENDENT PAYMENT OBLIGATION. Client\'s obligation to pay Contractor\'s invoices within fifteen (15) calendar days of invoice date is independent of, and shall not be conditioned upon, Client\'s receipt of payment from any end customer or third party.',
      safeNotes: [
        'Decouples your fees from the agency\'s downstream collections.',
        'Establishes a clear, predictable Net-15 calendar deadline.',
        'Keeps credit risk with the party holding the end-client relationship.',
      ],
    },
    whyItMatters: {
      heading: 'Why Agencies Slip Pay-When-Paid Into Subcontractor Agreements',
      paragraphs: [
        'Subcontracting agencies want to avoid floating payroll while waiting on enterprise retainers. While understandable from their cash-flow view, you are not sharing in their agency margin—so you should not absorb their bad-debt risk.',
        'If an agency cannot fund contractor invoices within 15–30 days regardless of client collection, that is an early warning sign of thin working capital.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Direct & Professional Decoupling Request',
        audience: 'Creative, dev, and marketing agencies',
        subject: 'Quick tweak to payment timing in Section 2',
        body: `Hi [Client Name],

Excited to partner with your team on this project! Before signing, I saw that Section 2 ties my invoice payment to when your end customer pays the agency.

Because I don't have a direct contract or credit visibility with the end client, I keep my invoice schedule independent on standard Net-15 (or Net-30) terms tied solely to my delivered work. Could we update that sentence so payment is due within 15 days of invoice date regardless of third-party collections?

Thanks so much,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Hard Backstop Compromise (If Agency Pushes Back)',
        audience: 'Agencies insisting on matching client billing cycles',
        subject: 'Re: Aligning invoice schedule with a fixed backstop date',
        body: `Hi [Client Name],

I appreciate wanting to align billing cycles with the end client. While I can't accept an open-ended pay-when-paid clause, I'm happy to align around a firm backstop:

"Invoices are payable within 7 days of Client receiving end-customer payment, and in all events no later than thirty (30) calendar days from Contractor's invoice date regardless of end-customer payment status."

That keeps your cash flow aligned in normal months while guaranteeing a hard ceiling on my end. Does that work?

Best,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'What is the difference between pay-when-paid and pay-if-paid?',
        answer:
          'Pay-when-paid delays your payment until the client gets paid (sometimes interpreted as a timing mechanism), whereas pay-if-paid makes third-party payment a strict condition so you may legally get $0 if the end customer defaults. Both are dangerous for freelancers and should be removed or given a strict 30-day backstop.',
      },
      {
        question: 'Are pay-when-paid clauses enforceable?',
        answer:
          'Enforceability varies by state and country, with some jurisdictions restricting pay-if-paid in construction or freelance worker protection statutes (like New York\'s Freelance Isn\'t Free Act). Regardless, you should never rely on court battles—fix the wording before signing.',
      },
      {
        question: 'What if the agency says every freelancer signs their pay-when-paid clause?',
        answer:
          'Offer a 30-day hard backstop date or require a 50% upfront deposit before starting work. Agencies that refuse even a hard 30-day cap are signaling high non-payment risk.',
      },
    ],
  },
  {
    slug: 'missing-kill-fee-freelance-contract',
    riskId: 'missing_kill_fee',
    title: 'Missing Kill Fee in Freelance Contracts: Risks, Safe Redlines & Email Templates',
    shortTitle: 'Missing Kill Fee Protection',
    metaDescription:
      'Protect reserved freelance calendar time with a fair kill fee / cancellation clause. Includes market-standard redlines and client email scripts.',
    category: 'Payment & Cash Flow',
    severity: 'HIGH',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'When you book a $10,000 project, you turn down other clients and block 4–6 weeks of calendar capacity. Without a kill fee, the client can cancel mid-project and leave you with an empty schedule.',
        'Many client agreements even deny payment for "incomplete milestones," meaning 3 weeks of work on a 4-week milestone earns $0 if they pivot on day 20.',
        'A standard freelance kill fee ensures payment for all completed and in-progress work plus 25%–50% of remaining scheduled fees (or a non-refundable kickoff deposit).',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (or Omission)',
      riskyClause:
        'Client may cancel or suspend the Services at any time upon written notice, with no cancellation penalty or obligation to pay for incomplete or unapproved milestones.',
      riskyNotes: [
        'Wipes out weeks of in-progress work if cancellation hits before milestone sign-off.',
        'Compensates nothing for the other client projects you turned away.',
        'Creates zero incentive for the client to stay organized or committed.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'KILL FEE & CANCELLATION. If Client terminates or suspends this Agreement for convenience prior to completion, Client shall pay Contractor within fifteen (15) days for: (a) all work completed and in progress on a pro-rata basis through the termination date, plus (b) a cancellation kill fee equal to twenty-five percent (25%) of the remaining unbilled project fees (with any upfront deposit remaining non-refundable).',
      safeNotes: [
        'Guarantees pro-rata payment for all work in progress—not just finished milestones.',
        'Protects reserved calendar capacity with a fair 25% kill fee.',
        'Clearly confirms the upfront deposit is non-refundable.',
      ],
    },
    whyItMatters: {
      heading: 'Why Kill Fees Are Standard Business Practice (Like Hotel & Flight Bookings)',
      paragraphs: [
        'Freelancers sell finite calendar inventory. Once you commit your month to one client and say no to competing inquiries, a sudden pivot or budget freeze costs you real revenue that cannot be recovered overnight.',
        'Reasonable clients understand capacity reservation immediately when framed calmly as standard studio scheduling policy.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Calm Capacity-Reservation Framing',
        audience: 'Direct clients and startups',
        subject: 'Adding a quick cancellation/kill fee note to Section 4',
        body: `Hi [Client Name],

I'm excited to lock in [Start Date] on my calendar for this build. Since I'll be turning away other bookings to reserve dedicated weeks for your project, my standard terms include a simple cancellation clause: if plans change mid-project, we bill for work completed/in-progress to date plus a 25% kill fee on the remaining scope.

Happy to drop that short sentence into Section 4—let me know if that sounds fair!

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Non-Refundable Deposit Alternative',
        audience: 'Clients who dislike the phrase "kill fee"',
        subject: 'Re: Cancellation wording — simpler deposit structure',
        body: `Hi [Client Name],

Totally fine to skip a separate percentage kill fee if procurement prefers simpler terms. As an alternative, we can keep the 40% kickoff deposit non-refundable once work begins, and agree that any early cancellation pays pro-rata for work completed up to the cancellation date.

Does that structure work better for your team?

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'What is a normal kill fee percentage for freelancers?',
        answer:
          'Most designers, developers, copywriters, and consultants use a 25% to 50% kill fee on remaining uncompleted work, OR a non-refundable 30%–50% upfront booking deposit plus pro-rata payment for work completed to date.',
      },
      {
        question: 'Does the client get the IP if they cancel and pay a kill fee?',
        answer:
          'Only for the specific completed deliverables that have been paid for in full—and you should state explicitly that IP only transfers upon cleared receipt of all termination and kill fee payments.',
      },
      {
        question: 'What if a client pauses a project for 3 months without officially canceling?',
        answer:
          'Include a "dormancy / pause" trigger: if a client delays feedback or pauses the engagement for more than 14–21 days, work completed to date becomes immediately billable and restarting requires re-booking based on your next availability.',
      },
    ],
  },
  {
    slug: 'unilateral-payment-holdback-set-off-clause',
    riskId: 'unilateral_holdback',
    title: 'Unilateral Payment Holdback & Set-Off Clauses: Freelance Redlines & Emails',
    shortTitle: 'Unilateral Payment Holdbacks',
    metaDescription:
      'Stop clients from withholding your entire invoice over a minor dispute. Copy-ready safe redlines and polite negotiation emails.',
    category: 'Payment & Cash Flow',
    severity: 'HIGH',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'A broad set-off or unilateral holdback clause lets a client withhold your entire $8,000 invoice—or deduct arbitrary penalties—without your written consent or a court ruling.',
        'Clients sometimes use unilateral holdbacks as leverage to squeeze free extra scope or punish delays caused by their own slow feedback.',
        'The safe commercial rule is simple: Client must pay all undisputed portions on time, specify any disputed line item in writing within 5 business days, and never deduct unilateral set-offs.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Client reserves the right to withhold, deduct, or set off any disputed amounts, alleged damages, or expenses from any invoice payable to Contractor without prior written consent.',
      riskyNotes: [
        'Lets the client act as judge and jury over your pay.',
        'Allows holding back 100% of an invoice over a 5% disagreement.',
        'No timeline for resolving or explaining the deduction.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'INVOICE DISPUTES; NO UNILATERAL SET-OFF. Client shall not withhold or set off any amounts from Contractor\'s invoices without Contractor\'s prior written consent. If Client disputes a specific line item in good faith, Client shall notify Contractor in writing with reasonable detail within five (5) business days of invoice receipt and shall timely pay all undisputed portions by the due date.',
      safeNotes: [
        'Prohibits arbitrary deductions or set-offs.',
        'Guarantees timely payment of all undisputed invoice amounts.',
        'Requires specific written notice within 5 business days.',
      ],
    },
    whyItMatters: {
      heading: 'Why Undisputed Amounts Must Always Be Paid on Time',
      paragraphs: [
        'Good-faith invoice errors happen occasionally—like a miscalculated expense or hours typo. A reasonable dispute process fixes genuine mistakes quickly without freezing your entire monthly cash flow.',
        'Requiring timely payment of undisputed amounts protects both sides and keeps minor billing questions from derailing the project.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Standard Good-Faith Dispute Clause Request',
        audience: 'Direct clients and agencies',
        subject: 'Quick clarification on invoice holdbacks (Section 2)',
        body: `Hi [Client Name],

Everything in the agreement looks nearly ready to sign. On Section 2, I noticed broad wording allowing unilateral deductions/holdbacks from invoices.

Could we replace that with standard good-faith dispute wording—meaning if there's ever a question on a specific line item, your team flags it in writing within 5 business days and pays the undisputed portion on schedule while we resolve the item together?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Firm Pushback Against Arbitrary Set-Offs',
        audience: 'Enterprise legal / procurement teams',
        subject: 'Re: Set-off clause in independent contractor agreement',
        body: `Hi [Client Name],

My standard commercial policy doesn't allow unilateral set-offs or withholding of undisputed fees without mutual agreement. I'm happy to include a 10-business-day written dispute window for any contested line item, provided all undisputed amounts remain payable on the standard due date.

Let me know if that revision works for your legal team.

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'What is a "set-off" clause in a freelance contract?',
        answer:
          'A set-off clause allows a client to subtract money they claim you owe them (for alleged mistakes, delays, or third-party costs) directly from your unpaid invoices without proving fault or getting your agreement.',
      },
      {
        question: 'What if the client legitimately spots an error on my invoice?',
        answer:
          'Under the safe redline above, they simply notify you in writing within 5 business days about that exact line item, pay everything else on time, and you issue a corrected invoice for the disputed item once resolved.',
      },
      {
        question: 'Should I keep working while a client withholds payment?',
        answer:
          'No. Pair your no-holdback clause with an explicit right to pause Services and withhold final IP transfer if any undisputed invoice is more than 7–10 days overdue.',
      },
    ],
  },
  {
    slug: 'subjective-satisfaction-acceptance-clause',
    riskId: 'subjective_acceptance',
    title: 'Subjective "Sole Satisfaction" Clauses in Freelance Contracts: Redlines & Emails',
    shortTitle: 'Subjective Satisfaction Clauses',
    metaDescription:
      'Why tying freelance payment to "Client\'s sole and absolute satisfaction" traps you in endless unpaid work, with objective acceptance redlines.',
    category: 'Payment & Cash Flow',
    severity: 'HIGH',
    readTime: '4 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Tying payment to "Client\'s sole and absolute discretion" means a client can reject finished work simply because their tastes changed or a new VP joined.',
        'Without a deemed-acceptance window, a client who ghosts you for 3 weeks never "approves" the deliverable—and legally delays your invoice indefinitely.',
        'Fix this by tying acceptance strictly to objective written SOW specifications plus a 5-business-day review window after which silence counts as approval.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Payment for each milestone shall be due only upon Client\'s final written approval of the Deliverables in Client\'s sole and absolute satisfaction.',
      riskyNotes: [
        'Allows arbitrary rejection based on personal taste rather than written requirements.',
        'No deadline for the client to review deliverables ("approval purgatory").',
        'Zero obligation to explain what specifically failed the brief.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'OBJECTIVE ACCEPTANCE & DEEMED APPROVAL. Client shall have five (5) business days following delivery of each Deliverable to review it against the written specifications in the SOW and either approve it or provide a single consolidated list of material non-conformities. Approval shall not be unreasonably withheld. If Client does not respond in writing within five (5) business days, the Deliverable shall be deemed accepted.',
      safeNotes: [
        'Anchors approval strictly to written SOW specifications.',
        'Adds a 5-business-day deemed-acceptance safeguard against ghosting.',
        'Prevents unreasonable or purely subjective rejections.',
      ],
    },
    whyItMatters: {
      heading: 'How "Deemed Acceptance" Prevents Endless Milestone Delays',
      paragraphs: [
        'Even well-meaning clients get slammed with product launches and forget to review your deliverables for weeks. If your invoice depends on explicit sign-off with no timer, their internal bottleneck becomes your cash-flow crisis.',
        'A 5-business-day deemed-acceptance window gives them plenty of time to review while ensuring your payment calendar stays predictable.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Collaborative Objective Acceptance Request',
        audience: 'Design, software, and creative clients',
        subject: 'Quick tweak to milestone approval timing',
        body: `Hi [Client Name],

Looking over the contract, I noticed milestone approval is currently based on "sole and absolute satisfaction" with no review window. To keep our project moving smoothly on schedule, I normally tie approval to the written specs in our SOW with a 5-business-day review window (and deemed approval if no changes are flagged in that window).

Would you be okay updating Section 1/2 with that standard wording?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Extended 10-Day Review Compromise for Enterprise Teams',
        audience: 'Larger teams needing multi-stakeholder sign-off',
        subject: 'Re: Deliverable review timeline compromise',
        body: `Hi [Client Name],

I completely understand multiple stakeholders need to look at each milestone. Happy to extend the review window from 5 to 10 business days, as long as feedback is anchored to our agreed SOW scope and deliverables are deemed accepted if no written non-conformities are logged by day 10.

Let me know if that gives your team plenty of breathing room!

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Is "deemed acceptance" normal in B2B consulting contracts?',
        answer:
          'Yes—5 to 10 business days of deemed acceptance is standard in agency, SaaS implementation, and software consulting MSAs so projects cannot stall indefinitely in review.',
      },
      {
        question: 'What if creative work is inherently somewhat subjective?',
        answer:
          'Pair objective brief alignment (brand guidelines, target deliverables, agreed wireframes/moodboards) with a capped number of revision rounds (e.g., 2 rounds). Once you fulfill the brief and agreed revision rounds, payment is earned.',
      },
      {
        question: 'Does "sole discretion" allow a client to keep my work without paying?',
        answer:
          'Not legitimately, especially if IP transfer is explicitly conditioned on full payment—but vague approval wording makes collecting your invoice far harder unless tightened before kickoff.',
      },
    ],
  },
  {
    slug: 'no-late-payment-interest-pause-work-clause',
    riskId: 'no_late_interest',
    title: 'Missing Late Payment Fees & Right to Pause Work: Freelance Redlines & Emails',
    shortTitle: 'Missing Late Fees & Work-Pause Rights',
    metaDescription:
      'Why every freelance contract needs a late payment interest clause and the explicit right to suspend work on overdue invoices.',
    category: 'Payment & Cash Flow',
    severity: 'MEDIUM',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Without a late-fee or work-suspension clause, paying you 45 days late costs the client literally nothing—pushing your invoice to the bottom of their AP queue.',
        'Worse, if you stop working when an invoice is overdue without an explicit right to suspend Services, the client can accuse YOU of breaching the schedule.',
        'Adding a 1.5%/month late fee plus the right to pause work after 7 days overdue creates clean, automatic leverage.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Omission',
      riskyClause:
        '[Payment section specifies due date only, with zero late-payment interest, no collection cost recovery, and no contractual right for Contractor to pause Services on overdue invoices.]',
      riskyNotes: [
        'Zero financial consequence for paying late.',
        'Stopping work on an unpaid client risks a counter-claim for missed deadlines.',
        'Encourages AP departments to deprioritize solo contractor invoices.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'LATE PAYMENTS & SUSPENSION. Overdue undisputed invoices shall accrue interest at 1.5% per month (or the maximum rate permitted by law, whichever is lower) from the due date until paid. If any undisputed invoice remains unpaid more than seven (7) calendar days past its due date, Contractor may suspend Services and adjust project timelines day-for-day without liability until full payment is received.',
      safeNotes: [
        'Standard 1.5%/month late interest (capped at legal max).',
        'Explicit right to pause work after 7 days overdue without breach.',
        'Automatically shifts delivery dates day-for-day during any payment hold.',
      ],
    },
    whyItMatters: {
      heading: 'The Right to Pause Work Matters Even More Than the 1.5% Interest',
      paragraphs: [
        'Most freelancers rarely want to haggle over $40 in late interest—what you really need is the indisputable legal right to pause deliverables when a client stops paying, without being blamed for missing launch dates.',
        'Good clients never object to a late-payment clause because they intend to pay on time.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Light Boilerplate Addition',
        audience: 'All direct clients and agencies',
        subject: 'One quick standard billing line to add to Section 2',
        body: `Hi [Client Name],

The agreement looks great overall. Before signing, I noticed there isn't a standard late-payment / work-pause sentence in the payment section. I include a simple 1.5%/month late fee and a 7-day overdue pause-work clause across all my client agreements—obviously hoping we never need it!

Mind if we drop that standard line into Section 2?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Softened Grace-Period Compromise',
        audience: 'Enterprise clients needing AP processing buffer',
        subject: 'Re: Overdue invoice grace period wording',
        body: `Hi [Client Name],

Totally happy to build in a courtesy buffer for AP processing: we can trigger late interest and work suspension only after 10 business days past the due date and following written notice to your AP contact. That protects against accidental invoice slips while giving me clear scheduling coverage.

Works on your end?

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Is 1.5% per month legal for freelance late fees?',
        answer:
          '1.5% per month (18% annually) is the most common US commercial standard, and adding "or the maximum rate permitted by applicable law, whichever is lower" keeps the clause compliant across jurisdictions.',
      },
      {
        question: 'Do clients get offended if I ask for a late fee clause?',
        answer:
          'Reliable clients view it as standard business hygiene—the same way software subscriptions pause access if a card fails. Only chronic late payers push back aggressively.',
      },
      {
        question: 'Can I also include collection costs or attorney fees?',
        answer:
          'Yes, adding that the client is responsible for reasonable collection costs on severely delinquent undisputed invoices is common in B2B consulting agreements.',
      },
    ],
  },
];
