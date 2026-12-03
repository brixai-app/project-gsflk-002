import React, { useMemo, useState } from 'react';
import { Info } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { aggregatedPilotMetrics, ndaPilotRecords } from '@/data/mockData';
import MetricInfoDrawer, { MetricKey } from './MetricInfoDrawer';
import NdaTableRow from './NdaTableRow';
import type { AggregatedMetrics } from '@/types';

export interface SummaryTableProps {
  className?: string;
}

export function SummaryTable({ className = '' }: SummaryTableProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedMetricKey, setSelectedMetricKey] = useState<MetricKey>('time');

  const metrics: AggregatedMetrics = useMemo(() => aggregatedPilotMetrics ?? ({} as AggregatedMetrics), []);

  const handleOpenMetricInfo = (metricKey: string) => {
    const validKey = (metricKey ?? 'time') as MetricKey;
    setSelectedMetricKey(validKey);
    setDrawerOpen(true);
  };

  const headerMetricItem = (
    label: string,
    value: string | number,
    unit: string,
    metricKey: MetricKey,
  ) => (
    <button
      type="button"
      onClick={() => handleOpenMetricInfo(metricKey)}
      className="group flex flex-1 flex-col items-start rounded-[14px] border border-gray-200 bg-white px-4 py-3 text-left transition-colors hover:border-[#1E3A8A]"
    >
      <div className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
        <span>{label}</span>
        <Info className="h-3.5 w-3.5 text-gray-400 transition-colors group-hover:text-[#1E3A8A]" />
      </div>
      <div className="mt-1.5 flex items-baseline gap-1.5">
        <span className="font-display text-xl font-semibold text-gray-900">
          {value ?? '—'}
        </span>
        <span className="text-xs font-medium text-gray-500">{unit}</span>
      </div>
    </button>
  );

  return (
    <>
      <section
        className={cn(
          'relative mx-auto mb-20 max-w-3xl border-t border-gray-200 bg-transparent pt-12',
          className,
        )}
      >
        <div className="mb-6 flex items-baseline justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight text-gray-900">
              10‑NDA Test Results
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Pilot sample: {metrics?.totalNdas ?? 10} NDAs reviewed with AI‑assisted workflow.
            </p>
          </div>
          <div className="text-right text-xs text-gray-500">
            <p>Units: minutes per NDA, count per pilot</p>
            <p className="mt-0.5">Nulls treated as “Not confirmed”</p>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-3">
          {headerMetricItem(
            'Average AI review time',
            Math.round(metrics?.time?.averageAiMinutes ?? 0),
            'minutes / NDA',
            'time',
          )}
          {headerMetricItem(
            'Escalation rate',
            (metrics?.risk?.escalationRatePercent ?? 0).toFixed(0),
            '% of NDAs',
            'risk',
          )}
          {headerMetricItem(
            'Total confirmed revenue at risk',
            (metrics?.financial?.totalRevenueAtRiskConfirmed ?? 0).toLocaleString(),
            'USD (confirmed only)',
            'financial',
          )}
        </div>

        <div className="mb-2 flex items-center justify-between text-xs text-gray-500">
          <span>Per‑NDA pilot detail</span>
          <span>Hover rows for scan; click metrics above for definitions.</span>
        </div>

        <div className="overflow-hidden rounded-[14px] border border-gray-200 bg-white">
          <div className="grid grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)_minmax(0,0.7fr)_minmax(0,0.7fr)_minmax(0,0.8fr)] border-b border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-medium text-gray-500">
            <div className="flex items-center gap-1">
              <span>NDA</span>
              <span className="text-[10px] font-normal text-gray-400">(seq)</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Counterparty / Owner</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Review time</span>
              <span className="text-[10px] font-normal text-gray-400">(minutes)</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Risk & escalations</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Outcome & exposure</span>
            </div>
          </div>

          <div className="divide-y divide-gray-100">
            {ndaPilotRecords?.map((record, index) => {
              const offsetClass =
                index % 2 === 0
                  ? 'md:translate-x-0'
                  : 'md:translate-x-[6px] lg:translate-x-[10px]';
              return (
                <motion.div
                  key={record?.id ?? index}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: index * 0.015 }}
                  className={cn('bg-white', offsetClass)}
                >
                  <NdaTableRow
                    record={record}
                    index={index}
                    onOpenMetricInfo={handleOpenMetricInfo}
                    className="transition-transform hover:-translate-y-0.5 hover:bg-gray-50 hover:shadow-sm"
                  />
                </motion.div>
              );
            })}
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-gray-500">
          Note: Where revenue at risk or critical issues are not confirmed, fields are labeled
          explicitly as “Not confirmed” and excluded from confirmed totals above.
        </p>
      </section>

      <MetricInfoDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        selectedMetricKey={selectedMetricKey}
      />
    </>
  );
}

export default SummaryTable;