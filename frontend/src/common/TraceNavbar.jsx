import React, { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CONTACT_HREF } from './navigation';
import traceLogo from '../../../TRACE_Complete_Branding/assets/logos/svg/trace-logo-gradient.svg';
import './TraceNavbar.css';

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
  actions = [],
  accountControls,
  onNavigate,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const actionsRef = useRef(null);

  const closeMenus = () => {
    setMenuOpen(false);
    actionsRef.current?.removeAttribute('open');
  };

  return (
    <header
      className={`trace-header${fixed ? ' trace-header-fixed' : ''}`}
      id="top"
    >
      <div className="nav nav-wrap">
        <a className="logo" href="/home">
          <img src={traceLogo} alt="TRACE Sri Lanka" />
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
            <li className="mobile-only-contact">
              <a href={CONTACT_HREF} className="nav-contact-btn" aria-current={activeKey === 'contact' ? 'page' : undefined} onClick={closeMenus}>
                Contact
              </a>
            </li>
          </ul>
        </nav>
        <a href={CONTACT_HREF} className="nav-contact-btn desktop-only-contact" aria-current={activeKey === 'contact' ? 'page' : undefined} onClick={closeMenus}>
          Contact
        </a>
        {accountControls}
      </div>
    </header>
  );
}
