import React, { useEffect, useState, useCallback } from 'react';
import { toast } from 'sonner';
import AppShell from '@/components/AppShell';
import TopNavHeader from '@/components/TopNavHeader';
import HeroExecutiveIntro from '@/components/HeroExecutiveIntro';
import SummaryTable from '@/components/SummaryTable';
import MetricInfoDrawer, { MetricKey } from '@/components/MetricInfoDrawer';
import { ndaPilotRecords, projectedMetricsFor100 } from '@/data/mockData';
import { projectMetricsFromPilot, computeAggregatedMetrics } from '@/utils/metrics';

export interface DashboardProps {
  className?: string;
}

export function Dashboard({ className = '' }: DashboardProps) {
  const [dataLoaded, setDataLoaded] = useState(false);
  const [projectionReady, setProjectionReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedMetricKey, setSelectedMetricKey] = useState<MetricKey>('time');

  useEffect(() => {
    if (!dataLoaded && (ndaPilotRecords?.length ?? 0) > 0) {
      setDataLoaded(true);
      toast.success('Pilot dataset loaded', {
        description: '10 NDAs imported from mock Excel JSON.',
      });
    }
  }, [dataLoaded]);

  useEffect(() => {
    if (!dataLoaded || projectionReady) return;
    try {
      const aggregated = computeAggregatedMetrics(ndaPilotRecords ?? []);
      const projection = projectMetricsFromPilot(
        aggregated,
        projectedMetricsFor100?.assumptions ?? {
          scaleToNdas: 100,
          assumeRiskMixConstant: true,
          assumeTimePerNdaConstant: true,
        }
      );
      if (projection?.assumptions?.scaleToNdas === 100) {
        setProjectionReady(true);
        toast.success('Projection computed', {
          description: 'Scaled to 100 NDAs using pilot risk and time profile.',
        });
      }
    } catch (error) {
      toast.error('Projection failed', {
        description: 'Unable to compute projection from pilot metrics.',
      });
    }
  }, [dataLoaded, projectionReady]);

  const handleOpenMetricInfo = useCallback((metricKey: string) => {
    const normalizedKey = (metricKey ?? 'time') as MetricKey;
    setSelectedMetricKey(normalizedKey);
    setDrawerOpen(true);
  }, []);

  return (
    <AppShell className={className}>
      <div className="min-h-screen bg-gray-100 text-gray-900">
        <TopNavHeader className="border-b border-gray-200 bg-white/80 backdrop-blur-sm" />
        <main className="mx-auto flex max-w-4xl flex-col gap-16 px-4 pb-20 pt-10 sm:px-6 lg:px-0">
          <section aria-labelledby="hero-intro">
            <HeroExecutiveIntro />
          </section>
          <section
            aria-labelledby="pilot-summary"
            className="border-y border-gray-200 py-10"
          >
            <SummaryTable />
          </section>
          <section
            aria-labelledby="nda-detail"
            className="space-y-4 border-b border-gray-200 pb-10"
          >
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <h2
                  id="nda-detail"
                  className="font-['Playfair_Display'] text-xl font-semibold text-gray-900"
                >
                  Per‑NDA review detail
                </h2>
                <p className="text-sm text-gray-600">
                  Ordered by pilot sequence; nulls explicitly marked as &ldquo;Not confirmed&rdquo;.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleOpenMetricInfo('methodology')}
                className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-gray-400 hover:bg-gray-50"
              >
                View methodology
              </button>
            </div>
            <div className="space-y-2">
              {(ndaPilotRecords ?? []).map((record, index) => (
                <div
                  key={record?.id ?? index}
                  className={index % 2 === 0 ? 'translate-x-0' : 'translate-x-3 md:translate-x-6'}
                >
                  
                </div>
              ))}
            </div>
          </section>
          <section
            aria-labelledby="projection-band"
            className="space-y-4 border-b border-gray-200 pb-10"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wide text-indigo-900">
                  PROJECTION (100 NDAs)
                </p>
                <h2
                  id="projection-band"
                  className="font-['Playfair_Display'] text-xl font-semibold text-gray-900"
                >
                  Scaled review impact at 100‑NDA run‑rate
                </h2>
              </div>
              <button
                type="button"
                onClick={() => handleOpenMetricInfo('projection')}
                className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-900 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-indigo-300 hover:bg-indigo-100"
              >
                Projection notes
              </button>
            </div>
            <div className="rounded-[14px] border border-indigo-100 bg-white px-4 py-3 text-sm text-gray-700 shadow-sm">
              <p>
                Projection assumes constant risk mix and time per NDA from the 10‑NDA pilot,
                scaled linearly to a 100‑NDA portfolio. See drawer for metric‑level definitions
                and caveats.
              </p>
            </div>
          </section>
          <section
            aria-labelledby="limitations"
            className="space-y-4 border-b border-gray-200 pb-10"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="limitations"
                className="font-['Playfair_Display'] text-xl font-semibold text-gray-900"
              >
                Limitations and interpretation notes
              </h2>
              <button
                type="button"
                onClick={() => handleOpenMetricInfo('financial')}
                className="rounded-full border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700 shadow-sm transition-transform hover:-translate-y-0.5 hover:border-gray-400 hover:bg-gray-50"
              >
                Revenue definitions
              </button>
            </div>
          </section>
          <section aria-labelledby="board-request" className="pb-4">
            <h2
              id="board-request"
              className="font-['Playfair_Display'] text-xl font-semibold text-gray-900"
            >
              Board request
            </h2>
            <p className="mt-2 text-sm text-gray-700">
              The team is seeking approval to expand the AI‑assisted review pattern to a
              100‑NDA portfolio under the assumptions and guardrails outlined above, with
              no change to legal sign‑off authority.
            </p>
          </section>
        </main>
        <MetricInfoDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          selectedMetricKey={selectedMetricKey}
        />
      </div>
    </AppShell>
  );
}

export default Dashboard;