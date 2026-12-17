import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Home } from './pages/Home';
import { ProjectPage } from './pages/ProjectPage';
import SiteFooter from '../../common/SiteFooter';
import { TraceNavbar } from '../../common/TraceNavbar';
import './index.css';

export function App() {
  return (
    <BrowserRouter>
      <div className="projects-app">
        <TraceNavbar activeKey="projects" />
        <div className="page-shell">

          <Routes>
            <Route path="/projects" element={<Home />} />
            <Route path="/projects/:slug" element={<ProjectPage />} />
            <Route path="*" element={<Navigate to="/projects" replace />} />
          </Routes>

          <SiteFooter />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
