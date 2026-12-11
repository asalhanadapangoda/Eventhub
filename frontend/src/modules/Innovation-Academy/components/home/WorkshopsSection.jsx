import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Video, MapPin, Clock, User } from 'lucide-react';
import { formatImageUrl, handleImageError } from '../../utils/imageUrl';
import { getWorkshopFacilitators } from '../../services/api';

export default function WorkshopsSection({ workshops, loading = false }) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const workshopList = Array.isArray(workshops) ? workshops : [];

  // Dynamically extract program filter tabs from the database workshops
  const programTabs = [];
  const seenSlugs = new Set();

  workshopList.forEach((w) => {
    const slug =
      w.programSlug ||
      w.programId?.slug ||
      (w.programTitle
        ? w.programTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')
        : null);
    const title =
      w.programTitle ||
      w.programId?.title ||
      w.programId?.badge ||
      'Program Track';

    if (slug && !seenSlugs.has(slug)) {
      seenSlugs.add(slug);
      programTabs.push({ slug, title });
    }
  });

  const filteredWorkshops = workshopList.filter((w) => {
    if (selectedFilter === 'all') return true;
    const pSlug = w.programSlug || w.programId?.slug;
    return pSlug === selectedFilter;
  });

  return (
    <section id="workshops" className="academy-workshops trace-hero-section-target" aria-labelledby="academy-workshops-title" tabIndex={-1}>
      <div className="academy-section-inner">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <h2 id="academy-workshops-title" className="academy-section-title">
              Upcoming Innovation Workshops
            </h2>
          </div>

          <div className="flex items-center">
            <Link
              to="/workshops"
              className="academy-button academy-button--solid"
            >
              <span>Explore all workshops</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        {/* Filter Tabs - Swipeable on mobile */}
        {workshopList.length > 0 && (
          <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-none sm:flex-wrap">
            <button
              type="button"
              aria-pressed={selectedFilter === 'all'}
              onClick={() => setSelectedFilter('all')}
              className="academy-workshop-filter px-4 py-2 rounded-xl text-xs font-semibold transition-colors shrink-0"
            >
              All Workshops ({workshopList.length})
            </button>

            {programTabs.map((tab) => {
              const count = workshopList.filter((w) => {
                const pSlug = w.programSlug || w.programId?.slug;
                return pSlug === tab.slug;
              }).length;

              return (
                <button
                  key={tab.slug}
                  type="button"
                  aria-pressed={selectedFilter === tab.slug}
                  onClick={() => setSelectedFilter(tab.slug)}
                  className="academy-workshop-filter px-4 py-2 rounded-xl text-xs font-semibold transition-colors shrink-0"
                >
                  {tab.title} ({count})
                </button>
              );
            })}
          </div>
        )}

        {filteredWorkshops.length === 0 && (
          <p className="academy-section-description" role="status">
            {loading ? 'Loading workshops…' : 'No workshops to show.'}
          </p>
        )}

        {/* Workshop Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWorkshops.map((w, idx) => {
            const pSlug = w.programSlug || w.programId?.slug || 'program-01';
            const pTitle =
              w.programTitle ||
              w.programId?.badge ||
              w.programId?.title ||
              'PROGRAM SESSION';

            return (
              <div
                key={w._id || idx}
                className="academy-workshop-card rounded-2xl border p-5 sm:p-6 flex flex-col justify-between hover:shadow-lg transition-shadow duration-200 group overflow-hidden"
              >
                <div>
                  {/* Cover Image if uploaded - Flush edge-to-edge complete flyer */}
                  {w.coverImage && (
                    <Link
                      to={`/programs/${pSlug}/workshops/${w.slug || w._id}`}
                      className="block -mt-5 -mx-5 sm:-mt-6 sm:-mx-6 mb-4 overflow-hidden rounded-t-2xl border-b border-trace-line bg-white"
                    >
                      <img
                        src={formatImageUrl(w.coverImage)}
                        alt={w.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-auto block object-contain group-hover:scale-[1.01] transition-transform duration-300"
                        onError={handleImageError}
                      />
                    </Link>
                  )}

                  {/* Header: Parent Program Badge & Status */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span
                      className="inline-flex items-center px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-wider bg-trace-iris-light/70 text-trace-royal-dark border border-trace-iris-light/60 max-w-[190px] truncate"
                      title={pTitle}
                    >
                      {pTitle}
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {w.isOnline ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-purple-50 text-purple-700 border border-purple-200/70 whitespace-nowrap">
                          <Video className="w-3 h-3" />
                          Online
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200/70 whitespace-nowrap">
                          <MapPin className="w-3 h-3 text-emerald-600 shrink-0" />
                          {w.venue ? w.venue.split(',')[0].trim() : 'Bay 05'}
                        </span>
                      )}
                      <span className="inline-flex items-center px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-white border border-trace-line text-trace-copy whitespace-nowrap">
                        {w.badgeExtra || w.status || 'Upcoming'}
                      </span>
                    </div>
                  </div>

                  {/* Workshop Title */}
                  <Link
                    to={`/programs/${pSlug}/workshops/${w.slug || w._id}`}
                    className="block group-hover:text-trace-royal transition-colors"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-trace-ink leading-snug line-clamp-2 mt-1">
                      {w.title}
                    </h3>
                  </Link>

                  {/* Description */}
                  {w.description && (
                    <p className="text-xs text-trace-muted leading-relaxed mt-2 line-clamp-2 whitespace-pre-line">
                      {w.description}
                    </p>
                  )}

                  {/* Structured Details: Date, Time, Venue, Facilitator */}
                  <div className="mt-4 pt-3.5 border-t border-trace-line/80 space-y-2 text-xs">
                    {/* Date & Time Row */}
                    <div className="flex items-center gap-2.5 text-trace-copy">
                      <div className="w-6 h-6 rounded-md bg-trace-iris-tint text-trace-royal flex items-center justify-center shrink-0">
                        <Calendar className="w-3.5 h-3.5" />
                      </div>
                      <div className="min-w-0 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                        <span className="font-bold text-trace-ink">{w.date || 'Date TBA'}</span>
                        {(w.startTime || w.endTime) && (
                          <span className="text-trace-muted text-[11px] font-medium flex items-center gap-1">
                            <Clock className="w-3 h-3 text-trace-royal shrink-0" />
                            <span>{[w.startTime, w.endTime].filter(Boolean).join(' – ')}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Venue / Location Row */}
                    <div className="flex items-center gap-2.5 text-trace-copy">
                      <div className="w-6 h-6 rounded-md bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
                        <MapPin className="w-3.5 h-3.5" />
                      </div>
                      <span className="truncate font-medium text-trace-copy">
                        {w.venue || 'TRACE Expert City, Bay 05, Maradana'}
                      </span>
                    </div>

                    {/* Facilitator / Speaker Row */}
                    {(() => {
                      const facilitators = getWorkshopFacilitators(w);
                      if (facilitators.length === 0) return null;
                      return (
                        <div className="flex items-start gap-2.5 text-trace-copy">
                          <div className="w-6 h-6 rounded-md bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 mt-0.5">
                            <User className="w-3.5 h-3.5" />
                          </div>
                          <div className="min-w-0 leading-snug">
                            {facilitators.length === 1 ? (
                              <>
                                <span className="text-slate-400 text-[11px] mr-1">Facilitator:</span>
                                <span className="font-semibold text-trace-copy">{facilitators[0].name}</span>
                                {facilitators[0].designation && (
                                  <span className="text-slate-400 text-[11px] ml-1">
                                    ({facilitators[0].designation})
                                  </span>
                                )}
                              </>
                            ) : (
                              <>
                                <span className="text-slate-400 text-[11px] block mb-0.5">Facilitators:</span>
                                <div className="space-y-0.5">
                                  {facilitators.map((fac, fIdx) => (
                                    <div key={fIdx} className="font-semibold text-trace-copy text-xs">
                                      {fac.name}
                                    </div>
                                  ))}
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                </div>

                {/* Bottom Footer: Capacity Badge & Details Button */}
                <div className="mt-4 pt-3.5 border-t border-trace-line/80 flex items-center justify-between gap-3">
                  <div>
                    {w.capacity ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200/70">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse"></span>
                        Only {w.capacity} Seats Available
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-slate-400">
                        Limited Seats
                      </span>
                    )}
                  </div>

                  <Link
                    to={`/programs/${pSlug}/workshops/${w.slug || w._id}`}
                    className="academy-button academy-button--solid shrink-0"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
