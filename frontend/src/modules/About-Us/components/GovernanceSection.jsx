import React from 'react';
import { GOVERNANCE_GROUPS } from '../data/aboutData';
import { UNIVERSITY_REPRESENTATIVE_GROUPS } from '../data/universityRepresentatives';
import MemberGroup from './MemberGroup';

export default function GovernanceSection({ onSelectMember }) {
  return (
    <section id="governance" className="bg-trace-surface py-16 sm:py-24 border-t border-trace-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="mb-12">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-trace-royal mb-2">
            04 / LEADERSHIP &amp; PEOPLE
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-trace-ink tracking-tight">
            Our core team
          </h2>
        </div>

        <div className="space-y-11">
          {GOVERNANCE_GROUPS.map(({ id, title, members }) => (
            <MemberGroup key={id} title={title} members={members} onSelectMember={onSelectMember} />
          ))}
          <div id="university-representatives">
            <h3 className="text-base sm:text-lg font-bold text-trace-ink mb-5">
              University Innovation Representation
            </h3>
            <div className="space-y-8">
              {UNIVERSITY_REPRESENTATIVE_GROUPS.map(({ university, representatives }) => (
                <MemberGroup key={university} title={university} members={representatives} headingLevel={4} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

