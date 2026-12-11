import React, { useState } from 'react';
import { Rocket } from 'lucide-react';
import type { Organization } from '../types/organization';
import { OrganizationGrid } from '../components/OrganizationGrid';
import { STARTUP_INDUSTRIES } from '../data/startupIndustries';
import type { StartupIndustry } from '../data/startupIndustries';

const STARTUP_FILTERS = [{ id: 'all', label: 'All' }, ...STARTUP_INDUSTRIES] as const;

interface StartupsProps {
  organizations: Organization[];
  onCardClick: (org: Organization) => void;
  highlightedSlug?: string | null;
}

export const Startups: React.FC<StartupsProps> = ({
  organizations,
  onCardClick,
  highlightedSlug,
}) => {
  const [selectedIndustry, setSelectedIndustry] = useState<StartupIndustry | 'all'>('all');
  const showAll = selectedIndustry === 'all';
  const visibleCount = showAll ? organizations.length : 0;

  return (
    <section id="startups" className="scroll-mt-32 py-12 sm:py-16 bg-trace-surface border-b border-trace-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Description */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 pb-4 border-b border-trace-line">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-display font-bold uppercase tracking-wider community-sector-chip">
                Sector 02
              </span>
              <span className="text-xs font-semibold text-trace-muted uppercase tracking-wider">
                High-Growth Venture Engines
              </span>
            </div>
            <h2 className="font-heading font-semibold text-2xl sm:text-[28px] text-trace-ink">
              Startups
            </h2>
            <p className="text-sm text-trace-copy mt-1.5 max-w-2xl leading-relaxed">
              Discover innovative startups building new solutions and creating opportunities.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-display font-semibold community-sector-chip">
              <Rocket className="w-3.5 h-3.5" />
              <span aria-live="polite">{visibleCount} {visibleCount === 1 ? 'Organization' : 'Organizations'}</span>
            </span>
          </div>
        </div>

        <div
          role="group"
          aria-label="Filter startups by industry"
          className="mb-6 flex gap-2 overflow-x-auto p-1 sm:flex-wrap"
        >
          {STARTUP_FILTERS.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={selectedIndustry === id}
              aria-controls="startup-results"
              onClick={() => setSelectedIndustry(id)}
              className="min-h-9 shrink-0 whitespace-nowrap rounded-lg border border-trace-line bg-white px-3 py-1.5 text-xs text-trace-copy transition-colors hover:border-trace-iris hover:text-trace-iris-hover aria-pressed:border-trace-iris aria-pressed:bg-trace-iris aria-pressed:text-white aria-pressed:hover:text-white"
            >
              {label}
            </button>
          ))}
        </div>

        <div id="startup-results">
          {showAll && (
            <OrganizationGrid
              organizations={organizations}
              onCardClick={onCardClick}
              highlightedSlug={highlightedSlug}
            />
          )}
        </div>
      </div>
    </section>
  );
};

