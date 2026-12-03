export type NullableFieldStatus = 'confirmed' | 'not_confirmed';

export interface NullableStringField {
  value: string | null;
  status: NullableFieldStatus;
}

export interface NullableNumberField {
  value: number | null;
  status: NullableFieldStatus;
  unit?: string;
}

export type RiskLevel = 'Low' | 'Medium' | 'High';

export type ReviewOutcome = 'Approved' | 'Approved with edits' | 'Declined';

export interface NdaReviewer {
  name: string;
  role: string;
}

export interface NdaRiskFlags {
  dataPrivacy?: boolean;
  ipOwnership?: boolean;
  liabilityCap?: boolean;
  termination?: boolean;
  governingLaw?: boolean;
  other?: boolean;
}

export interface NDARecord {
  id: string;
  sequence: number;
  counterparty: string;
  businessOwner: string;
  sector: string;
  jurisdiction: string;
  aiReviewTimeMinutes: number;
  humanReviewTimeMinutes: number;
  blendedReviewTimeMinutes: number;
  clausesReviewed: number;
  escalations: number;
  riskLevel: RiskLevel;
  outcome: ReviewOutcome;
  signedDate?: string;
  reviewer?: NdaReviewer;
  criticalIssues?: NullableStringField;
  revenueAtRisk?: NullableNumberField;
  qualitativeNotes?: NullableStringField;
  riskFlags?: NdaRiskFlags;
}

export interface AggregatedTimeMetrics {
  totalAiMinutes: number;
  totalHumanMinutes: number;
  totalBlendedMinutes: number;
  averageAiMinutes: number;
  averageHumanMinutes: number;
  averageBlendedMinutes: number;
  timeSavedMinutes: number;
  timeSavedPercent: number;
}

export interface AggregatedRiskMetrics {
  highRiskCount: number;
  mediumRiskCount: number;
  lowRiskCount: number;
  escalationRatePercent: number;
  avgEscalationsPerNda: number;
}

export interface AggregatedOutcomeMetrics {
  approvedCount: number;
  approvedWithEditsCount: number;
  declinedCount: number;
}

export interface AggregatedFinancialMetrics {
  totalRevenueAtRiskConfirmed: number;
  totalRevenueAtRiskAll: number;
  notConfirmedRevenueCount: number;
}

export interface AggregatedMetrics {
  totalNdas: number;
  time: AggregatedTimeMetrics;
  risk: AggregatedRiskMetrics;
  outcome: AggregatedOutcomeMetrics;
  financial: AggregatedFinancialMetrics;
}

export interface ProjectionAssumptions {
  scaleToNdas: number;
  assumeRiskMixConstant: boolean;
  assumeTimePerNdaConstant: boolean;
}

export interface ProjectionMetrics {
  assumptions: ProjectionAssumptions;
  projectedTime: AggregatedTimeMetrics;
  projectedRisk: AggregatedRiskMetrics;
  projectedOutcome: AggregatedOutcomeMetrics;
  projectedFinancial: AggregatedFinancialMetrics;
}

export default {};