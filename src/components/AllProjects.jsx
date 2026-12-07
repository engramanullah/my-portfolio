import { useState } from 'react';
import { FiArrowRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { projectCategories, projects } from '../data/projects';
import ProjectVisual from './ProjectVisual';
import SectionHeader from './SectionHeader';

export default function AllProjects() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="all-projects" className="section-shell">
      <div className="container-grid">
        <SectionHeader
          index="01"
          label="Project Archive"
          title="All repositories & case studies"
          description="Filter across healthcare, workforce, logistics, e-commerce, real estate, Laravel, and dashboard systems. Click any card to view its full architecture notes."
        />

        {/* Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2 mb-8"
        >
          {projectCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`min-h-[40px] px-3.5 text-xs font-mono uppercase tracking-wider border transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                    : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Project Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
            <p className="text-base font-medium text-[var(--text)]">
              No projects match the &ldquo;{activeCategory}&rdquo; category.
            </p>
            <button
              type="button"
              onClick={() => setActiveCategory('All')}
              className="mt-4 min-h-[44px] px-5 inline-flex items-center border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-sm font-medium text-[var(--text)] cursor-pointer"
            >
              Show all projects
            </button>
          </div>
        ) : (
          <div
            key={activeCategory}
            className="animate-panel-in grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((project) => (
              <article
                key={project.id}
                className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] hover:-translate-y-[3px] flex flex-col justify-between transition-all duration-200"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 z-10 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />

                <div>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="block focus-visible:outline-none"
                    aria-label={`Open ${project.title} details`}
                  >
                    <ProjectVisual
                      image={project.image}
                      title={project.title}
                      category={project.category}
                      slug={project.slug}
                      compact
                    />
                  </Link>
                  <div className="p-5">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)]">
                      {project.category}
                    </p>
                    <h3 className="mt-1 text-base sm:text-lg font-semibold text-[var(--text)] tracking-tight">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="group-hover:text-[var(--accent-text)] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-muted)] leading-relaxed">
                      {project.summary}
                    </p>
                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] px-2 py-0.5 border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex flex-wrap gap-2 border-t border-[var(--border)]">
                  <Link
                    to={`/projects/${project.slug}`}
                    className="group/cs min-h-[40px] px-3.5 inline-flex items-center gap-1.5 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium transition-colors"
                  >
                    <span>Case Study</span>
                    <FiArrowRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover/cs:translate-x-0.5"
                    />
                  </Link>

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium transition-colors"
                    >
                      <span>Live</span>
                      <FiExternalLink size={13} aria-hidden="true" />
                    </a>
                  ) : null}

                  {project.repos?.map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium transition-colors"
                    >
                      <FiGithub size={13} aria-hidden="true" />
                      <span>{repo.label}</span>
                    </a>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
