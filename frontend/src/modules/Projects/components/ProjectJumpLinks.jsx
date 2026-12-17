import React from 'react';
import { ArrowDown } from 'lucide-react';
import { DynamicIcon } from './IconMap';
import './ProjectJumpLinks.css';

export function ProjectJumpLinks({ label, links }) {
  return (
    <nav className="project-jump-links" aria-label={label}>
      {links.map(({ id, title, summary, icon, accent }) => (
        <a href={`#${id}`} key={id}>
          <span className="project-jump-icon" data-accent={accent}>
            <DynamicIcon name={icon} size={24} />
          </span>
          <span>{title}<small>{summary}</small></span>
          <ArrowDown className="project-jump-arrow" size={19} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
