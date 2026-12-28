/**
 * Synthetic evaluation set for A3: 30 contracts (20 with traps, 10 clean) plus answer keys.
 *
 * Contracts are assembled from CLAUSE_LIBRARY. For every case, each of the 24 risks gets
 * either a toxic phrasing (it is in the answer key) or a safe phrasing (it must not be
 * flagged). The phrasing variant is chosen deterministically from the case number so the
 * set is stable between runs.
 *
 * Company names, people and projects are invented.
 */
import type { Severity } from '../../shared/types.ts';
import {
  ALL_RISK_IDS,
  CLAUSE_LIBRARY,
  SECTION_ORDER,
  type RiskId,
} from './clauseLibrary.ts';

export interface ExpectedRisk {
  risk_id: RiskId;
  severity: Severity;
}

export interface EvalCase {
  id: string;
  title: string;
  kind: 'trap' | 'clean';
  text: string;
  expected: ExpectedRisk[];
}

interface CaseSpec {
  client: string;
  clientPlace: string;
  service: string;
  traps: RiskId[];
}

// 20 trap contracts. Each risk appears in at least two of them; HIGH risks appear 3+ times.
const TRAP_SPECS: CaseSpec[] = [
  { client: 'Brightline Apparel Inc.', clientPlace: 'California, USA', service: 'e-commerce product photography', traps: ['net_60_90_terms', 'missing_kill_fee'] },
  { client: 'Kestrel Analytics Ltd.', clientPlace: 'London, United Kingdom', service: 'data dashboard development', traps: ['background_ip_grab', 'ip_transfer_before_payment', 'uncapped_liability'] },
  { client: 'Harbor & Pine Studio LLC', clientPlace: 'Oregon, USA', service: 'brand identity design', traps: ['unlimited_revisions', 'no_change_order', 'subjective_acceptance'] },
  { client: 'Velora Health GmbH', clientPlace: 'Berlin, Germany', service: 'medical content writing', traps: ['one_sided_indemnity', 'overbroad_non_compete'] },
  { client: 'Northgate Logistics Pte. Ltd.', clientPlace: 'Singapore', service: 'mobile app UI design', traps: ['pay_when_paid', 'unilateral_holdback', 'no_late_interest'] },
  { client: 'Cobalt Reef Games Inc.', clientPlace: 'Washington, USA', service: '2D game art', traps: ['broad_work_for_hire', 'unpaid_spec_work', 'waiver_moral_rights'] },
  { client: 'Amberfield Realty Group', clientPlace: 'Texas, USA', service: 'website copywriting', traps: ['exclusivity_clause', 'aggressive_non_solicit', 'auto_renewal_trap'] },
  { client: 'Lumen Bridge Education Co.', clientPlace: 'Ontario, Canada', service: 'online course video editing', traps: ['zero_day_termination', 'asymmetric_termination'] },
  { client: 'Quillstone Publishing Ltd.', clientPlace: 'Dublin, Ireland', service: 'book cover illustration', traps: ['no_portfolio_rights', 'strict_subcontracting_ban', 'unfavorable_venue'] },
  { client: 'Sablewood Finance AG', clientPlace: 'Zurich, Switzerland', service: 'investor deck design', traps: ['net_60_90_terms', 'pay_when_paid', 'uncapped_liability', 'one_sided_indemnity'] },
  { client: 'Tidewater Coffee Roasters', clientPlace: 'Melbourne, Australia', service: 'packaging design', traps: ['subjective_acceptance', 'background_ip_grab'] },
  { client: 'Orchid Lane Cosmetics', clientPlace: 'Seoul, South Korea', service: 'social media content creation', traps: ['exclusivity_clause', 'overbroad_non_compete', 'unilateral_holdback'] },
  { client: 'Pinecrest Software Inc.', clientPlace: 'Colorado, USA', service: 'backend API development', traps: ['ip_transfer_before_payment', 'missing_kill_fee', 'zero_day_termination'] },
  { client: 'Redwood Civic Media', clientPlace: 'New York, USA', service: 'investigative article writing', traps: ['unfavorable_venue', 'no_late_interest'] },
  { client: 'Silverbirch Events Ltd.', clientPlace: 'Manchester, United Kingdom', service: 'event photography', traps: ['unlimited_revisions', 'asymmetric_termination', 'auto_renewal_trap'] },
  { client: 'Marlow Robotics Inc.', clientPlace: 'Massachusetts, USA', service: 'technical documentation', traps: ['uncapped_liability', 'background_ip_grab', 'exclusivity_clause'] },
  { client: 'Ivory Coastline Travel', clientPlace: 'Lisbon, Portugal', service: 'travel blog translation', traps: ['unpaid_spec_work', 'no_portfolio_rights'] },
  { client: 'Granite Peak Fitness', clientPlace: 'Utah, USA', service: 'workout app motion graphics', traps: ['pay_when_paid', 'net_60_90_terms', 'aggressive_non_solicit'] },
  { client: 'Bluefin Marketing Agency', clientPlace: 'Florida, USA', service: 'white-label landing page development', traps: ['strict_subcontracting_ban', 'no_change_order', 'one_sided_indemnity', 'overbroad_non_compete'] },
  { client: 'Copperleaf Interiors', clientPlace: 'Amsterdam, Netherlands', service: '3D interior rendering', traps: ['broad_work_for_hire', 'waiver_moral_rights', 'ip_transfer_before_payment', 'subjective_acceptance', 'unilateral_holdback'] },
];

const CLEAN_SPECS: CaseSpec[] = [
  { client: 'Fernhill Organics', clientPlace: 'Vermont, USA', service: 'label design', traps: [] },
  { client: 'Atlas Wren Consulting', clientPlace: 'Sydney, Australia', service: 'market research report writing', traps: [] },
  { client: 'Brightwater Clinics', clientPlace: 'Auckland, New Zealand', service: 'patient brochure design', traps: [] },
  { client: 'Halcyon Audio Ltd.', clientPlace: 'Bristol, United Kingdom', service: 'podcast editing', traps: [] },
  { client: 'Juniper Ridge Software', clientPlace: 'Oregon, USA', service: 'React front-end development', traps: [] },
  { client: 'Morrow Street Bakery', clientPlace: 'Chicago, USA', service: 'menu and signage design', traps: [] },
  { client: 'Solstice Language School', clientPlace: 'Madrid, Spain', service: 'curriculum translation', traps: [] },
  { client: 'Evergreen Legal Tech', clientPlace: 'Toronto, Canada', service: 'UX research and wireframes', traps: [] },
  { client: 'Kite & Compass Media', clientPlace: 'Cape Town, South Africa', service: 'documentary subtitle creation', traps: [] },
  { client: 'Nimbus Cloud Hosting', clientPlace: 'Dublin, Ireland', service: 'technical blog writing', traps: [] },
];

const CONTRACTOR_CITIES = ['Ho Chi Minh City, Vietnam', 'Hanoi, Vietnam', 'Da Nang, Vietnam'];

function buildContract(spec: CaseSpec, caseNumber: number): string {
  const trapSet = new Set(spec.traps);
  const bySection = new Map<string, string[]>();

  ALL_RISK_IDS.forEach((riskId, riskIndex) => {
    const entry = CLAUSE_LIBRARY[riskId];
    let variant = (caseNumber + riskIndex) % 2;
    // "Either party may terminate" would contradict a toxic asymmetric-termination clause.
    if (riskId === 'zero_day_termination' && trapSet.has('asymmetric_termination')) variant = 0;
    // "Contractor may also terminate" reads oddly when Client's own right is toxic; keep the explicit one.
    if (riskId === 'asymmetric_termination' && !trapSet.has(riskId)) variant = 0;
    const text = trapSet.has(riskId) ? entry.toxic[variant] : entry.safe[variant];
    if (!text) return; // absent protection
    const list = bySection.get(entry.section) ?? [];
    list.push(text);
    bySection.set(entry.section, list);
  });

  const contractorCity = CONTRACTOR_CITIES[caseNumber % CONTRACTOR_CITIES.length];
  const lines: string[] = [
    'FREELANCE SERVICES AGREEMENT',
    '',
    `This Freelance Services Agreement ("Agreement") is made between ${spec.client}, based in ${spec.clientPlace} ("Client"), and an independent contractor based in ${contractorCity} ("Contractor"). Contractor will provide ${spec.service} services ("Services") as described in the Statement of Work ("SOW") attached to this Agreement. The fees for the Services ("Fees") are set out in the SOW.`,
  ];

  let sectionNumber = 1;
  for (const section of SECTION_ORDER) {
    const clauses = bySection.get(section);
    if (!clauses || clauses.length === 0) continue;
    lines.push('', `${sectionNumber}. ${section}`);
    clauses.forEach((clause, i) => lines.push(`${sectionNumber}.${i + 1} ${clause}`));
    sectionNumber += 1;
  }

  lines.push(
    '',
    `${sectionNumber}. CONFIDENTIALITY`,
    `${sectionNumber}.1 Each party shall keep the other party’s non-public business information confidential during the Term and for two (2) years afterwards.`,
    '',
    `${sectionNumber + 1}. ENTIRE AGREEMENT`,
    `${sectionNumber + 1}.1 This Agreement and the SOW form the entire agreement between the parties and may be amended only in writing signed by both parties.`
  );

  return lines.join('\n');
}

function toCase(spec: CaseSpec, index: number, kind: 'trap' | 'clean'): EvalCase {
  const id = `${kind}-${String(index + 1).padStart(2, '0')}`;
  const caseNumber = kind === 'trap' ? index : index + 100;
  return {
    id,
    title: `${spec.client}: ${spec.service}`,
    kind,
    text: buildContract(spec, caseNumber),
    expected: spec.traps.map((risk_id) => ({ risk_id, severity: CLAUSE_LIBRARY[risk_id].severity })),
  };
}

export const EVAL_CASES: EvalCase[] = [
  ...TRAP_SPECS.map((spec, i) => toCase(spec, i, 'trap')),
  ...CLEAN_SPECS.map((spec, i) => toCase(spec, i, 'clean')),
];
