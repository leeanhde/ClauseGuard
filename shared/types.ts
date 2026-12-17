export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';
export type Severity = 'HIGH' | 'MEDIUM' | 'LOW';
export type FindingType = 'toxic_clause' | 'missing_protection';
export type RiskCategory =
  | 'Payment & Cash Flow'
  | 'IP & Ownership'
  | 'Scope & Termination'
  | 'Liability & Restrictions';

export interface ContractSummary {
  document_type: string;
  overall_risk_score: number;
  risk_level: RiskLevel;
  high_risk_count: number;
  medium_risk_count: number;
  low_risk_count: number;
  executive_summary: string;
}

export interface Finding {
  risk_id: string;
  finding_type: FindingType;
  category: RiskCategory;
  severity: Severity;
  clause_title: string;
  section_reference: string;
  exact_quote: string | null;
  why_it_hurts: string;
  suggested_redline: string;
  negotiation_email: string;
}

export interface RawGeminiScanResult {
  is_valid_contract: boolean;
  rejection_reason: string | null;
  contract_summary: ContractSummary;
  findings: Finding[];
}

export interface LockedTeaser {
  severity: Severity;
  category: RiskCategory;
  finding_type: FindingType;
}

export interface ScanApiResponse {
  is_valid_contract: boolean;
  rejection_reason: string | null;
  contract_summary: ContractSummary;
  free_finding: Finding | null;
  locked_teasers: LockedTeaser[];
  report_hash: string;
  encrypted_report: string;
}

export interface StoredScanRecord {
  scan: ScanApiResponse;
  unlockedFindings: Finding[] | null;
  sourceLabel: string;
  redactedCount: number;
  scannedAt: number;
  expiresAt: number;
}

export interface CheckoutApiResponse {
  checkout_url?: string;
  client_secret?: string;
  checkout_id?: string;
  dev_mode?: boolean;
  message?: string;
}

export interface UnlockApiResponse {
  findings: Finding[];
  method: 'polar_checkout' | 'license_key' | 'dev_bypass';
}
