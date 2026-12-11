import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { FOOTER_CONTACT, PILLARS_DATA } from '../About-Us/data/aboutData';
import TraceFooter from '../../common/TraceFooter';
import { HOME_CONTACT_HREF } from '../../common/navigation';
import traceLogo from '../../../../TRACE_Complete_Branding/assets/logos/svg/trace-logo-gradient.svg';
import traceLogoWhite from '../../../../TRACE_Complete_Branding/assets/logos/svg/trace-logo-white.svg';
import './index.css';

const NAV_LINKS = [
  { key: 'home', label: 'Home', href: '/home' },
  { key: 'about', label: 'About', href: '/about' },
  { key: 'projects', label: 'Projects', href: '/projects' },
  { key: 'academy', label: 'Innovation Academy', href: '/innovation-academy' },
  { key: 'events', label: 'Events', href: '/events' },
  { key: 'spaces', label: 'Spaces', href: '/spaces' },
  { key: 'community', label: 'Community', href: '/community' },
  { key: 'blog', label: 'Blog', href: '/blog' },
];

export function TraceNavbar({
  activeKey = 'home',
  fixed = false,
  overlayHero = false,
  showContact = true,
  actions = [],
  headerActions = [],
  onNavigate,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const actionsRef = useRef(null);

  useEffect(() => {
    if (!overlayHero) return;

    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [overlayHero]);

  const overHero = overlayHero && !scrolled && !menuOpen;

  const closeMenus = () => {
    setMenuOpen(false);
    actionsRef.current?.removeAttribute('open');
  };

  return (
    <header
      className={`trace-header${fixed ? ' trace-header-fixed' : ''}`}
      data-over-hero={overHero ? '' : undefined}
      data-header-actions={headerActions.length > 0 ? '' : undefined}
      id="top"
    >
      <div className="nav nav-wrap">
        <a className="logo" href="/home">
          <img src={overHero ? traceLogoWhite : traceLogo} alt="TRACE Sri Lanka" />
        </a>
        <button
          type="button"
          className="burger"
          aria-label="Menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav aria-label="Main navigation" className={menuOpen ? 'open' : ''}>
          <ul>
            {NAV_LINKS.map((link) => {
              const isCurrent = link.key === activeKey;
              const hasActions = isCurrent && actions.length > 0;
              return (
                <li key={link.key} className={hasActions ? 'trace-nav-with-actions' : undefined}>
                  <a
                    href={link.href}
                    className={isCurrent ? 'active' : undefined}
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={(event) => {
                      closeMenus();
                      onNavigate?.(event, link.key);
                    }}
                  >
                    {link.label}
                  </a>
                  {hasActions && (
                    <details
                      className="trace-nav-actions"
                      ref={actionsRef}
                      onBlur={(event) => {
                        if (!event.currentTarget.contains(event.relatedTarget)) {
                          event.currentTarget.removeAttribute('open');
                        }
                      }}
                      onKeyDown={(event) => {
                        if (event.key === 'Escape') {
                          event.currentTarget.removeAttribute('open');
                          event.currentTarget.querySelector('summary')?.focus();
                        }
                      }}
                    >
                      <summary aria-label={`${link.label} options`}>
                        <ChevronDown size={14} aria-hidden="true" />
                      </summary>
                      <div className="trace-nav-actions-panel">
                        {actions.map(({ label, onClick }) => (
                          <button
                            key={label}
                            type="button"
                            onClick={() => {
                              closeMenus();
                              onClick();
                            }}
                          >
                            {label}
                          </button>
                        ))}
                      </div>
                    </details>
                  )}
                </li>
              );
            })}
            {showContact && (
              <li className="mobile-only-contact">
                <a href={HOME_CONTACT_HREF} className="nav-contact-btn" onClick={closeMenus}>
                  Contact
                </a>
              </li>
            )}
          </ul>
        </nav>
        {showContact && (
          <a href={HOME_CONTACT_HREF} className="nav-contact-btn desktop-only-contact" onClick={closeMenus}>
            Contact
          </a>
        )}
        {headerActions.length > 0 && (
          <div className="trace-nav-header-actions" role="group" aria-label="Account">
            {headerActions.map(({ label, onClick, primary }) => (
              <button
                key={label}
                type="button"
                className={primary ? 'trace-nav-primary-action' : undefined}
                onClick={() => {
                  closeMenus();
                  onClick();
                }}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

const STATS = [
  {
    n: 100,
    suffix: '+',
    label: 'Innovation Ecosystem',
    featured: true,
    icon: 'M12 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 21a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM12 7v5m0 0-7 5m7-5 7 5',
  },
  {
    prefix: '$',
    n: 120,
    suffix: 'M',
    label: 'Ecosystem Annual Revenue',
    featured: true,
    icon: 'M3 16h4v5H3zM10 12h4v9h-4zM17 9h4v12h-4zM3 12l6-6 4 3 7-6M16 3h4v4',
  },
  {
    n: 300,
    suffix: '+',
    label: 'Startups',
    icon: 'M12 3c3 2 5 5 5 9l-2 3H9l-2-3c0-4 2-7 5-9zM9 18l-2 3M15 18l2 3M12 9v.01',
  },
  {
    n: 500,
    suffix: '+',
    label: 'Researchers',
    icon: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3M8 15h8',
  },
  {
    n: 50,
    suffix: '+',
    label: 'Corporates',
    icon: 'M4 21V7l8-4 8 4v14M9 21v-5h6v5M9 10h.01M15 10h.01M9 13h.01M15 13h.01',
  },
  {
    n: 60,
    suffix: '+',
    label: 'National & International Partnerships',
    icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  },
  {
    n: 16,
    suffix: '',
    label: 'Locations',
    icon: 'M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11zM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  },
  {
    n: 28,
    suffix: '',
    label: 'Connected Universities',
    icon: 'M22 10l-10-5-10 5 10 5 10-5zM6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5',
  },
  {
    n: 40,
    suffix: '+',
    label: 'Investors',
    icon: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6',
  },
  {
    n: 50,
    suffix: '+',
    label: 'Annual Events',
    icon: 'M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  },
  {
    prefix: 'LKR ',
    n: 150,
    suffix: 'M+',
    label: 'Direct Revenue to Government',
    icon: 'M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M3 11l9-6 9 6',
  },
  {
    prefix: 'LKR ',
    n: 3,
    suffix: ' Billion+',
    label: 'Indirect Income to Government',
    icon: 'M12 2a10 10 0 1 0 10 10H12V2zM20.5 7A10 10 0 0 0 15 2.5V8h5.5z',
  },
];

const FOOTER_EXPLORE = [
  { label: 'About Us', href: '/about' },
  { label: 'Projects', href: '/projects' },
  { label: 'Innovation Academy', href: '/innovation-academy' },
  { label: 'Events & Spaces', href: '/events' },
  { label: 'Community', href: '/community' },
  { label: 'Blog & News', href: '/blog' },
];

export default function App() {
  const [counts, setCounts] = useState(() => STATS.map(() => 0));
  const rootRef = useRef(null);
  const animatedRefs = useRef(new Set());

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.location.hash === '#contact') {
      root.querySelector('#contact')?.scrollIntoView({ behavior: 'instant' });
    }

    const animateStat = (idx, target) => {
      if (animatedRefs.current.has(idx)) return;
      animatedRefs.current.add(idx);
      const t0 = performance.now();
      const duration = 1600;
      const step = (now) => {
        const p = Math.min((now - t0) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 4);
        const val = Math.round(target * eased);
        setCounts((prev) => {
          if (prev[idx] === val) return prev;
          const next = [...prev];
          next[idx] = val;
          return next;
        });
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const revealEls = Array.from(root.querySelectorAll('.rv'));
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = `${(i % 5) * 70}ms`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in');
          const statIndex = entry.target.getAttribute('data-stat-idx');
          if (statIndex !== null) {
            const idx = Number(statIndex);
            if (!Number.isNaN(idx) && STATS[idx]) {
              animateStat(idx, STATS[idx].n);
            }
          }
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.05 }
    );

    revealEls.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="home-page" ref={rootRef}>
      <TraceNavbar activeKey="home" fixed overlayHero />

      <main id="home">
        <section className="hero">
          <div className="wrap">
            <div className="hero-content">
              <h1 className="rv">
                Sri Lanka’s Largest <em>Innovation</em> Ecosystem
              </h1>
              <p className="lead rv">
                Establishing Sri Lanka as a leading hub for technology and innovation in the region
              </p>
              <div className="cta rv">
                <a className="btn p" href="#impact">
                  Explore Our Ecosystem
                </a>
                <a className="btn s" href="/about">
                  About TRACE
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="stats" id="impact">
          <div className="wrap">
            <div className="head rv">
              <h2>TRACE Ecosystem in Numbers</h2>
              <div className="head-bar" aria-hidden="true" />
              <p>
                Building connections, empowering innovators and strengthening Sri Lanka’s technology
                ecosystem.
              </p>
            </div>
            <div className="stats-grid">
              {STATS.map((stat, idx) => (
                <div
                  className={`stat-card rv${stat.featured ? ' stat-card-featured' : ''}`}
                  key={stat.label}
                  data-stat-idx={idx}
                >
                  {stat.featured && (
                    <svg className="stat-wave" viewBox="0 0 200 64" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M0 64C78 64 110 7 200 0V64Z" />
                      <path d="M42 64C118 64 141 34 200 22V64Z" />
                    </svg>
                  )}
                  <div className="stat-icon-box" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d={stat.icon} />
                    </svg>
                  </div>
                  <div className="stat-body">
                    <div className="stat-value">
                      {stat.prefix && <span className="stat-prefix">{stat.prefix}</span>}
                      <span>{counts[idx].toLocaleString('en-US')}</span>
                      {stat.suffix && <sup>{stat.suffix}</sup>}
                    </div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="pillars" id="pillars">
          <div className="wrap">
            <div className="pillars-head rv">
              <h2>{PILLARS_DATA.title}</h2>
              <p>{PILLARS_DATA.subtitle}</p>
            </div>
            <div className="pillars-grid">
              {PILLARS_DATA.items.map((pillar) => (
                  <article key={pillar.id} className="pillar-card trace-pillar-card rv" data-trace-pillar={pillar.visualType}>
                    <div>
                      <div className="pillar-img-wrap">
                        <img src={pillar.image} alt={pillar.title} loading="lazy" />
                      </div>
                      <div className="trace-pillar-badge">
                        <img src={pillar.icon} alt="" loading="lazy" />
                      </div>
                      <h3>{pillar.title}</h3>
                      <p>{pillar.description}</p>
                    </div>
                    <div className="pillar-footer">
                      <a href="/about#pillars" className="pillar-learn-more" aria-label={`Learn more about ${pillar.title}`}>
                        <span>Learn More</span>
                        <ArrowRight size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
              ))}
            </div>
          </div>
        </section>
        <section className="home-contact" id="contact" aria-labelledby="home-contact-title" tabIndex={-1}>
          <div className="wrap">
            <div className="head">
              <h2 id="home-contact-title">Contact Us</h2>
            </div>
            <address className="home-contact-details">
              <div className="home-contact-card">
                <Mail size={22} aria-hidden="true" />
                <strong>Email</strong>
                <a href={`mailto:${FOOTER_CONTACT.email}`}>{FOOTER_CONTACT.email}</a>
              </div>
              <div className="home-contact-card">
                <Phone size={22} aria-hidden="true" />
                <strong>Phone</strong>
                <a href={`tel:${FOOTER_CONTACT.phone.replace(/\s/g, '')}`}>{FOOTER_CONTACT.phone}</a>
              </div>
              <div className="home-contact-card">
                <MapPin size={22} aria-hidden="true" />
                <strong>Address</strong>
                <span>{FOOTER_CONTACT.organization}, {FOOTER_CONTACT.addressLine1} {FOOTER_CONTACT.addressLine2}</span>
              </div>
            </address>
          </div>
        </section>
      </main>

      <TraceFooter
        id="home-footer"
        description="TRACE Sri Lanka is the country’s largest innovation ecosystem, connecting entrepreneurs, startups, corporates and partners from TRACE Expert City."
        linkTitle="Explore"
        bottomLinks={<><a href="/about">About Us</a><a href="/projects">Projects</a></>}
      >
        {FOOTER_EXPLORE.map(({ label, href }) => <li key={label}><a href={href}>{label}</a></li>)}
      </TraceFooter>
    </div>
  );
}

