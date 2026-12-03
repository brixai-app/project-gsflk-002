import { ndaPilotRecords } from '@/data/mockData';
import type {
  NDARecord,
  AggregatedMetrics,
  AggregatedTimeMetrics,
  AggregatedRiskMetrics,
  AggregatedOutcomeMetrics,
  AggregatedFinancialMetrics,
  ProjectionAssumptions,
  ProjectionMetrics,
  NullableNumberField,
} from '@/types';

export function formatSecondsToMinutesLabel(seconds: number | null | undefined): string {
  if (seconds == null || Number.isNaN(seconds)) {
    return 'Not confirmed';
  }
  if (seconds <= 0) {
    return '0 min';
  }
  const minutes = seconds / 60;
  if (minutes < 1) {
    return `${seconds.toFixed(0)} sec`;
  }
  if (minutes < 10) {
    return `${minutes.toFixed(1)} min`;
  }
  return `${Math.round(minutes)} min`;
}

export function normalizeNullableNumberField(
  field: NullableNumberField | null | undefined,
  fallbackUnit: string = '',
): NullableNumberField {
  if (!field) {
    return { value: null, status: 'not_confirmed', unit: fallbackUnit || undefined };
  }
  const value = field?.value ?? null;
  const status = field?.status ?? 'not_confirmed';
  const unit = (field?.unit ?? fallbackUnit) || undefined;
  return { value, status, unit };
}

function safeNumber(value: number | null | undefined): number {
  if (value == null || Number.isNaN(value)) {
    return 0;
  }
  return value;
}

export function computeAggregatedTimeMetrics(records: NDARecord[] = ndaPilotRecords): AggregatedTimeMetrics {
  const totalNdas = records?.length ?? 0;
  if (totalNdas === 0) {
    return {
      totalAiMinutes: 0,
      totalHumanMinutes: 0,
      totalBlendedMinutes: 0,
      averageAiMinutes: 0,
      averageHumanMinutes: 0,
      averageBlendedMinutes: 0,
      timeSavedMinutes: 0,
      timeSavedPercent: 0,
    };
  }

  let totalAiMinutes = 0;
  let totalHumanMinutes = 0;
  let totalBlendedMinutes = 0;

  records?.forEach((r) => {
    totalAiMinutes += safeNumber(r?.aiReviewTimeMinutes);
    totalHumanMinutes += safeNumber(r?.humanReviewTimeMinutes);
    totalBlendedMinutes += safeNumber(r?.blendedReviewTimeMinutes);
  });

  const averageAiMinutes = totalAiMinutes / totalNdas;
  const averageHumanMinutes = totalHumanMinutes / totalNdas;
  const averageBlendedMinutes = totalBlendedMinutes / totalNdas;
  const timeSavedMinutes = totalHumanMinutes - totalBlendedMinutes;
  const timeSavedPercent =
    totalHumanMinutes > 0 ? (timeSavedMinutes / totalHumanMinutes) * 100 : 0;

  return {
    totalAiMinutes,
    totalHumanMinutes,
    totalBlendedMinutes,
    averageAiMinutes,
    averageHumanMinutes,
    averageBlendedMinutes,
    timeSavedMinutes,
    timeSavedPercent,
  };
}

export function computeAggregatedRiskMetrics(records: NDARecord[] = ndaPilotRecords): AggregatedRiskMetrics {
  const totalNdas = records?.length ?? 0;
  if (totalNdas === 0) {
    return {
      highRiskCount: 0,
      mediumRiskCount: 0,
      lowRiskCount: 0,
      escalationRatePercent: 0,
      avgEscalationsPerNda: 0,
    };
  }

  let highRiskCount = 0;
  let mediumRiskCount = 0;
  let lowRiskCount = 0;
  let totalEscalations = 0;
  let anyEscalationCount = 0;

  records?.forEach((r) => {
    const risk = r?.riskLevel ?? 'Low';
    if (risk === 'High') highRiskCount += 1;
    else if (risk === 'Medium') mediumRiskCount += 1;
    else lowRiskCount += 1;

    const escalations = safeNumber(r?.escalations);
    totalEscalations += escalations;
    if (escalations > 0) anyEscalationCount += 1;
  });

  const escalationRatePercent = (anyEscalationCount / totalNdas) * 100;
  const avgEscalationsPerNda = totalEscalations / totalNdas;

  return {
    highRiskCount,
    mediumRiskCount,
    lowRiskCount,
    escalationRatePercent,
    avgEscalationsPerNda,
  };
}

export function computeAggregatedOutcomeMetrics(records: NDARecord[] = ndaPilotRecords): AggregatedOutcomeMetrics {
  let approvedCount = 0;
  let approvedWithEditsCount = 0;
  let declinedCount = 0;

  records?.forEach((r) => {
    const outcome = r?.outcome;
    if (outcome === 'Approved') approvedCount += 1;
    else if (outcome === 'Approved with edits') approvedWithEditsCount += 1;
    else if (outcome === 'Declined') declinedCount += 1;
  });

  return { approvedCount, approvedWithEditsCount, declinedCount };
}

export function computeAggregatedFinancialMetrics(records: NDARecord[] = ndaPilotRecords): AggregatedFinancialMetrics {
  let totalRevenueAtRiskConfirmed = 0;
  let totalRevenueAtRiskAll = 0;
  let notConfirmedRevenueCount = 0;

  records?.forEach((r) => {
    const field = normalizeNullableNumberField(r?.revenueAtRisk, 'USD');
    const value = safeNumber(field?.value);
    totalRevenueAtRiskAll += value;
    if (field?.status === 'confirmed') {
      totalRevenueAtRiskConfirmed += value;
    } else if (field?.value != null) {
      notConfirmedRevenueCount += 1;
    }
  });

  return {
    totalRevenueAtRiskConfirmed,
    totalRevenueAtRiskAll,
    notConfirmedRevenueCount,
  };
}

export function computeAggregatedMetrics(records: NDARecord[] = ndaPilotRecords): AggregatedMetrics {
  const totalNdas = records?.length ?? 0;
  const time = computeAggregatedTimeMetrics(records);
  const risk = computeAggregatedRiskMetrics(records);
  const outcome = computeAggregatedOutcomeMetrics(records);
  const financial = computeAggregatedFinancialMetrics(records);

  return {
    totalNdas,
    time,
    risk,
    outcome,
    financial,
  };
}

export function projectMetricsFromPilot(
  metrics: AggregatedMetrics,
  assumptions: ProjectionAssumptions,
): ProjectionMetrics {
  const scale = assumptions?.scaleToNdas ?? 0;
  const baseCount = metrics?.totalNdas || 1;
  const factor = baseCount > 0 ? scale / baseCount : 0;

  const time = metrics?.time;
  const risk = metrics?.risk;
  const outcome = metrics?.outcome;
  const financial = metrics?.financial;

  const projectedTime: AggregatedTimeMetrics = {
    totalAiMinutes: safeNumber(time?.totalAiMinutes) * factor,
    totalHumanMinutes: safeNumber(time?.totalHumanMinutes) * factor,
    totalBlendedMinutes: safeNumber(time?.totalBlendedMinutes) * factor,
    averageAiMinutes: safeNumber(time?.averageAiMinutes),
    averageHumanMinutes: safeNumber(time?.averageHumanMinutes),
    averageBlendedMinutes: safeNumber(time?.averageBlendedMinutes),
    timeSavedMinutes: safeNumber(time?.timeSavedMinutes) * factor,
    timeSavedPercent: safeNumber(time?.timeSavedPercent),
  };

  const projectedRisk: AggregatedRiskMetrics = {
    highRiskCount: Math.round(safeNumber(risk?.highRiskCount) * factor),
    mediumRiskCount: Math.round(safeNumber(risk?.mediumRiskCount) * factor),
    lowRiskCount: Math.round(safeNumber(risk?.lowRiskCount) * factor),
    escalationRatePercent: safeNumber(risk?.escalationRatePercent),
    avgEscalationsPerNda: safeNumber(risk?.avgEscalationsPerNda),
  };

  const projectedOutcome: AggregatedOutcomeMetrics = {
    approvedCount: Math.round(safeNumber(outcome?.approvedCount) * factor),
    approvedWithEditsCount: Math.round(
      safeNumber(outcome?.approvedWithEditsCount) * factor,
    ),
    declinedCount: Math.round(safeNumber(outcome?.declinedCount) * factor),
  };

  const projectedFinancial: AggregatedFinancialMetrics = {
    totalRevenueAtRiskConfirmed:
      safeNumber(financial?.totalRevenueAtRiskConfirmed) * factor,
    totalRevenueAtRiskAll: safeNumber(financial?.totalRevenueAtRiskAll) * factor,
    notConfirmedRevenueCount: Math.round(
      safeNumber(financial?.notConfirmedRevenueCount) * factor,
    ),
  };

  return {
    assumptions: {
      scaleToNdas: scale,
      assumeRiskMixConstant: assumptions?.assumeRiskMixConstant ?? true,
      assumeTimePerNdaConstant: assumptions?.assumeTimePerNdaConstant ?? true,
    },
    projectedTime,
    projectedRisk,
    projectedOutcome,
    projectedFinancial,
  };
}

const metrics = {
  formatSecondsToMinutesLabel,
  normalizeNullableNumberField,
  computeAggregatedTimeMetrics,
  computeAggregatedRiskMetrics,
  computeAggregatedOutcomeMetrics,
  computeAggregatedFinancialMetrics,
  computeAggregatedMetrics,
  projectMetricsFromPilot,
};

export default metrics;