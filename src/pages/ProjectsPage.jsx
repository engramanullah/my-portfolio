import {
  FiArrowRight,
  FiExternalLink,
  FiGithub,
  FiGrid,
  FiList,
  FiSearch,
  FiX,
} from 'react-icons/fi';
import { Link, useSearchParams } from 'react-router-dom';
import GitHubReposSection from '../components/GitHubReposSection';
import ProjectVisual from '../components/ProjectVisual';
import CtaBand from '../components/ui/CtaBand';
import { PageMotion } from '../components/ui/MotionWrapper';
import PageHeader from '../components/ui/PageHeader';
import RelatedLinks from '../components/ui/RelatedLinks';
import Section from '../components/ui/Section';
import StickySectionNav from '../components/ui/StickySectionNav';
import Tag from '../components/ui/Tag';
import { projectCategories, projects } from '../data/projects';
import { usePageMeta } from '../utils/seo';

const sectionNavItems = [
  { id: 'featured', label: 'Featured Case Study' },
  { id: 'archive', label: 'Project Archive' },
  { id: 'repositories', label: 'Repositories' },
  { id: 'tech-summary', label: 'Tech Usage' },
];

const techUsage = (() => {
  const map = new Map();
  projects.forEach((project) => {
    project.stack.forEach((tech) => {
      if (!map.has(tech)) {
        map.set(tech, { name: tech, count: 0, projects: [] });
      }
      const entry = map.get(tech);
      entry.count += 1;
      entry.projects.push({ title: project.title, slug: project.slug });
    });
  });
  return Array.from(map.values()).sort(
    (a, b) => b.count - a.count || a.name.localeCompare(b.name)
  );
})();

function filterAndSortProjects({ activeCategory, searchQuery, selectedTechs, sortMode }) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matched = projects.filter((project) => {
    if (activeCategory !== 'All' && project.category !== activeCategory) {
      return false;
    }
    if (
      selectedTechs.length > 0 &&
      !selectedTechs.every((tech) => project.stack.includes(tech))
    ) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = [
        project.title,
        project.category,
        project.summary,
        project.outcomeLine,
        ...project.stack,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  return [...matched].sort((a, b) => {
    if (sortMode === 'newest') {
      return b.order - a.order;
    }
    return (a.featuredRank || a.order) - (b.featuredRank || b.order);
  });
}

export default function ProjectsPage() {
  usePageMeta({
    title: 'Projects',
    description:
      'Browse 12 full-stack and frontend projects by Aman Ullah across healthcare, workforce, logistics, e-commerce, real estate, Laravel, and dashboards.',
    path: '/projects',
  });

  const [searchParams, setSearchParams] = useSearchParams();

  const categoryParam = searchParams.get('category') || 'All';
  const activeCategory = projectCategories.includes(categoryParam)
    ? categoryParam
    : 'All';
  const searchQuery = searchParams.get('q') || '';
  const selectedTechParam = searchParams.get('tech') || '';
  const selectedTechs = selectedTechParam
    ? selectedTechParam.split(',').filter(Boolean)
    : [];
  const sortMode = searchParams.get('sort') === 'newest' ? 'newest' : 'featured';
  const viewMode = searchParams.get('view') === 'list' ? 'list' : 'grid';

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (
        value === undefined ||
        value === null ||
        value === '' ||
        (key === 'category' && value === 'All') ||
        (key === 'sort' && value === 'featured') ||
        (key === 'view' && value === 'grid')
      ) {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    setSearchParams(next, { replace: true });
  };

  const toggleTechFilter = (tech) => {
    const exists = selectedTechs.includes(tech);
    const updated = exists
      ? selectedTechs.filter((t) => t !== tech)
      : [...selectedTechs, tech];
    updateParams({ tech: updated.join(',') });
  };

  const clearAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const primaryProject =
    projects.find((p) => p.primaryFeatured) || projects[0];

  const filteredProjects = filterAndSortProjects({
    activeCategory,
    searchQuery,
    selectedTechs,
    sortMode,
  });

  const hasActiveFilters =
    activeCategory !== 'All' ||
    searchQuery.trim() !== '' ||
    selectedTechs.length > 0;

  return (
    <PageMotion>
      <PageHeader
        index="03"
        label="Projects"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects' },
        ]}
        title="Full-stack systems, storefronts, & admin applications"
        description="Filter across listed projects, inspect architecture case studies, or browse live repository metadata."
        facts={[
          { label: 'Listed Projects', value: String(projects.length) },
          { label: 'Categories', value: String(projectCategories.length - 1) },
          { label: 'Technologies', value: String(techUsage.length) },
        ]}
      />

      <StickySectionNav items={sectionNavItems} />

      {/* 1. Primary Featured Case Study */}
      {primaryProject ? (
        <Section
          id="featured"
          variant="bg"
          index="01"
          label="Featured Case Study"
          title={primaryProject.title}
          description={primaryProject.summary}
        >
          <article className="border border-[var(--border)] bg-[var(--surface)] grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[var(--bg)] flex flex-col justify-between">
              <Link
                to={`/projects/${primaryProject.slug}`}
                className="block"
                aria-label={`Read ${primaryProject.title} case study`}
              >
                <ProjectVisual
                  image={primaryProject.image}
                  title={primaryProject.title}
                  category={primaryProject.category}
                  slug={primaryProject.slug}
                  priority
                />
              </Link>

              <div className="p-5 sm:p-6 space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2">
                    Tech Stack ({primaryProject.stack.length})
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {primaryProject.stack.map((tech) => (
                      <Tag key={tech} tone="surface">
                        {tech}
                      </Tag>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  <Link
                    to={`/projects/${primaryProject.slug}`}
                    className="group min-h-[42px] px-4 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium uppercase tracking-wider transition-colors"
                  >
                    <span>Read case study</span>
                    <FiArrowRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </Link>

                  {primaryProject.liveUrl ? (
                    <a
                      href={primaryProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] px-4 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text)] transition-colors"
                    >
                      <span>Live Demo</span>
                      <FiExternalLink size={13} aria-hidden="true" />
                    </a>
                  ) : null}

                  {primaryProject.repos?.map((repo) =>
                    repo.url ? (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text)] transition-colors"
                      >
                        <FiGithub size={13} aria-hidden="true" />
                        <span>{repo.label}</span>
                      </a>
                    ) : (
                      <span
                        key={repo.repoPath}
                        className="min-h-[42px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        <FiGithub size={13} aria-hidden="true" />
                        <span>{repo.label}</span>
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 space-y-4 text-sm leading-relaxed">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-1">
                  Problem
                </h3>
                <p className="text-[var(--text)]">{primaryProject.caseStudy.problem}</p>
              </div>
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-1">
                  Solution
                </h3>
                <p className="text-[var(--text)]">{primaryProject.caseStudy.solution}</p>
              </div>
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-1">
                  Architecture Summary
                </h3>
                <p className="text-[var(--text-muted)]">{primaryProject.caseStudy.architecture}</p>
              </div>
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-1.5">
                  Key Features
                </h3>
                <ul className="space-y-1 text-[var(--text-muted)]">
                  {primaryProject.caseStudy.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span className="font-mono text-[var(--accent-text)] mt-0.5">-</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-3 border-t border-[var(--border)]">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-1">
                  My Role
                </h3>
                <p className="text-[var(--text)]">{primaryProject.caseStudy.role}</p>
              </div>
            </div>
          </article>
        </Section>
      ) : null}

      {/* 2. Searchable, Filterable Project Archive */}
      <Section
        id="archive"
        variant="surface"
        index="02"
        label="Project Archive"
        title="Filter projects by domain, technology, or keyword"
        description="Filter state is synced to the URL query string so any filtered view can be shared directly."
      >
        <div id="all-projects" className="space-y-6">
          {/* Toolbar */}
          <div className="border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5 space-y-5">
            {/* Row 1: Category tabs */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {projectCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => updateParams({ category })}
                    className={`min-h-[40px] px-3.5 font-mono text-xs uppercase tracking-wider border transition-colors cursor-pointer ${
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

            {/* Row 2: Search input + Sort + Grid/List Toggle */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <div className="md:col-span-6 relative">
                <label htmlFor="project-search" className="sr-only">
                  Search projects
                </label>
                <FiSearch
                  size={15}
                  aria-hidden="true"
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
                />
                <input
                  id="project-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => updateParams({ q: e.target.value })}
                  placeholder="Search title, stack, or domain..."
                  className="w-full min-h-[42px] pl-10 pr-3.5 border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div className="md:col-span-3 flex items-center gap-2">
                <label
                  htmlFor="project-sort"
                  className="font-mono text-[11px] uppercase text-[var(--text-muted)] shrink-0"
                >
                  Sort
                </label>
                <select
                  id="project-sort"
                  value={sortMode}
                  onChange={(e) => updateParams({ sort: e.target.value })}
                  className="w-full min-h-[42px] px-3 border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
                >
                  <option value="featured">Featured order</option>
                  <option value="newest">Newest order</option>
                </select>
              </div>

              <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-2">
                <div
                  role="group"
                  aria-label="Toggle layout view"
                  className="inline-flex border border-[var(--border)] bg-[var(--surface)]"
                >
                  <button
                    type="button"
                    aria-pressed={viewMode === 'grid'}
                    aria-label="Grid view"
                    onClick={() => updateParams({ view: 'grid' })}
                    className={`min-h-[42px] px-3 inline-flex items-center gap-1.5 font-mono text-xs cursor-pointer transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    <FiGrid size={14} aria-hidden="true" />
                    <span>Grid</span>
                  </button>
                  <button
                    type="button"
                    aria-pressed={viewMode === 'list'}
                    aria-label="List view"
                    onClick={() => updateParams({ view: 'list' })}
                    className={`min-h-[42px] px-3 inline-flex items-center gap-1.5 font-mono text-xs cursor-pointer transition-colors border-l border-[var(--border)] ${
                      viewMode === 'list'
                        ? 'bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                    }`}
                  >
                    <FiList size={14} aria-hidden="true" />
                    <span>List</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Row 3: Multi-select technology filter tags */}
            <div className="space-y-2 pt-2 border-t border-[var(--border)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Filter by technology (multi-select)
                </span>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-[var(--text)]">
                    Showing {filteredProjects.length} of {projects.length} projects
                  </span>
                  {hasActiveFilters ? (
                    <button
                      type="button"
                      onClick={clearAllFilters}
                      className="min-h-[34px] px-2.5 inline-flex items-center gap-1 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-mono text-[11px] text-[var(--accent-text)] cursor-pointer"
                    >
                      <FiX size={12} aria-hidden="true" />
                      <span>Reset</span>
                    </button>
                  ) : null}
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {techUsage.slice(0, 14).map((tech) => {
                  const selected = selectedTechs.includes(tech.name);
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleTechFilter(tech.name)}
                      className={`min-h-[34px] px-2.5 font-mono text-[11px] border transition-colors cursor-pointer ${
                        selected
                          ? 'border-[var(--accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--accent)]'
                      }`}
                    >
                      {tech.name} ({tech.count})
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Grid / List Results or Empty State */}
          {filteredProjects.length === 0 ? (
            <div className="border border-[var(--border)] bg-[var(--bg)] p-10 text-center space-y-4">
              <p className="text-base font-medium text-[var(--text)]">
                No projects match the current filter combination.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="min-h-[44px] px-5 inline-flex items-center bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-sm font-medium cursor-pointer transition-colors"
              >
                Clear All Filters
              </button>
            </div>
          ) : viewMode === 'list' ? (
            <div className="animate-panel-in border border-[var(--border)] bg-[var(--bg)] divide-y divide-[var(--border)]">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group p-5 sm:p-6 hover:bg-[var(--surface-hover)] grid grid-cols-1 lg:grid-cols-12 gap-5 items-center transition-colors"
                >
                  <Link
                    to={`/projects/${project.slug}`}
                    className="lg:col-span-3 block border border-[var(--border)]"
                    aria-label={`Open ${project.title} details`}
                  >
                    <ProjectVisual
                      image={project.image}
                      title={project.title}
                      category={project.category}
                      slug={project.slug}
                      compact
                      className="border-b-0"
                    />
                  </Link>

                  <div className="lg:col-span-6 space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)]">
                      {project.category} · {project.yearLabel}
                    </p>
                    <h3 className="text-lg font-semibold text-[var(--text)]">
                      <Link
                        to={`/projects/${project.slug}`}
                        className="group-hover:text-[var(--accent-text)] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                      {project.outcomeLine || project.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.stack.map((tech) => (
                        <Tag key={tech} tone="surface">
                          {tech}
                        </Tag>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-3 flex flex-wrap lg:flex-col lg:items-end gap-2">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="min-h-[40px] px-4 inline-flex items-center gap-1.5 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium transition-colors"
                    >
                      <span>Case Study</span>
                      <FiArrowRight size={13} aria-hidden="true" />
                    </Link>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text)]"
                      >
                        <span>Live Demo</span>
                        <FiExternalLink size={12} aria-hidden="true" />
                      </a>
                    ) : null}

                    {project.repos
                      ?.filter((repo) => Boolean(repo.url))
                      .map((repo) => (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text)]"
                        >
                          <FiGithub size={12} aria-hidden="true" />
                          <span>{repo.label}</span>
                        </a>
                      ))}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="animate-panel-in grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] hover:-translate-y-[3px] flex flex-col justify-between transition-all duration-200"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-0 right-0 z-10 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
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
                        {project.outcomeLine || project.summary}
                      </p>
                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <Tag key={tech} tone="surface">
                            {tech}
                          </Tag>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 flex flex-wrap gap-2 border-t border-[var(--border)]">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium transition-colors"
                    >
                      <span>Case Study</span>
                      <FiArrowRight size={13} aria-hidden="true" />
                    </Link>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium transition-colors"
                      >
                        <span>Live</span>
                        <FiExternalLink size={13} aria-hidden="true" />
                      </a>
                    ) : null}

                    {project.repos?.map((repo) =>
                      repo.url ? (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium transition-colors"
                        >
                          <FiGithub size={13} aria-hidden="true" />
                          <span>{repo.label}</span>
                        </a>
                      ) : (
                        <span
                          key={repo.repoPath || repo.label}
                          className="min-h-[40px] px-3 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] text-[11px] font-mono"
                        >
                          <FiGithub size={12} aria-hidden="true" />
                          <span>Private Repo</span>
                        </span>
                      )
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </Section>

      {/* 3. Open-Source & Repositories */}
      <Section
        id="repositories"
        variant="bg"
        index="03"
        label="Open Source & Repositories"
        title="GitHub profile & organization index"
        description="Public repositories fetched client-side from GitHub API with a 10-minute session cache and verified static fallback."
      >
        <GitHubReposSection />
      </Section>

      {/* 4. Computed Technology Usage Table */}
      <Section
        id="tech-summary"
        variant="surface"
        index="04"
        label="Technology Usage Summary"
        title="Stack adoption computed directly from listed projects"
        description="Dynamically derived across src/data/projects.js—click any technology to filter the archive above."
      >
        <div className="border border-[var(--border)] bg-[var(--bg)] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                <th className="p-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Technology
                </th>
                <th className="p-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Projects
                </th>
                <th className="p-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                  Referenced Systems
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border)] text-sm">
              {techUsage.map((item) => (
                <tr key={item.name} className="hover:bg-[var(--surface-hover)] transition-colors">
                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => {
                        updateParams({ tech: item.name });
                        document
                          .getElementById('archive')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="font-mono text-xs font-semibold text-[var(--accent-text)] hover:underline cursor-pointer"
                    >
                      {item.name}
                    </button>
                  </td>
                  <td className="p-4 font-mono text-xs text-[var(--text)]">
                    {item.count} / {projects.length}
                  </td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      {item.projects.map((p) => (
                        <Link
                          key={p.slug}
                          to={`/projects/${p.slug}`}
                          className="font-mono text-[11px] px-2 py-0.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
                        >
                          {p.title}
                        </Link>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <CtaBand
        index="Discuss Work"
        title="Interested in a similar system architecture for your organization?"
        description="Share your workflows and constraints to receive a scoped architecture outline."
      />

      <RelatedLinks
        links={[
          {
            label: '02 / Services',
            title: 'Capabilities & Process',
            description: 'Inspect backend API, Laravel, React, RBAC, and database services.',
            to: '/services',
          },
          {
            label: '04 / Experience',
            title: 'Hubmicroo Timeline & Skills',
            description: 'See how these stacks map onto work experience and responsibilities.',
            to: '/experience',
          },
          {
            label: '05 / Contact',
            title: 'Start a Project',
            description: 'Launch the guided multi-step inquiry planner or message directly.',
            to: '/contact',
          },
        ]}
      />
    </PageMotion>
  );
}
