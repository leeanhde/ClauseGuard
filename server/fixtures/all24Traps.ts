/**
 * Synthetic contract (written for testing, not a real client document) that contains
 * all 24 checklist risks. Six of them are "missing protection" risks, so they are
 * represented by the absence of a clause (no kill fee, no late interest, no change order,
 * no revision cap, no portfolio carve-out, no liability cap) and by explicit bad wording.
 */
export const ALL_24_TRAPS_CONTRACT = `INDEPENDENT CONTRACTOR SERVICES AGREEMENT

This Independent Contractor Services Agreement ("Agreement") is entered into between Northwind Media Holdings LLC, a Delaware limited liability company ("Client"), and the undersigned independent contractor ("Contractor").

1. SERVICES. Contractor shall provide website design, copywriting and front-end development services as requested by Client from time to time. Contractor shall make all revisions requested by Client until Client is fully satisfied, and any additional requests made by Client during the Term shall be deemed included in the Fees.

2. FEES AND PAYMENT.
2.1 Client shall pay Contractor's undisputed invoices within ninety (90) days after Client's receipt of the invoice.
2.2 Where the Services are performed for an end customer of Client, Client's obligation to pay Contractor is conditioned upon Client first receiving payment from that end customer.
2.3 Payment is subject to acceptance of the Deliverables by Client in its sole and absolute discretion.
2.4 Client may withhold, deduct or set off any amount from any payment due to Contractor for any reason Client deems appropriate.
2.5 If Client cancels any project, Client shall have no obligation to pay for work not yet accepted.

3. INTELLECTUAL PROPERTY.
3.1 All work product, including all drafts, sketches, concepts, unused alternatives and preliminary materials, shall be considered "work made for hire" and shall be the sole property of Client.
3.2 All right, title and interest in the Deliverables shall vest in Client immediately upon creation, regardless of whether any Fees have been paid.
3.3 Contractor hereby assigns to Client all rights in any tools, code libraries, templates, frameworks and know-how owned or developed by Contractor prior to or outside of this Agreement that are used in performing the Services.
3.4 Contractor shall not display, reference or include any Deliverables or the Client name in any portfolio, website, social media or case study.
3.5 Client may use any pitch materials, test assignments, mock-ups or proposals submitted by Contractor without further compensation, whether or not Contractor is engaged.
3.6 Contractor irrevocably waives all moral rights, including the right of attribution and integrity, in all work product, worldwide and without exception.

4. TERM AND TERMINATION.
4.1 This Agreement has an initial term of twelve (12) months and shall automatically renew for successive twelve (12) month periods unless Contractor gives written notice of non-renewal at least ninety (90) days before the end of the then-current term.
4.2 Client may terminate this Agreement at any time, for any reason or no reason, upon one (1) day's written notice, without any liability to Contractor.
4.3 Contractor may not terminate this Agreement before the end of the then-current term.

5. PERSONNEL. Contractor shall personally perform all Services and shall not engage any subcontractor, assistant, employee or agent for any portion of the Services.

6. EXCLUSIVITY. During the Term, Contractor shall work exclusively for Client and shall not provide services of any kind to any other client or business.

7. RESTRICTIVE COVENANTS.
7.1 For a period of three (3) years after termination, Contractor shall not provide design, writing or development services to any business in the media, marketing, technology or e-commerce industries anywhere in the world.
7.2 For a period of two (2) years after termination, Contractor shall not solicit, work with or provide services to any customer, vendor, supplier, agency or partner of Client, whether or not Contractor had contact with them.

8. LIABILITY AND INDEMNITY.
8.1 Contractor shall be liable for all losses, damages, costs and expenses of any kind arising out of or relating to the Services, without limitation as to amount.
8.2 Contractor shall defend, indemnify and hold harmless Client, its affiliates, officers and customers from and against any and all claims, losses and liabilities arising out of or in any way connected with this Agreement or the Services, regardless of the cause, including Client's own negligence.

9. GOVERNING LAW AND VENUE. This Agreement shall be governed by the laws of the State of Delaware, and any dispute shall be resolved exclusively in the state or federal courts located in Wilmington, Delaware. Contractor waives any objection to such venue and any right to arbitration.

10. ENTIRE AGREEMENT. This Agreement is the entire agreement between the parties. Any change to the Services may be requested by Client orally or in writing at any time.

IN WITNESS WHEREOF, the parties have executed this Agreement as of the Effective Date.`;

export const ALL_24_RISK_IDS = [
  'net_60_90_terms',
  'pay_when_paid',
  'missing_kill_fee',
  'unilateral_holdback',
  'subjective_acceptance',
  'no_late_interest',
  'background_ip_grab',
  'ip_transfer_before_payment',
  'broad_work_for_hire',
  'no_portfolio_rights',
  'unpaid_spec_work',
  'waiver_moral_rights',
  'unlimited_revisions',
  'no_change_order',
  'zero_day_termination',
  'asymmetric_termination',
  'auto_renewal_trap',
  'strict_subcontracting_ban',
  'uncapped_liability',
  'one_sided_indemnity',
  'overbroad_non_compete',
  'aggressive_non_solicit',
  'exclusivity_clause',
  'unfavorable_venue',
] as const;
