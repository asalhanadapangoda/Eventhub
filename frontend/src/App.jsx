import React, { Suspense, lazy, useEffect, useState } from 'react';

const EventsSpacesApp = lazy(() => import('./modules/event-and-space/EventsSpacesApp'));
const CommunityApp = lazy(() => import('./modules/Community/App.tsx'));
const AcademyApp = lazy(() => import('./modules/Innovation-Academy/App.jsx'));
const ProjectsApp = lazy(() => import('./modules/Projects/App.jsx'));
const AboutUsApp = lazy(() => import('./modules/About-Us/App.jsx'));
const BlogPageApp = lazy(() => import('./modules/Blog-Page/App.jsx'));
const HomeApp = lazy(() => import('./modules/Home/App.jsx'));

const getActiveModule = (pathname) => {
  const clean = (pathname || '/').toLowerCase();
  if (clean === '/' || clean === '/home' || clean.startsWith('/home/')) {
    return 'home';
  }
  if (clean === '/community' || clean.startsWith('/community/')) {
    return 'community';
  }
  if (clean === '/innovation-academy' || clean.startsWith('/innovation-academy/')) {
    return 'academy';
  }
  if (clean === '/projects' || clean.startsWith('/projects/')) {
    return 'projects';
  }
  if (clean === '/about' || clean.startsWith('/about/') || clean === '/about-us' || clean.startsWith('/about-us/')) {
    return 'about';
  }
  if (clean === '/blog' || clean.startsWith('/blog/')) {
    return 'blog';
  }
  return 'events-spaces';
};

const ModuleLoader = () => (
  <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--trace-royal)', fontFamily: 'var(--font-display)', fontWeight: 600 }}>
    Loading TRACE platform...
  </div>
);

export default function App() {
  const [activeModule, setActiveModule] = useState(() => getActiveModule(window.location.pathname));

  useEffect(() => {
    const syncModule = () => setActiveModule(getActiveModule(window.location.pathname));
    window.addEventListener('popstate', syncModule);
    return () => window.removeEventListener('popstate', syncModule);
  }, []);

  // Keep page title accurate per module and remove any stray '#' on /community
  useEffect(() => {
    if (activeModule === 'community') {
      document.title = 'TRACE Community – Ecosystem Directory Platform';
      if (window.location.hash) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    } else if (activeModule === 'academy') {
      document.title = 'TRACE Sri Lanka | Innovation Academy';
    } else if (activeModule === 'projects') {
      document.title = 'Our Projects | TRACE Sri Lanka';
    } else if (activeModule === 'about') {
      document.title = 'About Us | TRACE Sri Lanka';
    } else if (activeModule === 'blog') {
      document.title = 'Blog & Latest News | TRACE Sri Lanka';
    } else if (activeModule === 'home') {
      document.title = 'TRACE Sri Lanka — Sri Lanka’s Largest Innovation Ecosystem';
    } else {
      document.title = 'TRACE EventHub & Spaces Tracker - Discover Tech Events & Book Hub Facilities in Sri Lanka';
    }
  }, [activeModule]);

  if (activeModule === 'community') {
    return (
      <div className="tw-module community-app">
        <Suspense fallback={<ModuleLoader />}>
          <CommunityApp />
        </Suspense>
      </div>
    );
  }

  if (activeModule === 'academy') {
    return (
      <div className="tw-module academy-app">
        <Suspense fallback={<ModuleLoader />}>
          <AcademyApp />
        </Suspense>
      </div>
    );
  }

  if (activeModule === 'projects') {
    return (
      <Suspense fallback={<ModuleLoader />}>
        <ProjectsApp />
      </Suspense>
    );
  }

  if (activeModule === 'about') {
    return (
      <div className="tw-module about-us-app">
        <Suspense fallback={<ModuleLoader />}>
          <AboutUsApp />
        </Suspense>
      </div>
    );
  }

  if (activeModule === 'blog') {
    return (
      <div className="tw-module blog-page-app">
        <Suspense fallback={<ModuleLoader />}>
          <BlogPageApp />
        </Suspense>
      </div>
    );
  }

  if (activeModule === 'home') {
    return (
      <Suspense fallback={<ModuleLoader />}>
        <HomeApp />
      </Suspense>
    );
  }

  return (
    <Suspense fallback={<ModuleLoader />}>
      <EventsSpacesApp />
    </Suspense>
  );
}
