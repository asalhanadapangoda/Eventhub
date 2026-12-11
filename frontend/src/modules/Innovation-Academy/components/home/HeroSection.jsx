import React from 'react';
import { GraduationCap, Presentation } from 'lucide-react';
import HeroSectionTabs from '../../../../common/HeroSectionTabs';

const ACADEMY_SECTIONS = [
  { id: 'programs', label: 'Programs', icon: GraduationCap },
  { id: 'workshops', label: 'Workshops', icon: Presentation },
];

export default function HeroSection() {
  return (
    <section className="academy-hero" aria-labelledby="academy-hero-title">
      <img
        src="/innovation-academy/Untitled design (44).png"
        alt="TRACE Innovation Academy participants at workshops and certificate presentations"
        className="academy-hero__photo"
        fetchPriority="high"
        decoding="async"
      />
      <div className="trace-photo-shade" aria-hidden="true" />

      <div className="academy-hero__inner">
        <div className="academy-hero__copy">
          <p className="academy-hero__eyebrow">TRACE Innovation Academy</p>
          <h1 id="academy-hero-title">
            Inspiring innovation <span>across Sri Lanka</span>
          </h1>

          <p className="academy-hero__description">
            Empowering Creative Minds to Transform Innovative Ideas into Sustainable Business Models
            through hands-on prototyping, human-centered design, and high-growth incubation.
          </p>

          <HeroSectionTabs label="Academy sections" sections={ACADEMY_SECTIONS} />
        </div>
      </div>
    </section>
  );
}
