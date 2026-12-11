import React from 'react';
import { ArrowDown } from 'lucide-react';

function scrollToSection(id) {
  const section = document.getElementById(id);
  if (!section) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
}

export default function HeroSectionTabs({ label, sections }) {
  return (
    <div className="trace-hero-section-tabs" role="group" aria-label={label}>
      {sections.map(({ id, label: sectionLabel, icon: Icon }) => (
        <button
          key={id}
          type="button"
          className="trace-hero-section-tab"
          aria-controls={id}
          onClick={() => scrollToSection(id)}
        >
          <span className="trace-hero-section-tab-icon" aria-hidden="true"><Icon size={18} /></span>
          <span>{sectionLabel}</span>
          <ArrowDown className="trace-hero-section-tab-arrow" size={16} aria-hidden="true" />
        </button>
      ))}
    </div>
  );
}
