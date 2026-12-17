import React from 'react';
import { TraceNavbar } from '../../../common/TraceNavbar';

export default function Navbar({
  activeTab,
  setActiveTab,
  currentUser,
  logout,
  openAdminModal,
  openMyRegistrationsModal,
}) {
  const isAdmin =
    ['admin', 'super_admin', 'branch_admin'].includes(currentUser?.role);

  const goToTab = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (event, key) => {
    if (key !== 'events' && key !== 'spaces') return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    goToTab(key === 'events' ? 'home' : 'venues-page');
  };

  const actions = [];

  if (currentUser) {
    if (isAdmin) {
      actions.push({ label: 'Admin', onClick: openAdminModal });
    } else {
      actions.push(
        { label: 'My Events', onClick: openMyRegistrationsModal },
        { label: 'Calendar', onClick: () => goToTab('calendar') },
      );
    }
    actions.push(
      { label: 'Profile', onClick: () => goToTab('profile') },
      { label: 'Log Out', onClick: logout },
    );
  }

  return (
    <TraceNavbar
      activeKey={activeTab === 'venues-page' ? 'spaces' : 'events'}
      fixed
      actions={actions}
      onNavigate={handleNavigate}
    />
  );
}
