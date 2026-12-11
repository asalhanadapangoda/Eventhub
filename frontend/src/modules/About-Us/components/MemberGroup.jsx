import React from 'react';
import { Linkedin } from 'lucide-react';
import { MemberAvatar } from './Visuals';

function MemberCard({ member, groupTitle, onSelectMember, nameHeading: NameHeading }) {
  const selectMember = () => onSelectMember({ ...member, groupTitle });
  const selectionProps = onSelectMember ? {
    onClick: selectMember,
    role: 'button',
    tabIndex: 0,
    onKeyDown: (event) => {
      if (event.target === event.currentTarget && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        selectMember();
      }
    },
  } : {};

  return (
    <div
      {...selectionProps}
      className={`group bg-white rounded-xl border border-trace-line shadow-sm p-4 text-center transition-all duration-200 hover:shadow-md hover:border-trace-iris-light hover:-translate-y-0.5 flex flex-col items-center justify-between${onSelectMember ? ' cursor-pointer' : ''}`}
    >
      <div className="w-full">
        <MemberAvatar
          name={member.name}
          image={member.image}
          initials={member.initials ?? member.name[0]}
        />
        <NameHeading className="text-[13px] font-bold text-trace-ink mb-1">{member.name}</NameHeading>
        {member.role && (
          <p className="text-[11px] text-trace-muted leading-relaxed max-w-[220px] mx-auto">
            {member.role}
          </p>
        )}
      </div>

      {(member.hasLinkedIn ?? Boolean(member.linkedinUrl)) && (
        <div className="mt-3">
          {member.linkedinUrl ? (
            <a
              href={member.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              aria-label={`${member.name} LinkedIn profile`}
              className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-trace-iris-tint text-trace-iris-hover hover:bg-trace-iris-hover hover:text-white transition-colors"
            >
              <Linkedin className="w-3 h-3" />
            </a>
          ) : (
            <span
              aria-label={`${member.name} LinkedIn profile`}
              className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-trace-iris-tint text-trace-iris-hover hover:bg-trace-iris-hover hover:text-white transition-colors"
            >
              <Linkedin className="w-3 h-3" />
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default function MemberGroup({ title, members, onSelectMember, headingLevel = 3 }) {
  const GroupHeading = `h${headingLevel}`;
  const headingStyle = headingLevel === 3
    ? 'text-base sm:text-lg text-trace-ink'
    : 'text-sm sm:text-base text-trace-iris-hover';

  return (
    <div>
      <GroupHeading className={`${headingStyle} font-bold mb-5`}>{title}</GroupHeading>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {members.map((member) => (
          <MemberCard
            key={member.name}
            member={member}
            groupTitle={title}
            onSelectMember={onSelectMember}
            nameHeading={`h${headingLevel + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
