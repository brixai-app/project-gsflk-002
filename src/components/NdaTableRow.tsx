import React from 'react';
import { motion } from 'framer-motion';
import { Info } from 'lucide-react';
import type { NDARecord } from '@/types';
import { cn } from '@/lib/utils';
import { formatSecondsToMinutesLabel, normalizeNullableNumberField } from '@/utils/metrics';

export interface NdaTableRowProps {
  record?: NDARecord;
  index?: number;
  onOpenMetricInfo?: (metricKey: string) => void;
  className?: string;
}

export function NdaTableRow({
  record,
  index = 0,
  onOpenMetricInfo,
  className = '',
}: NdaTableRowProps) {
  const fallbackRecord: NDARecord = {
    id: '',
    sequence: 0,
    counterparty: 'Unknown counterparty',
    businessOwner: 'Unassigned',
    sector: 'Not confirmed',
    jurisdiction: 'Not confirmed',
    aiReviewTimeMinutes: 0,
    humanReviewTimeMinutes: 0,
    blendedReviewTimeMinutes: 0,
    clausesReviewed: 0,
    escalations: 0,
    riskLevel: 'Medium',
    outcome: 'Approved',
  };

  const row = record ?? fallbackRecord;
  const offsetClass =
    index % 2 === 0
      ? 'pl-6 pr-3 md:pl-10 md:pr-6'
      : 'pl-3 pr-6 md:pl-6 md:pr-10';

  const criticalIssuesLabel =
    row.criticalIssues?.status === 'confirmed'
      ? row.criticalIssues?.value ?? 'Not confirmed'
      : 'Not confirmed';

  const revenueField = normalizeNullableNumberField(
    row.revenueAtRisk,
    row.revenueAtRisk?.unit ?? 'USD',
  );
  const revenueLabel =
    revenueField.status === 'confirmed' && revenueField.value !== null
      ? `${revenueField.value.toLocaleString()} ${revenueField.unit ?? ''}`.trim()
      : 'Not confirmed';

  const notesLabel =
    row.qualitativeNotes?.status === 'confirmed'
      ? row.qualitativeNotes?.value ?? 'Not confirmed'
      : 'Not confirmed';

  const handleMetricClick = (metricKey: string) => {
    if (onOpenMetricInfo) {
      onOpenMetricInfo(metricKey);
    }
  };

  return (
    <motion.tr
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      whileHover={{ scale: 1.02, boxShadow: '0 14px 35px rgba(15,23,42,0.10)' }}
      transition={{ duration: 0.25 }}
      className={cn(
        'group relative rounded-[14px] bg-white/90 align-top text-sm text-slate-900',
        offsetClass,
        className,
      )}
    >
      <td className="py-4 align-top">
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-xs font-medium text-slate-400">
              NDA {row.sequence ?? 0}
            </span>
            <span
              className={cn(
                'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                row.riskLevel === 'High' && 'bg-red-50 text-red-700',
                row.riskLevel === 'Medium' && 'bg-amber-50 text-amber-700',
                row.riskLevel === 'Low' && 'bg-emerald-50 text-emerald-700',
              )}
            >
              {row.riskLevel ?? 'Medium'} risk
            </span>
          </div>
          <div className="text-[15px] font-semibold text-slate-900">
            {row.counterparty ?? 'Unknown counterparty'}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{row.sector ?? 'Not confirmed'}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>{row.jurisdiction ?? 'Not confirmed'}</span>
            <span className="h-1 w-1 rounded-full bg-slate-300" />
            <span>
              Owner: {row.businessOwner ?? 'Not confirmed'}
            </span>
          </div>
        </div>
      </td>
      <td className="py-4 align-top">
        <div className="flex flex-col gap-1 text-xs text-slate-600">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-slate-700">Review time</span>
            <button
              type="button"
              onClick={() => handleMetricClick('time')}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900"
              aria-label="Open time metric definition"
            >
              <Info className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <span className="text-[11px] text-slate-500">AI</span>
            <span className="font-medium">
              {formatSecondsToMinutesLabel(
                (row.aiReviewTimeMinutes ?? 0) * 60,
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <span className="text-[11px] text-slate-500">Human</span>
            <span className="font-medium">
              {formatSecondsToMinutesLabel(
                (row.humanReviewTimeMinutes ?? 0) * 60,
              )}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
            <span className="text-[11px] text-slate-500">Blended</span>
            <span className="font-medium text-slate-900">
              {formatSecondsToMinutesLabel(
                (row.blendedReviewTimeMinutes ?? 0) * 60,
              )}
            </span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            {row.clausesReviewed ?? 0} clauses, {row.escalations ?? 0}{' '}
            escalations
          </div>
        </div>
      </td>
      <td className="py-4 align-top">
        <div className="flex flex-col gap-1 text-xs text-slate-600">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-slate-700">Issues & risk</span>
            <button
              type="button"
              onClick={() => handleMetricClick('risk')}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900"
              aria-label="Open risk metric definition"
            >
              <Info className="h-3.5 w-3.5" />
            </button>
          </div>
          <p className="line-clamp-2 text-[11px] text-slate-500">
            {criticalIssuesLabel}
          </p>
          <div className="mt-1 flex flex-wrap gap-1">
            {row.riskFlags?.dataPrivacy && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-700">
                Data privacy
              </span>
            )}
            {row.riskFlags?.ipOwnership && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-700">
                IP ownership
              </span>
            )}
            {row.riskFlags?.liabilityCap && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-700">
                Liability cap
              </span>
            )}
            {row.riskFlags?.termination && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-700">
                Termination
              </span>
            )}
            {row.riskFlags?.governingLaw && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-700">
                Governing law
              </span>
            )}
            {row.riskFlags?.other && (
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] text-slate-700">
                Other
              </span>
            )}
            {!row.riskFlags && (
              <span className="text-[11px] text-slate-400">
                Not confirmed
              </span>
            )}
          </div>
        </div>
      </td>
      <td className="py-4 align-top">
        <div className="flex h-full flex-col justify-between gap-2 text-xs text-slate-600">
          <div className="flex items-center justify-between gap-2">
            <span className="font-medium text-slate-700">Outcome</span>
            <button
              type="button"
              onClick={() => handleMetricClick('financial')}
              className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-300 hover:text-slate-900"
              aria-label="Open financial metric definition"
            >
              <Info className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                'inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium',
                row.outcome === 'Approved' && 'bg-emerald-50 text-emerald-700',
                row.outcome === 'Approved with edits' &&
                  'bg-amber-50 text-amber-700',
                row.outcome === 'Declined' && 'bg-red-50 text-red-700',
              )}
            >
              {row.outcome ?? 'Approved'}
            </span>
            <span className="text-[11px] text-slate-400">
              {row.signedDate ?? 'Not signed'}
            </span>
          </div>
          <div className="mt-1 text-[11px] text-slate-500">
            Revenue at risk: <span className="font-medium">{revenueLabel}</span>
          </div>
          <p className="mt-1 line-clamp-2 text-[11px] text-slate-400">
            {notesLabel}
          </p>
          {row.reviewer?.name && (
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-400">
              <span>Reviewer: {row.reviewer.name}</span>
              <span>{row.reviewer.role ?? ''}</span>
            </div>
          )}
        </div>
      </td>
    </motion.tr>
  );
}

export default NdaTableRow;