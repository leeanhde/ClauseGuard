import type { ClauseGuide } from './clauseTypes.ts';

export const IP_CLAUSE_GUIDES: ClauseGuide[] = [
  {
    slug: 'background-ip-grab-freelance-contract',
    riskId: 'background_ip_grab',
    title: 'Background IP Grabs in Freelance Contracts: Risks, Safe Redlines & Emails',
    shortTitle: 'Background IP Grabs',
    metaDescription:
      'Stop clients from accidentally owning your pre-existing code libraries, design systems, and templates. Copy-ready Background IP carve-out redlines.',
    category: 'IP & Ownership',
    severity: 'HIGH',
    readTime: '4 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Overbroad IP clauses assign "all tools, code, frameworks, and materials used or created in connection with the Services"—which legally hands your client ownership of your pre-existing starter kits, Figma components, or scripts.',
        'If you sign a background IP grab, reusing your own utilities on your next client project could technically constitute copyright infringement.',
        'The standard carve-out keeps 100% ownership of "Contractor Background IP" with you while granting the client a perpetual, royalty-free license to use any piece embedded in their final deliverable.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'All deliverables, source code, drafts, libraries, tools, templates, and pre-existing frameworks used or created by Contractor in connection with the Services shall become the sole and exclusive property of Client.',
      riskyNotes: [
        'Explicitly seizes pre-existing libraries, tools, and frameworks you built before this project.',
        'Prevents you from reusing generic boilerplate or methodologies for future clients.',
        'Destroys the reusable asset base that makes your freelance practice profitable.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'BACKGROUND IP CARVE-OUT. Notwithstanding anything to the contrary, Contractor retains sole and exclusive ownership of all pre-existing tools, code libraries, templates, frameworks, methodologies, and general know-how owned or developed by Contractor prior to or independently of this Agreement ("Contractor Background IP"). To the extent Contractor incorporates any Contractor Background IP into the final Deliverables, Contractor grants Client a non-exclusive, perpetual, worldwide, royalty-free license to use such Background IP solely as embedded in the Deliverables upon full payment.',
      safeNotes: [
        'Protects 100% of your pre-existing code, design kits, and workflows.',
        'Gives the client full perpetual right to run/use whatever is embedded in their deliverable.',
        'Exact market-standard wording used by top software and design agencies.',
      ],
    },
    whyItMatters: {
      heading: 'Why Clients Actually Benefit From Letting You Keep Background IP',
      paragraphs: [
        'Clients hire experienced specialists specifically because you bring battle-tested libraries, UI kits, and architectural patterns that cut delivery time in half. They want to own their custom product—not forbid you from using your own generic React hooks or Figma button tokens ever again.',
        'A clean Background IP carve-out with a perpetual embedded license solves both sides cleanly with zero friction.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Standard Background IP Carve-Out Request',
        audience: 'Software, design, and consulting clients',
        subject: 'Quick Background IP clarification on Section 3',
        body: `Hi [Client Name],

Reviewing Section 3 (Intellectual Property), I noticed the assignment wording currently includes "pre-existing frameworks, libraries, and tools used in connection with the Services."

You will of course own 100% of the custom deliverables created specifically for this project upon final payment. I just need to add a standard Background IP carve-out so I retain ownership of my pre-existing generic utilities/templates while granting you a perpetual, royalty-free license to use any piece embedded in your final product.

Can we drop that standard carve-out paragraph into Section 3?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Scheduled Disclosure Option for Strict Legal Teams',
        audience: 'Enterprise IP counsel asking for transparency',
        subject: 'Re: Background IP carve-out — happy to list open-source/utility packages',
        body: `Hi [Client Name / Legal Team],

Totally understand wanting clarity around what stays Background IP vs. custom work product. Under the carve-out, custom business logic and unique project deliverables belong exclusively to Client upon full payment; only generic pre-existing utilities, boilerplate, and open-source components remain licensed rather than assigned. I'm also happy to list any pre-existing libraries in an exhibit if helpful.

Let me know if that resolves counsel's review!

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Does a Background IP carve-out hurt the client if they raise VC funding or get acquired?',
        answer:
          'No. Investors and acquirers simply verify that the company has a perpetual, irrevocable, worldwide, royalty-free license to use any third-party or contractor background utilities embedded in the product—which the safe redline explicitly grants.',
      },
      {
        question: 'What counts as Contractor Background IP?',
        answer:
          'Generic code utilities, starter templates, design systems, automation scripts, checklists, methodologies, and software tools you created before the project or independently outside the client\'s specific business logic.',
      },
      {
        question: 'Should open-source libraries also be carved out?',
        answer:
          'Yes—explicitly note that third-party and open-source software components remain subject to their respective open-source licenses rather than being assigned as exclusive client IP.',
      },
    ],
  },
  {
    slug: 'ip-transfer-before-payment-freelance-contract',
    riskId: 'ip_transfer_before_payment',
    title: 'IP Transfer Before Payment Clauses: Why Freelancers Lose Leverage & Safe Redlines',
    shortTitle: 'IP Transfer Before Payment',
    metaDescription:
      'Never transfer copyright or source code ownership before final payment clears. Get copy-ready conditional IP assignment redlines and email scripts.',
    category: 'IP & Ownership',
    severity: 'HIGH',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Many client contracts state that IP transfers "immediately upon creation, whether or not payment has been made"—stripping away your single strongest piece of commercial leverage.',
        'If a client ghosts on your final $4,000 invoice after taking ownership upon creation, they can legally launch your website, code, or brand identity while you chase them in small claims court.',
        'Conditioning IP assignment strictly "upon receipt of full and final cleared payment" ensures they cannot legally deploy unpaid work.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'All Deliverables and work product shall automatically become the sole and exclusive property of Client immediately upon creation, regardless of whether payment has been made.',
      riskyNotes: [
        'Hands over ownership before a single dollar hits your bank account.',
        'Eliminates copyright leverage if the client defaults on final invoices.',
        'Client can ship and monetize your unpaid work legally.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'IP TRANSFER CONDITIONED ON FULL PAYMENT. Subject to Contractor\'s retention of Background IP, all right, title, and interest in and to the final Deliverables shall automatically transfer and assign to Client strictly upon Contractor\'s receipt of full and final cleared payment of all fees due for such Deliverables under this Agreement.',
      safeNotes: [
        'Automatically transfers full IP the instant final payment clears—zero paperwork friction.',
        'Protects your copyright if a client refuses to pay.',
        'Standard across freelance design, development, and creative industries.',
      ],
    },
    whyItMatters: {
      heading: 'Why Conditional IP Transfer Is Your Best Non-Payment Insurance',
      paragraphs: [
        'Lawsuits over unpaid $5,000 invoices rarely make financial sense because legal fees exceed the invoice. Retaining copyright until final payment clears flips the incentive: no legitimate company wants to launch a product built on unlicensed code or artwork.',
        'Making the transfer automatic upon cleared payment keeps things seamless for clients who pay on time.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Standard Payment-Linked IP Assignment',
        audience: 'Founders, agencies, and direct clients',
        subject: 'Quick tweak to IP transfer timing in Section 3',
        body: `Hi [Client Name],

Almost ready to sign! In Section 3, I noticed IP currently transfers "upon creation, whether or not payment has been made." My standard policy is that full IP assigns automatically upon receipt of full final payment for the deliverables—no extra paperwork needed once the final invoice clears.

Mind if we swap that line so ownership transfers upon full payment?

Thanks,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Milestone-by-Milestone IP Transfer Compromise',
        audience: 'Longer multi-phase enterprise engagements',
        subject: 'Re: IP ownership transfer per paid milestone',
        body: `Hi [Client Name],

Happy to structure IP transfer milestone by milestone for this longer engagement: full ownership of each milestone's deliverables transfers automatically as soon as that milestone's invoice is paid in full. That way your team owns every paid phase immediately without leaving unpaid work unassigned.

Does that work for legal?

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Does tying IP transfer to payment work for monthly retainers?',
        answer:
          'Yes—simply specify that IP in work delivered during each billing period transfers automatically upon cleared payment of that month\'s invoice.',
      },
      {
        question: 'What if the contract says "Work Made for Hire"?',
        answer:
          'Explicitly add that to the extent any Deliverable is deemed a work made for hire or assigned IP, all rights vest in Client strictly upon receipt of full payment for the applicable Deliverables.',
      },
      {
        question: 'Can a client object to paying before owning the IP?',
        answer:
          'Almost never—it works identically to buying a house, car, or software license: ownership passes when payment clears.',
      },
    ],
  },
  {
    slug: 'overbroad-work-for-hire-drafts-clause',
    riskId: 'broad_work_for_hire',
    title: 'Overbroad Work-for-Hire & Unused Drafts Clauses: Freelance Redlines',
    shortTitle: 'Overbroad Work-for-Hire (Unused Drafts)',
    metaDescription:
      'Keep ownership of rejected concepts, unused sketches, and exploratory drafts in freelance creative & dev contracts.',
    category: 'IP & Ownership',
    severity: 'MEDIUM',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Broad "work-made-for-hire" clauses assign not just the chosen final deliverable, but every unused concept, rejected logo direction, preliminary sketch, and working file.',
        'If you present 3 creative directions and the client picks Option A, letting them own Options B and C prevents you from ever adapting those rejected ideas for another project.',
        'Narrow IP transfer strictly to the final approved Deliverables (excluding preliminary drafts and rejected concepts).',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'All work product, including all preliminary drafts, rejected concepts, sketches, exploratory designs, and raw working files, shall be considered work made for hire owned exclusively by Client.',
      riskyNotes: [
        'Locks up rejected creative concepts the client didn\'t even choose.',
        'Hands over native working files without separate licensing fees.',
        'Restricts reuse of exploratory ideas in future work.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'SCOPE OF ASSIGNED DELIVERABLES. Upon full payment, IP assignment applies strictly to the final, selected Deliverables specified in the SOW. Contractor retains all rights to preliminary drafts, rejected concepts, and unselected exploratory proposals, provided Contractor does not disclose Client\'s Confidential Information or trademarks.',
      safeNotes: [
        'Client gets 100% ownership of the final chosen deliverable.',
        'You keep unused concepts and rejected explorations (scrubbed of client branding).',
        'Respects client confidentiality cleanly.',
      ],
    },
    whyItMatters: {
      heading: 'Why Creative & Technical Explorations Belong to the Creator',
      paragraphs: [
        'When clients pay for one final logo, campaign, or architecture, they are purchasing the winning direction—not buying out every alternative idea you brainstormed along the way.',
        'Narrowing assignment to final approved Deliverables while keeping client confidential data strictly protected is fair and industry-standard.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Friendly Final-Deliverables Clarification',
        audience: 'Design, branding, copywriting, and creative clients',
        subject: 'Quick note on unused concepts in Section 3',
        body: `Hi [Client Name],

In Section 3, IP assignment currently covers all preliminary drafts and rejected concepts in addition to the final deliverables. Standard practice in my studio is that you own 100% of the final chosen deliverables upon payment, while I retain unselected early concepts (always stripped of your brand/confidential info).

Would you be okay narrowing Section 3 to the final selected Deliverables?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Buyout Option for Raw Source Files / Extra Concepts',
        audience: 'Clients who specifically want all raw working files or alternate directions',
        subject: 'Re: Including raw source files / alternate concepts',
        body: `Hi [Client Name],

If your internal team specifically wants ownership of the unselected concepts or editable working files in addition to the final deliverables, I'm happy to include a full buyout add-on for [X%] of the project fee. Otherwise we can keep the assignment focused on the final approved deliverables at the current quote.

Let me know which option you prefer!

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Does this apply to software source code too?',
        answer:
          'For software, the client normally expects ownership of the final production repository (excluding Background IP and open-source packages). This clause matters most for design, branding, illustration, video, and copywriting engagements.',
      },
      {
        question: 'Can I reuse a rejected concept if it contained the client\'s product name or strategy?',
        answer:
          'Never reuse confidential business data or trademarks—only generic visual layouts, structures, or stylistic directions completely stripped of client-specific details.',
      },
      {
        question: 'Should raw source files (Figma, After Effects, PSD) cost extra?',
        answer:
          'For design and motion studios, charging a separate source-file handover fee (or scoping it upfront) is completely standard.',
      },
    ],
  },
  {
    slug: 'no-portfolio-rights-freelance-contract',
    riskId: 'no_portfolio_rights',
    title: 'Portfolio Rights Ban in Freelance Contracts: Risks, Safe Redlines & Emails',
    shortTitle: 'No Portfolio Display Rights',
    metaDescription:
      'How to negotiate portfolio rights in freelance contracts without violating client NDAs, with copy-ready carve-outs and email templates.',
    category: 'IP & Ownership',
    severity: 'MEDIUM',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'A blanket ban on showing finished work in your portfolio starves your freelance pipeline—every great project you cannot showcase makes landing your next client harder.',
        'Most bans are leftover boilerplate from strict confidentiality templates; clients rarely mind public case studies once the product has launched publicly.',
        'Ask for the right to showcase non-confidential finished work after public launch (or in private password-protected pitch decks for white-label agency work).',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Contractor permanently waives all rights to display, reference, or describe the Services, Deliverables, or Client\'s name in any portfolio, website, or promotional material.',
      riskyNotes: [
        'Prevents showcasing even publicly launched work.',
        'Blocks private password-protected case studies during future client pitches.',
        'Zero buyout premium paid for total invisibility.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'PORTFOLIO RIGHTS. Following Client\'s public launch of the Deliverables, Contractor may display non-confidential excerpts and visual screenshots of the Deliverables in Contractor\'s personal portfolio and pitch decks solely to illustrate Contractor\'s work, without disclosing any Client Confidential Information.',
      safeNotes: [
        'Respects launch embargoes—only displays after the client goes public.',
        'Protects all confidential metrics and internal business details.',
        'Preserves your ability to win future freelance work.',
      ],
    },
    whyItMatters: {
      heading: 'How to Handle White-Label Agencies and Stealth Startups',
      paragraphs: [
        'If a client is truly in stealth mode or an agency hires you white-label, total secrecy can be reasonable—but you should either negotiate private password-protected portfolio sharing OR price a 15%–25% confidentiality/white-label premium into your rate.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Post-Launch Portfolio Permission Request',
        audience: 'Direct clients and startups',
        subject: 'Quick question on portfolio rights after launch',
        body: `Hi [Client Name],

I noticed Section 3 currently restricts displaying the work in my portfolio. Once your team publicly launches the project, would you be comfortable letting me showcase non-confidential visuals/screenshots in my portfolio to illustrate my work? I'd of course never share internal metrics or anything pre-launch.

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Password-Protected Portfolio Compromise (Agencies / NDA Work)',
        audience: 'White-label agencies or strict enterprise NDAs',
        subject: 'Re: Private portfolio sharing compromise',
        body: `Hi [Client Name],

Totally respect the need to keep this off public websites and search engines. As a middle ground, could we allow sharing anonymized screenshots privately in a password-protected pitch deck for prospective 1-on-1 client interviews only (never published publicly or indexed)?

Let me know if that works for your team.

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Should I charge more if a client requires a strict NDA with zero portfolio rights?',
        answer:
          'Yes—many senior designers and developers add a 15%–25% non-disclosure/white-label fee when a marquee project cannot be used for future marketing.',
      },
      {
        question: 'Can I still describe my role generally on LinkedIn if portfolio display is banned?',
        answer:
          'Only if you do not breach confidentiality or name the client—for example, "Architected checkout performance upgrade for a Fortune 500 retailer" without naming the company or showing proprietary assets.',
      },
      {
        question: 'When should I ask for portfolio rights?',
        answer:
          'Always before signing the agreement—asking 6 months later after a champion has left the company is much harder.',
      },
    ],
  },
  {
    slug: 'unpaid-spec-work-pitch-deliverables-clause',
    riskId: 'unpaid_spec_work',
    title: 'Unpaid Spec Work & Pitch Deliverables Clauses: Risks & Safe Redlines',
    shortTitle: 'Unpaid Spec Work / Pitch Traps',
    metaDescription:
      'Prevent prospects from using your unpaid pitch ideas, test tasks, or proposal prototypes without paying. Copy-ready licensing redlines.',
    category: 'IP & Ownership',
    severity: 'HIGH',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Some RFPs, test-project agreements, and agency NDAs grant the client a free license to use any ideas, mockups, code samples, or strategy decks you submit during pitching or evaluation.',
        'That lets a prospect take your unpaid test deliverable and hand it directly to a cheaper in-house hire without ever awarding you the contract.',
        'Specify clearly that all pitch materials and evaluation deliverables remain 100% your IP and may not be used commercially unless a paid SOW is signed and paid.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Client shall own or receive a perpetual royalty-free license to use all proposals, test deliverables, concepts, code samples, and pitch materials submitted by Contractor during evaluation, without obligation to pay Contractor.',
      riskyNotes: [
        'Grants commercial usage rights to unpaid pitch/test work.',
        'Encourages "free consulting" disguised as vendor evaluation.',
        'Leaves you with zero recourse if they ship your unpaid test task.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'PITCH & EVALUATION MATERIALS. All proposals, pitch concepts, test tasks, and pre-contract deliverables submitted by Contractor remain Contractor\'s exclusive intellectual property. Client may review them solely to evaluate engaging Contractor and shall not copy, implement, or commercially use any unpaid material unless and until the parties execute a paid agreement covering such work.',
      safeNotes: [
        'Restricts client strictly to internal evaluation use.',
        'Blocks commercial implementation without a paid contract.',
        'Standard ethical procurement boundary.',
      ],
    },
    whyItMatters: {
      heading: 'How to Turn Unpaid Test Tasks Into Paid Discovery Sprints',
      paragraphs: [
        'If a prospect asks for substantial real work to evaluate fit, offer a small, fixed-fee Paid Discovery Sprint (e.g., $750–$1,500) whose fee is credited toward the main project if they proceed.',
        'Serious buyers respect paid pilots; prospects hunting for free labor filter themselves out immediately.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Evaluation-Only Protection Request',
        audience: 'RFPs and agency pitch agreements',
        subject: 'Quick note on evaluation material IP before submitting',
        body: `Hi [Client Name],

I'm putting together the proposal/sample for your team! Before submitting, I saw language granting commercial rights to pitch/evaluation materials even if we don't move forward together.

Could we clarify that pitch materials are provided for internal evaluation only and remain my IP unless we sign a paid engagement?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Paid Mini-Pilot Offer',
        audience: 'Clients requesting a real deliverable as a "test"',
        subject: 'Re: Paid pilot option for the test task',
        body: `Hi [Client Name],

I'd love to prove fit on a real piece of work! Rather than an unpaid test with an IP assignment, I run a flat $[Amount] Mini-Pilot where you get full commercial IP to the deliverable upon payment—and if we move ahead on the full project, I'll credit 100% of that pilot fee toward Milestone 1.

Would that work to kick things off this week?

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Is it normal for companies to ask freelancers for unpaid test projects?',
        answer:
          'Small 30-minute technical discussions are fine, but asking for production-ready designs, strategy decks, or full code features for free—especially with IP assignment—is a major commercial red flag.',
      },
      {
        question: 'What if I already have a portfolio showing similar work?',
        answer:
          'Point prospects to relevant portfolio case studies and client references first, or offer a paid discovery milestone instead of unpaid spec work.',
      },
      {
        question: 'Does a watermark protect unpaid pitch work?',
        answer:
          'Watermarks help visually, but clear contract wording prohibiting commercial implementation of unpaid evaluation materials is far stronger.',
      },
    ],
  },
  {
    slug: 'waiver-of-moral-rights-attribution-clause',
    riskId: 'waiver_moral_rights',
    title: 'Waiver of Moral Rights in Freelance Contracts: Risks, Redlines & Emails',
    shortTitle: 'Total Moral Rights Waiver',
    metaDescription:
      'Understand what moral rights waivers mean for international freelancers and how to keep attribution rights balanced without stalling client deals.',
    category: 'IP & Ownership',
    severity: 'LOW',
    readTime: '3 min read',
    updatedDate: 'December 22, 2026',
    summary30s: {
      headline: '30-Second Commercial Risk Summary',
      points: [
        'Moral rights cover your right to be credited as the creator (attribution) and to object to derogatory distortion of your work—strongest in the EU, UK, Canada, and Australia.',
        'Total, unconditional waivers signed before payment allow a client to strip your credit forever—or leave your name attached to a butchered version you no longer endorse.',
        'Keep moral rights waivers conditioned strictly on full payment, and pair them with a clear portfolio/attribution clause.',
      ],
    },
    comparison: {
      riskyTitle: 'Risky Contract Wording (Avoid Signing As-Is)',
      riskyClause:
        'Contractor irrevocably and unconditionally waives all moral rights (droit moral), rights of attribution, and rights of integrity worldwide upon creation.',
      riskyNotes: [
        'Effective immediately upon creation rather than upon full payment.',
        'Strips attribution rights without clarifying portfolio display.',
        'Allows client to attach your name to heavily altered work without consent.',
      ],
      safeTitle: 'Freelancer-Safe Redline (Copy & Paste)',
      safeRedline:
        'MORAL RIGHTS. Effective strictly upon receipt of full final payment, Contractor agrees not to assert moral rights against Client\'s normal commercial editing or adaptation of the final Deliverables, provided Client shall not attribute heavily modified works to Contractor without Contractor\'s consent and Contractor retains portfolio rights under this Agreement.',
      safeNotes: [
        'Ties the waiver strictly to receipt of full payment.',
        'Lets the client edit deliverables freely without legal friction.',
        'Protects your reputation if the deliverable is heavily altered later.',
      ],
    },
    whyItMatters: {
      heading: 'Why Clients Ask for Moral Rights Waivers (and the Easy Middle Ground)',
      paragraphs: [
        'Clients ask for moral rights waivers because they need freedom to crop a graphic, update copy, or refactor code years later without calling you for permission every time.',
        'Agreeing not to assert moral rights *after full payment*—while protecting your right not to be credited on distorted edits and keeping portfolio rights—gives both sides exactly what they need.',
      ],
    },
    negotiationEmails: [
      {
        id: 'option-a',
        label: 'Option A: Payment-Conditioned Moral Rights Adjustment',
        audience: 'US, UK, EU, and international clients',
        subject: 'Minor tweak to moral rights wording in Section 3',
        body: `Hi [Client Name],

Totally happy to give your team full flexibility to edit and update the deliverables after handover. On the moral rights waiver in Section 3, could we simply tie it to receipt of full final payment and note that my name won't be kept attached if the work is substantially altered later?

Best,
[Your Name]`,
      },
      {
        id: 'option-b',
        label: 'Option B: Adding Clean Credit / Attribution Line',
        audience: 'Editorial, photography, design, and illustration clients',
        subject: 'Re: Attribution credit line alongside moral rights clause',
        body: `Hi [Client Name],

Happy to sign the standard moral rights wording for editing flexibility once final payment clears—if we can also include a simple credit line where commercially reasonable (plus portfolio display after launch), I'm ready to countersign today.

Best regards,
[Your Name]`,
      },
    ],
    faqs: [
      {
        question: 'Can moral rights even be waived in every country?',
        answer:
          'In countries like France and Germany, moral rights cannot be fully transferred or waived outright—which is why standard international contracts use "agrees not to assert moral rights to the maximum extent permitted by law."',
      },
      {
        question: 'Is a moral rights waiver a dealbreaker for freelancers?',
        answer:
          'Usually no—it is LOW severity for commercial software and agency work as long as it only takes effect after full payment and does not block your portfolio rights.',
      },
      {
        question: 'Does waiving moral rights affect my copyright ownership before payment?',
        answer:
          'Only if written sloppily ("upon creation"). Conditioning both IP assignment and moral rights non-assertion on full payment closes that loophole completely.',
      },
    ],
  },
];
