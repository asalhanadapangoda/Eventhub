import React, { useEffect, useMemo, useState } from 'react';
import { ProjectHeader } from '../components/ProjectHeader';
import { ProjectCard } from '../components/ProjectCard';
import { projects as staticProjects, mergeProjects } from '../data/projects';
import { cachedFetchJson } from '../../../common/apiCache';

export function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [projectsList, setProjectsList] = useState(staticProjects);

  useEffect(() => {
    document.title = 'Our Projects | TRACE Sri Lanka';
    cachedFetchJson('/api/settings/content/projects', { ttlMs: 120000 })
      .then((res) => {
        if (res?.success && Array.isArray(res.data) && res.data.length > 0) {
          setProjectsList(mergeProjects(res.data));
        }
      })
      .catch(() => {});
  }, []);

  const categories = useMemo(() => {
    const counts = new Map();
    projectsList.forEach((project) => {
      const cat = project.category?.trim();
      if (cat) {
        counts.set(cat, (counts.get(cat) || 0) + 1);
      }
    });
    return Array.from(counts.entries()).map(([name, count]) => ({ name, count }));
  }, [projectsList]);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return projectsList.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!normalizedQuery) return true;

      return (
        project.name.toLowerCase().includes(normalizedQuery) ||
        project.shortDescription.toLowerCase().includes(normalizedQuery) ||
        project.category.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [searchQuery, selectedCategory, projectsList]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All');
  };

  return (
    <>
      <ProjectHeader
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        totalCount={projectsList.length}
        filteredCount={filteredProjects.length}
      />

      <main className="projects-section">
        <div className="container">
          {filteredProjects.length > 0 ? (
            <div className="projects-grid">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>No matching projects found</h3>
              <p>Try adjusting your search keyword.</p>
              <button type="button" className="btn-primary" onClick={handleReset}>
                Show All Projects
              </button>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
