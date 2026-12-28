/**
 * Clause library for the synthetic evaluation set (A3).
 *
 * Every one of the 24 checklist risks has two "toxic" phrasings and two "safe" phrasings.
 * A contract is assembled by picking, for every risk, either a toxic or a safe phrasing,
 * so the answer key is exactly the set of risks that used a toxic phrasing.
 *
 * An empty toxic phrasing ('') means the protection is simply absent from the contract,
 * which is how the "missing protection" risks are tested.
 *
 * All text here was written for testing. It is not copied from any real contract.
 */
import type { Severity } from '../../shared/types.ts';

export type RiskId =
  | 'net_60_90_terms'
  | 'pay_when_paid'
  | 'missing_kill_fee'
  | 'unilateral_holdback'
  | 'subjective_acceptance'
  | 'no_late_interest'
  | 'background_ip_grab'
  | 'ip_transfer_before_payment'
  | 'broad_work_for_hire'
  | 'no_portfolio_rights'
  | 'unpaid_spec_work'
  | 'waiver_moral_rights'
  | 'unlimited_revisions'
  | 'no_change_order'
  | 'zero_day_termination'
  | 'asymmetric_termination'
  | 'auto_renewal_trap'
  | 'strict_subcontracting_ban'
  | 'uncapped_liability'
  | 'one_sided_indemnity'
  | 'overbroad_non_compete'
  | 'aggressive_non_solicit'
  | 'exclusivity_clause'
  | 'unfavorable_venue';

export type Section =
  | 'SERVICES AND SCOPE'
  | 'FEES AND PAYMENT'
  | 'INTELLECTUAL PROPERTY'
  | 'TERM AND TERMINATION'
  | 'LIABILITY AND INDEMNITY'
  | 'RESTRICTIONS'
  | 'GOVERNING LAW AND DISPUTES';

export interface ClauseEntry {
  section: Section;
  /** Severity the answer key expects, following the HIGH/MEDIUM/LOW rules in the system prompt. */
  severity: Severity;
  toxic: [string, string];
  safe: [string, string];
}

export const CLAUSE_LIBRARY: Record<RiskId, ClauseEntry> = {
  // ---------------- Services and scope ----------------
  unlimited_revisions: {
    section: 'SERVICES AND SCOPE',
    severity: 'MEDIUM',
    toxic: [
      'Contractor shall provide as many revisions as Client requests until Client is completely satisfied with each Deliverable.',
      'The Fees cover all revisions, edits and rework that Client may request at any time, without limit.',
    ],
    safe: [
      'The Fees include up to two (2) rounds of revisions per Deliverable. Additional revisions are billed at the hourly rate in the Statement of Work.',
      'Each Deliverable includes three (3) revision rounds. Further revision requests are treated as additional work and quoted separately.',
    ],
  },
  no_change_order: {
    section: 'SERVICES AND SCOPE',
    severity: 'MEDIUM',
    toxic: [
      '',
      'Client may change or add to the Services verbally at any time, and Contractor shall perform such changes within the existing Fees and schedule.',
    ],
    safe: [
      'Any change to the scope of Services requires a written change order signed by both parties that states the added fees and the revised timeline.',
      'Out-of-scope requests will be performed only after the parties sign a written change request setting out the extra cost and schedule impact.',
    ],
  },
  strict_subcontracting_ban: {
    section: 'SERVICES AND SCOPE',
    severity: 'LOW',
    toxic: [
      'Contractor shall personally perform all Services and shall not use any subcontractor, assistant or employee for any part of the work.',
      'No portion of the Services may be delegated or subcontracted to any other person under any circumstances.',
    ],
    safe: [
      'Contractor may engage subcontractors at its own cost, provided Contractor remains responsible for their work and their confidentiality obligations.',
      'Contractor may use assistants or subcontractors bound by written confidentiality terms, and remains fully responsible for the quality of their work.',
    ],
  },

  // ---------------- Fees and payment ----------------
  net_60_90_terms: {
    section: 'FEES AND PAYMENT',
    severity: 'HIGH',
    toxic: [
      'Client shall pay each invoice within ninety (90) days after Client receives it.',
      'Invoices are payable on Net 75 terms from the date Client approves the invoice.',
    ],
    safe: [
      'Client shall pay each invoice within fifteen (15) days after the invoice date.',
      'Invoices are payable on Net 14 terms from the invoice date.',
    ],
  },
  pay_when_paid: {
    section: 'FEES AND PAYMENT',
    severity: 'HIGH',
    toxic: [
      "Client's obligation to pay Contractor is contingent on Client first receiving payment from Client's own customer for the related project.",
      'Contractor will be paid only if and when the end client pays Client for the work.',
    ],
    safe: [
      "Client's obligation to pay Contractor is not conditioned on Client receiving payment from any third party.",
      'Payment to Contractor is due on the agreed schedule regardless of whether any end customer has paid Client.',
    ],
  },
  missing_kill_fee: {
    section: 'FEES AND PAYMENT',
    severity: 'MEDIUM',
    toxic: [
      '',
      'If Client cancels a project before completion, Client shall owe nothing for work that has not been delivered.',
    ],
    safe: [
      'If Client cancels a project after work has started, Client shall pay for all work performed through the cancellation date plus a kill fee equal to twenty-five percent (25%) of the remaining project fee.',
      'Cancellation by Client after kickoff triggers payment for all completed work and a cancellation fee of 30% of the unbilled project value.',
    ],
  },
  unilateral_holdback: {
    section: 'FEES AND PAYMENT',
    severity: 'HIGH',
    toxic: [
      'Client may withhold, deduct or set off any amount from payments due to Contractor for any reason Client considers appropriate.',
      'Client reserves the right to hold back any portion of the Fees at its discretion until Client decides the project is complete.',
    ],
    safe: [
      'Client may dispute an invoice only by written notice within ten (10) days stating the disputed amount and reason, and shall pay the undisputed portion on time.',
      'Any invoice dispute must be raised in writing with specific reasons within seven (7) days; undisputed amounts remain payable when due.',
    ],
  },
  subjective_acceptance: {
    section: 'FEES AND PAYMENT',
    severity: 'HIGH',
    toxic: [
      'Each Deliverable is accepted, and becomes payable, only when Client is satisfied with it in its sole and absolute discretion.',
      'Payment is conditional on the Deliverables meeting Client’s subjective expectations, as determined solely by Client.',
    ],
    safe: [
      'A Deliverable is deemed accepted if it materially conforms to the written specifications in the Statement of Work, or if Client does not reject it in writing with specific reasons within five (5) business days.',
      'Acceptance is based on the objective milestones listed in the Statement of Work. Silence for five (5) business days after delivery counts as acceptance.',
    ],
  },
  no_late_interest: {
    section: 'FEES AND PAYMENT',
    severity: 'MEDIUM',
    toxic: [
      '',
      'No interest, late fees or other charges shall accrue on overdue amounts, and Contractor shall continue performing regardless of any payment delay.',
    ],
    safe: [
      'Overdue amounts accrue interest at 1.5% per month, and Contractor may pause work while any invoice is more than fifteen (15) days overdue.',
      'Late payments incur a late fee of 2% per month. Contractor may suspend the Services until overdue invoices are paid in full.',
    ],
  },

  // ---------------- Intellectual property ----------------
  background_ip_grab: {
    section: 'INTELLECTUAL PROPERTY',
    severity: 'HIGH',
    toxic: [
      'Contractor hereby assigns to Client all tools, code libraries, templates and know-how that Contractor owned before this Agreement and uses in performing the Services.',
      'All pre-existing materials of Contractor that are incorporated into or used to create the Deliverables become the exclusive property of Client.',
    ],
    safe: [
      'Contractor retains all rights in its pre-existing materials and grants Client a non-exclusive, perpetual license to use them solely as incorporated in the Deliverables.',
      'Pre-existing tools, templates and code owned by Contractor remain Contractor’s property; Client receives a license to use them only as part of the Deliverables.',
    ],
  },
  ip_transfer_before_payment: {
    section: 'INTELLECTUAL PROPERTY',
    severity: 'HIGH',
    toxic: [
      'All right, title and interest in the Deliverables vests in Client immediately upon creation, whether or not the Fees have been paid.',
      'Ownership of each Deliverable passes to Client at the moment it is created.',
    ],
    safe: [
      'Ownership of the final Deliverables transfers to Client upon Contractor’s receipt of full payment of all Fees.',
      'Title to the Deliverables passes to Client only after Client has paid every invoice under this Agreement in full.',
    ],
  },
  broad_work_for_hire: {
    section: 'INTELLECTUAL PROPERTY',
    severity: 'MEDIUM',
    toxic: [
      'All work product, including drafts, sketches, rejected concepts and unused alternatives, is work made for hire owned exclusively by Client.',
      'Every idea, draft and concept that Contractor produces during the Term, whether or not delivered or used, belongs to Client as work made for hire.',
    ],
    safe: [
      'Only the final Deliverables accepted and paid for by Client are assigned to Client. Drafts, rejected concepts and unused alternatives remain Contractor’s property.',
      'The assignment covers the final approved Deliverables only; preliminary concepts not selected by Client stay with Contractor.',
    ],
  },
  no_portfolio_rights: {
    section: 'INTELLECTUAL PROPERTY',
    severity: 'LOW',
    toxic: [
      'Contractor shall not display, describe or reference the Deliverables or Client’s name in any portfolio, website, social media post or case study.',
      'Contractor may never publicly show any work created under this Agreement, including in a personal portfolio.',
    ],
    safe: [
      'Contractor may display the final Deliverables in its portfolio and on its website after Client has publicly launched them.',
      'After public release, Contractor may show the work in its portfolio, excluding any confidential information.',
    ],
  },
  unpaid_spec_work: {
    section: 'INTELLECTUAL PROPERTY',
    severity: 'MEDIUM',
    toxic: [
      'Client may use any pitch materials, test assignments or mock-ups submitted by Contractor without further compensation, whether or not Contractor is engaged.',
      'Concepts presented in Contractor’s proposal become available to Client for any use free of charge, even if Client does not hire Contractor.',
    ],
    safe: [
      'Client may not use any pitch, proposal or test materials submitted by Contractor unless Client pays the agreed fee for them.',
      'Proposal concepts remain Contractor’s property and may be used by Client only after the corresponding project fee is paid.',
    ],
  },
  waiver_moral_rights: {
    section: 'INTELLECTUAL PROPERTY',
    severity: 'LOW',
    toxic: [
      'Contractor irrevocably waives all moral rights, including the right of attribution and integrity, in all work product, worldwide and without exception.',
      'Contractor waives any right to be identified as the author of any work and any right to object to its modification, in every jurisdiction.',
    ],
    safe: [
      'Contractor waives moral rights only to the extent needed for Client to modify the final Deliverables, and keeps the right to be credited as author.',
      'Client may adapt the final Deliverables; Contractor retains the right of attribution where credit is customary.',
    ],
  },

  // ---------------- Term and termination ----------------
  zero_day_termination: {
    section: 'TERM AND TERMINATION',
    severity: 'MEDIUM',
    toxic: [
      'Client may terminate this Agreement at any time, for any reason, effective immediately upon notice and without liability to Contractor.',
      'Client may end this Agreement for convenience on one (1) day’s written notice.',
    ],
    safe: [
      'Client may terminate this Agreement for convenience on thirty (30) days’ written notice.',
      'Either party may terminate for convenience by giving the other party at least thirty (30) days’ written notice.',
    ],
  },
  asymmetric_termination: {
    section: 'TERM AND TERMINATION',
    severity: 'MEDIUM',
    toxic: [
      'Contractor may not terminate this Agreement for any reason before the Services are completed.',
      'Only Client has the right to terminate this Agreement early; Contractor has no right of early termination.',
    ],
    safe: [
      'Contractor may terminate this Agreement on fourteen (14) days’ written notice, or immediately if Client fails to pay an invoice within thirty (30) days of its due date.',
      'Contractor may also terminate for convenience on thirty (30) days’ written notice.',
    ],
  },
  auto_renewal_trap: {
    section: 'TERM AND TERMINATION',
    severity: 'MEDIUM',
    toxic: [
      'This Agreement automatically renews for successive twelve (12) month terms unless Contractor gives written notice of non-renewal at least ninety (90) days before the end of the current term.',
      'The Term renews automatically each year unless cancelled in writing no later than sixty (60) days before the renewal date.',
    ],
    safe: [
      'This Agreement ends when the Services in the Statement of Work are completed and does not renew automatically.',
      'This Agreement has a fixed term of six (6) months and may be extended only by a written agreement signed by both parties.',
    ],
  },

  // ---------------- Liability and indemnity ----------------
  uncapped_liability: {
    section: 'LIABILITY AND INDEMNITY',
    severity: 'HIGH',
    toxic: [
      '',
      'Contractor is liable for all losses, damages and costs of any kind arising out of the Services, without any limit as to amount.',
    ],
    safe: [
      'Each party’s total liability under this Agreement is limited to the Fees paid to Contractor in the twelve (12) months before the claim, except for fraud or wilful misconduct.',
      'Contractor’s aggregate liability is capped at the total Fees paid under this Agreement. Neither party is liable for indirect or consequential damages.',
    ],
  },
  one_sided_indemnity: {
    section: 'LIABILITY AND INDEMNITY',
    severity: 'HIGH',
    toxic: [
      'Contractor shall defend, indemnify and hold harmless Client and its affiliates from any and all claims arising out of or connected with this Agreement, including claims caused by Client’s own negligence.',
      'Contractor indemnifies Client against every claim, loss or expense relating in any way to the Services, regardless of fault.',
    ],
    safe: [
      'Each party shall indemnify the other only for third-party claims to the extent caused by its own breach of this Agreement or negligence.',
      'Contractor’s indemnity is limited to third-party claims that the Deliverables, as delivered, infringe intellectual property rights, and excludes claims caused by Client materials or modifications.',
    ],
  },

  // ---------------- Restrictions ----------------
  overbroad_non_compete: {
    section: 'RESTRICTIONS',
    severity: 'HIGH',
    toxic: [
      'For two (2) years after termination, Contractor shall not provide similar services to any business in Client’s industry anywhere in the world.',
      'For eighteen (18) months after this Agreement ends, Contractor shall not work for any company that competes with Client in any market.',
    ],
    safe: [
      'This Agreement contains no non-compete obligation. After the Term, Contractor may work for any business.',
      'Contractor is free to provide services to any business after the Term, including businesses in Client’s industry.',
    ],
  },
  aggressive_non_solicit: {
    section: 'RESTRICTIONS',
    severity: 'MEDIUM',
    toxic: [
      'For two (2) years after termination, Contractor shall not work with or provide services to any customer, vendor, supplier or partner of Client, whether or not Contractor had contact with them.',
      'Contractor shall not do business with any company in Client’s network of clients, agencies and suppliers for twenty-four (24) months after the Term.',
    ],
    safe: [
      'For six (6) months after the Term, Contractor will not actively solicit Client’s employees to leave Client.',
      'For six (6) months after the Term, Contractor will not directly solicit Client customers that Contractor worked with under this Agreement.',
    ],
  },
  exclusivity_clause: {
    section: 'RESTRICTIONS',
    severity: 'HIGH',
    toxic: [
      'During the Term, Contractor shall work exclusively for Client and shall not provide services of any kind to any other client.',
      'Contractor agrees not to accept any other freelance engagement while this Agreement is in effect.',
    ],
    safe: [
      'Contractor may provide services to other clients during the Term, provided Contractor protects Client’s confidential information.',
      'This engagement is non-exclusive. Contractor may take on other clients during the Term.',
    ],
  },

  // ---------------- Governing law and disputes ----------------
  unfavorable_venue: {
    section: 'GOVERNING LAW AND DISPUTES',
    severity: 'MEDIUM',
    toxic: [
      'Any dispute shall be resolved exclusively in the state courts of New York County, New York, and Contractor waives any objection to that venue and any right to arbitration.',
      'All disputes must be brought only in the courts of Client’s home city, and Contractor waives any right to arbitration or remote hearings.',
    ],
    safe: [
      'Disputes shall be resolved by online arbitration under the ICC Rules, with hearings held by video conference.',
      'Any dispute shall first go to good-faith negotiation for thirty (30) days, then to online mediation or arbitration that either party can attend remotely.',
    ],
  },
};

export const ALL_RISK_IDS = Object.keys(CLAUSE_LIBRARY) as RiskId[];

export const SECTION_ORDER: Section[] = [
  'SERVICES AND SCOPE',
  'FEES AND PAYMENT',
  'INTELLECTUAL PROPERTY',
  'TERM AND TERMINATION',
  'LIABILITY AND INDEMNITY',
  'RESTRICTIONS',
  'GOVERNING LAW AND DISPUTES',
];
