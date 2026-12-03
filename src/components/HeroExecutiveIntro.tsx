import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Info } from 'lucide-react';
import { aggregatedPilotMetrics, HERO_IMAGE_URL } from '@/data/mockData';
import { cn } from '@/lib/utils';

export interface HeroExecutiveIntroProps {
  className?: string;
}

function HighlightStat({
  label = '',
  value = '',
  helper = '',
}: {
  label?: string;
  value?: string;
  helper?: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="text-xs font-medium tracking-tight text-gray-500">
        {label}
      </div>
      <div className="text-lg font-semibold text-gray-900">{value}</div>
      {helper ? (
        <div className="text-[11px] text-gray-500 leading-snug">{helper}</div>
      ) : null}
    </div>
  );
}

export function HeroExecutiveIntro({ className = '' }: HeroExecutiveIntroProps) {
  const totalNdas = aggregatedPilotMetrics?.totalNdas ?? 0;
  const timeSavedPercent =
    aggregatedPilotMetrics?.time?.timeSavedPercent ?? 0;
  const escalationRate =
    aggregatedPilotMetrics?.risk?.escalationRatePercent ?? 0;
  const approvedRatio =
    aggregatedPilotMetrics?.outcome?.approvedCount ??
    0 + (aggregatedPilotMetrics?.outcome?.approvedWithEditsCount ?? 0);

  return (
    <section
      className={cn(
        'relative min-h-[90vh] border-b border-gray-200 bg-[#F3F4F6]',
        className,
      )}
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-10 px-6 pb-14 pt-20 lg:flex-row lg:gap-14 lg:pb-20 lg:pt-24">
        <motion.div
          className="flex-1 space-y-6 lg:pt-4"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs font-medium text-gray-600">
            <span className="h-1.5 w-1.5 rounded-full bg-[#1E3A8A]" />
            NDA Pilot Executive Dashboard · 10‑NDA AI review
          </div>
          <div className="space-y-4">
            <h1 className="font-['Playfair_Display'] text-3xl leading-snug text-gray-900 sm:text-4xl lg:text-[2.6rem]">
              Early signal: AI‑assisted NDA review materially shortens cycle
              time without raising risk.
            </h1>
            <p className="max-w-xl font-['Inter'] text-sm leading-relaxed text-gray-600">
              This board‑ready view summarises a 10‑NDA pilot: where time was
              saved, how risk surfaced, and what a controlled scale‑up to 100
              NDAs could credibly deliver.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-gray-600">
            <button
              type="button"
              className="inline-flex items-center gap-1.5 rounded-[14px] bg-[#1E3A8A] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
            >
              View pilot detail
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <div className="flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5 text-gray-500" />
              <span className="leading-none">
                Preview‑only. Metrics fixed to 10‑NDA pilot.
              </span>
            </div>
          </div>
        </motion.div>

        <motion.aside
          className="relative flex-1 lg:max-w-md"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.08 }}
        >
          <div className="relative overflow-hidden rounded-[18px] border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-200 bg-gray-50 px-4 py-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium uppercase tracking-[0.09em] text-gray-500">
                  Verified pilot evidence
                </span>
                <span className="rounded-full bg-white px-2 py-0.5 text-[10px] font-medium text-gray-500">
                  Workbench / analytics view
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-4 p-4">
              <div className="relative overflow-hidden rounded-[14px] border border-gray-100 bg-gray-50">
                <img
                  src={HERO_IMAGE_URL ?? 'https://brixai-assets-1.s3.ap-south-1.amazonaws.com/users/gSflKACebAcpnBNqv5PcxLNdAmD3/projects/002/assets/feb946ac-8121-4759-ab45-0614bae43aa6.png'}
                  alt="Screenshot Dataset_NDA_Pilot.png"
                  crossOrigin="anonymous"
                  className="h-40 w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 rounded-[10px] bg-black/55 px-2 py-1 text-[10px] font-medium text-white">
                  Live dataset, 10 NDAs, anonymised
                </div>
              </div>
              <div className="relative flex flex-col gap-3 rounded-[14px] border border-gray-100 bg-gray-50 px-3.5 py-3">
                <div className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-[#1E3A8A]" />
                <div className="pl-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gray-500">
                      Pilot at a glance
                    </div>
                    <div className="text-[11px] text-gray-500">
                      {totalNdas} NDAs · Snapshot
                    </div>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-x-4 gap-y-3 text-left">
                    <HighlightStat
                      label="Time saved vs. human‑only"
                      value={`${timeSavedPercent.toFixed(0)}%`}
                      helper="Blended review minutes per NDA"
                    />
                    <HighlightStat
                      label="Escalation rate"
                      value={`${escalationRate.toFixed(1)}%`}
                      helper="Issues requiring legal input"
                    />
                    <HighlightStat
                      label="Clear outcomes"
                      value={`${approvedRatio}/${totalNdas}`}
                      helper="Approved or approved with edits"
                    />
                    <HighlightStat
                      label="Risk mix"
                      value={`${aggregatedPilotMetrics?.risk?.highRiskCount ?? 0} high / ${aggregatedPilotMetrics?.risk?.mediumRiskCount ?? 0} medium`}
                      helper="Based on structured flags"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.aside>
      </div>
    </section>
  );
}

export default HeroExecutiveIntro;