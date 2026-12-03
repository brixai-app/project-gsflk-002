import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Info, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface TopNavHeaderProps {
  className?: string;
}

export function TopNavHeader({ className = '' }: TopNavHeaderProps) {
  const handleSkipToContent = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event?.preventDefault();
    const mainEl = document?.getElementById('main-content');
    if (mainEl) {
      mainEl?.focus();
      mainEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAnchorClick = (event: React.MouseEvent<HTMLButtonElement>, id: string) => {
    event?.preventDefault();
    const el = document?.getElementById(id);
    if (el) {
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={cn(
        'relative z-20 border-b border-[#E5E7EB] bg-[#F3F4F6]/80 backdrop-blur-sm',
        className,
      )}
    >
      <a
        href="#main-content"
        onClick={handleSkipToContent}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-[#111827] focus:shadow"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E3A8A] text-white">
            <Shield className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-baseline gap-2">
              <Link
                to="/"
                className="font-['Playfair_Display'] text-lg font-semibold tracking-tight text-[#111827]"
              >
                NDA Pilot Executive Dashboard
              </Link>
              <span className="inline-flex items-center rounded-full border border-[#E5E7EB] bg-white px-2.5 py-0.5 text-xs font-medium text-[#6B7280]">
                <Info className="mr-1 h-3 w-3" aria-hidden="true" />
                Preview only
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#6B7280]">
              10‑NDA AI‑assisted review pilot · Board‑ready summary
            </p>
          </div>
        </div>
        <nav aria-label="Section navigation" className="hidden items-center gap-2 md:flex">
          {[
            { id: 'results-section', label: 'Results' },
            { id: 'projection-section', label: 'Projection' },
            { id: 'notes-section', label: 'Notes' },
            { id: 'approval-section', label: 'Approval' },
          ]?.map((item) => (
            <button
              key={item?.id ?? ''}
              type="button"
              onClick={(event) => handleAnchorClick(event, item?.id ?? '')}
              className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-[#374151] transition-colors hover:bg-white hover:text-[#111827]"
            >
              <span>{item?.label ?? ''}</span>
            </button>
          ))}
          <span className="ml-1 inline-flex items-center rounded-full bg-[#1E3A8A] px-3 py-1 text-xs font-semibold text-white shadow-sm">
            Board pack
            <ArrowRight className="ml-1 h-3 w-3" aria-hidden="true" />
          </span>
        </nav>
      </div>
    </header>
  );
}

export default TopNavHeader;