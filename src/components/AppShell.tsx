import React, { ReactNode } from 'react';
import { Github, Linkedin, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import TopNavHeader from './TopNavHeader';
import { FOOTER_IMAGE_URL } from '@/data/mockData';

export interface AppShellProps {
  children?: ReactNode;
  className?: string;
}

export function AppShell({ children = null, className = '' }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#F3F4F6] text-[#111827] font-[Inter]">
      <TopNavHeader />
      <main
        className={cn(
          'px-4 sm:px-6 lg:px-8 pb-16 pt-6',
          'flex flex-col items-center',
          className
        )}
      >
        <div className="w-full max-w-3xl lg:max-w-4xl xl:max-w-5xl">
          <section className="pb-14 border-b border-[#E5E7EB]">{children}</section>
          <section className="pt-10 pb-6 border-b border-[#E5E7EB]">
            <FooterBoardLinks />
          </section>
        </div>
      </main>
    </div>
  );
}

interface FooterBoardLinksProps {
  className?: string;
}

export function FooterBoardLinks({ className = '' }: FooterBoardLinksProps) {
  return (
    <div
      className={cn(
        'grid gap-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)] items-start',
        className
      )}
    >
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.18em] text-[#6B7280]">
          Supporting context
        </p>
        <div className="flex flex-wrap items-center gap-3 text-sm text-[#111827]">
          <a
            href="#"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Full pilot workbook
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Methodology note
          </a>
          <span className="text-xs text-[#6B7280]">
            Draft – for internal board circulation only
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs text-[#6B7280]">
          <div className="flex items-center gap-1.5">
            <Github className="h-3.5 w-3.5" />
            <span>Implementation repo (read-only)</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Linkedin className="h-3.5 w-3.5" />
            <span>AI legal ops working group</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-end">
        <div className="relative w-full max-w-xs overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-[#FFFFFF]">
          <img
            src={FOOTER_IMAGE_URL ?? 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80'}
            alt="NDA pilot context"
            crossOrigin="anonymous"
            className="h-28 w-full object-cover"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-3 pb-2 pt-6">
            <p className="text-[10px] font-medium text-white">
              Exhibit 3 · Sample clause heatmap
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppShell;