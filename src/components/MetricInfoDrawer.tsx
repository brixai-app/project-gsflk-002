import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { motion } from 'framer-motion';
import { X, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { aggregatedPilotMetrics, limitationsCopy } from '@/data/mockData';

export type MetricKey =
  | 'time'
  | 'risk'
  | 'outcome'
  | 'financial'
  | 'projection'
  | 'methodology';

export interface MetricInfoDrawerProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  selectedMetricKey?: MetricKey;
}

const METRIC_TITLES: Record<MetricKey, string> = {
  time: 'Time-to-Review Efficiency',
  risk: 'Risk Mix & Escalations',
  outcome: 'Review Outcomes',
  financial: 'Revenue at Risk',
  projection: 'Projection to 100 NDAs',
  methodology: 'Methodology & Scope',
};

const MetricInfoDrawer: React.FC<MetricInfoDrawerProps> = ({
  open = false,
  onOpenChange = () => undefined,
  selectedMetricKey = 'time',
}) => {
  const metrics = aggregatedPilotMetrics ?? null;
  const limitations = limitationsCopy ?? {};

  const renderDefinition = (key: MetricKey): React.ReactNode => {
    if (key === 'time') {
      return (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-gray-700">
            Time metrics compare AI-assisted review minutes to historical human-only review estimates.
            Blended time reflects the combined AI pass plus targeted human escalation review.
          </p>
          <dl className="grid grid-cols-2 gap-3 text-xs text-gray-700">
            <div>
              <dt className="font-medium text-gray-900">Total AI minutes</dt>
              <dd>{metrics?.time?.totalAiMinutes ?? 0} minutes (10 NDAs)</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Total blended minutes</dt>
              <dd>{metrics?.time?.totalBlendedMinutes ?? 0} minutes</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Average AI minutes / NDA</dt>
              <dd>{metrics?.time?.averageAiMinutes?.toFixed?.(1) ?? '0.0'} minutes</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Time saved</dt>
              <dd>
                {metrics?.time?.timeSavedMinutes ?? 0} minutes total (
                {metrics?.time?.timeSavedPercent?.toFixed?.(0) ?? '0'}%)
              </dd>
            </div>
          </dl>
          <p className="text-xs text-gray-500">
            Historical baselines were provided by the legal operations team and are treated as indicative,
            not audited. All times rounded to whole minutes for presentation.
          </p>
        </div>
      );
    }

    if (key === 'risk') {
      return (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-gray-700">
            Risk levels are assigned by human reviewers based on a standard three-tier rubric
            (Low / Medium / High) considering data privacy, IP ownership, liability caps, termination,
            governing law, and other bespoke flags.
          </p>
          <dl className="grid grid-cols-2 gap-3 text-xs text-gray-700">
            <div>
              <dt className="font-medium text-gray-900">High risk NDAs</dt>
              <dd>{metrics?.risk?.highRiskCount ?? 0} of {metrics?.totalNdas ?? 0}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Medium risk NDAs</dt>
              <dd>{metrics?.risk?.mediumRiskCount ?? 0}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Low risk NDAs</dt>
              <dd>{metrics?.risk?.lowRiskCount ?? 0}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Escalation rate</dt>
              <dd>{metrics?.risk?.escalationRatePercent?.toFixed?.(1) ?? '0.0'}%</dd>
            </div>
          </dl>
          <p className="text-xs text-gray-500">
            AI suggested risk flags; final classifications were confirmed or adjusted by human reviewers.
            Counts and percentages are directional and not a substitute for full legal review.
          </p>
        </div>
      );
    }

    if (key === 'outcome') {
      return (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-gray-700">
            Outcome labels reflect the final NDA disposition at the end of the pilot review:
            fully approved, approved with edits, or declined.
          </p>
          <dl className="grid grid-cols-3 gap-3 text-xs text-gray-700">
            <div>
              <dt className="font-medium text-gray-900">Approved</dt>
              <dd>{metrics?.outcome?.approvedCount ?? 0}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Approved with edits</dt>
              <dd>{metrics?.outcome?.approvedWithEditsCount ?? 0}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Declined</dt>
              <dd>{metrics?.outcome?.declinedCount ?? 0}</dd>
            </div>
          </dl>
          <p className="text-xs text-gray-500">
            Outcomes are influenced by business context and counterparty negotiation posture.
            The pilot did not attempt to standardize commercial decision thresholds.
          </p>
        </div>
      );
    }

    if (key === 'financial') {
      return (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-gray-700">
            Revenue at risk is a directional estimate of the annualized commercial exposure
            associated with each NDA, based on business owner input where available.
          </p>
          <dl className="grid grid-cols-2 gap-3 text-xs text-gray-700">
            <div>
              <dt className="font-medium text-gray-900">Confirmed revenue at risk</dt>
              <dd>${metrics?.financial?.totalRevenueAtRiskConfirmed?.toLocaleString?.() ?? '0'}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Including “Not confirmed”</dt>
              <dd>${metrics?.financial?.totalRevenueAtRiskAll?.toLocaleString?.() ?? '0'}</dd>
            </div>
            <div>
              <dt className="font-medium text-gray-900">Not confirmed entries</dt>
              <dd>{metrics?.financial?.notConfirmedRevenueCount ?? 0} NDAs</dd>
            </div>
          </dl>
          <p className="text-xs text-gray-500">
            “Not confirmed” flags indicate missing or unvalidated revenue figures. These are
            surfaced clearly and not imputed. All values are indicative and for prioritization only.
          </p>
        </div>
      );
    }

    if (key === 'projection') {
      return (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-gray-700">
            Projection charts linearly scale pilot averages from 10 NDAs to a 100-NDA scenario,
            assuming similar mix of risk, complexity, and escalation behavior.
          </p>
          <ul className="space-y-2 text-xs text-gray-700 list-disc pl-5">
            <li>Time and risk metrics are multiplied by the scale factor only.</li>
            <li>No learning-curve efficiency gains are assumed beyond the pilot.</li>
            <li>Projection is a scenario illustration, not a forecast or commitment.</li>
          </ul>
          <p className="text-xs text-gray-500">
            Where source fields are “Not confirmed”, the projection carries forward the same
            uncertainty and does not backfill data.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-gray-700">
          The pilot covered 10 NDAs routed through the AI-assisted workflow over a limited time window.
          Metrics focus on directional efficiency, risk surfacing, and review consistency.
        </p>
        <ul className="space-y-2 text-xs text-gray-700 list-disc pl-5">
          <li>Scope: 10 NDAs originating from standard commercial intake channels.</li>
          <li>Reviewers: existing in-house legal team using the new AI-assisted flow.</li>
          <li>Tools: internal contract repository plus the pilot AI review assistant.</li>
        </ul>
        <p className="text-xs text-gray-500">
          The methodology is intentionally conservative: nulls are retained as “Not confirmed”,
          and no adjustments are made for potential selection bias in the initial sample.
        </p>
      </div>
    );
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-40 bg-black/20 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0" />
        <Dialog.Content
          className={cn(
            'fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-white',
            'shadow-2xl border-l border-gray-200 focus:outline-none'
          )}
        >
          <motion.div
            initial={{ x: 40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="flex h-full flex-col"
          >
            <header className="flex items-start justify-between border-b border-gray-200 px-6 py-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-gray-500">
                  <Info className="h-3.5 w-3.5 text-[#1E3A8A]" />
                  Metric definition
                </div>
                <Dialog.Title className="mt-2 font-['Playfair_Display'] text-lg font-semibold text-gray-900">
                  {METRIC_TITLES[selectedMetricKey] ?? 'Metric details'}
                </Dialog.Title>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                  aria-label="Close metric details"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              <section className="space-y-6">
                {renderDefinition(selectedMetricKey)}
                <div className="h-px w-full bg-gray-200" />
                <div className="space-y-3">
                  <h3 className="font-['Playfair_Display'] text-sm font-semibold text-gray-900">
                    Limitations & disclaimers
                  </h3>
                  <p className="text-xs leading-relaxed text-gray-700">
                    {limitations?.summary ?? 'Pilot findings are directional only and should be interpreted alongside qualitative context from legal and business owners.'}
                  </p>
                  {limitations?.bullets?.length ? (
                    <ul className="space-y-1.5 text-xs text-gray-700 list-disc pl-5">
                      {limitations?.bullets?.map?.((item: string, index: number) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            </div>

            <footer className="border-t border-gray-200 px-6 py-4">
              <p className="text-[11px] leading-relaxed text-gray-500">
                This drawer is a read-only explanation layer for board and executive audiences.
                Source fields marked as “Not confirmed” are intentionally preserved and not
                interpolated or hidden.
              </p>
            </footer>
          </motion.div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export { MetricInfoDrawer };
export default MetricInfoDrawer;