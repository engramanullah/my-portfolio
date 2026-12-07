import { FiArrowRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import ProjectVisual from './ProjectVisual';
import SectionHeader from './SectionHeader';

function ProjectLinks({ slug, liveUrl, repos }) {
  return (
    <div className="flex flex-wrap gap-2 pt-2">
      <Link
        to={`/projects/${slug}`}
        className="group/link min-h-[40px] px-3.5 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium uppercase tracking-wider transition-colors"
      >
        <span>Case Study</span>
        <FiArrowRight
          size={13}
          aria-hidden="true"
          className="transition-transform duration-200 group-hover/link:translate-x-0.5"
        />
      </Link>

      {liveUrl ? (
        <a
          href={liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group/ext min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium transition-colors"
        >
          <span>Live Demo</span>
          <FiExternalLink
            size={13}
            aria-hidden="true"
            className="transition-transform duration-200 group-hover/ext:translate-x-0.5 group-hover/ext:-translate-y-0.5"
          />
        </a>
      ) : null}

      {repos?.map((repo) =>
        repo.url ? (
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
        ) : (
          <span
            key={repo.repoPath || repo.label}
            className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] text-xs font-mono"
            title={repo.repoPath ? `Private repository: ${repo.repoPath}` : repo.label}
          >
            <FiGithub size={13} aria-hidden="true" />
            <span>{repo.label}</span>
          </span>
        )
      )}
    </div>
  );
}

export default function FeaturedProjects({ showViewAll = false }) {
  const featured = projects.filter((project) => project.featured);
  const primary = featured.find((project) => project.primaryFeatured) || featured[0];
  const secondary = featured.filter((project) => project.id !== primary?.id);

  return (
    <section id="projects" className="section-shell">
      <div className="container-grid">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-12 border-b border-[var(--border)] pb-6">
          <SectionHeader
            index="01"
            label="Featured Work"
            title="Selected full-stack case studies"
            description="Production and modular systems spanning healthcare, workforce, logistics, and e-commerce."
            className="mb-0 border-b-0 pb-0"
          />
          {showViewAll ? (
            <Link
              to="/projects"
              className="group shrink-0 min-h-[40px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:bg-[var(--surface-hover)] text-xs font-mono uppercase tracking-wider text-[var(--text)] transition-colors self-start sm:self-end"
            >
              <span>All {projects.length} Projects</span>
              <FiArrowRight
                size={13}
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Link>
          ) : null}
        </div>

        {/* Primary two-column case study */}
        {primary ? (
          <article className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] grid grid-cols-1 lg:grid-cols-12 transition-colors duration-200">
            <span
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 z-10 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
            />

            <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--border)] flex flex-col justify-between bg-[var(--bg)]">
              <Link
                to={`/projects/${primary.slug}`}
                className="block focus-visible:outline-none"
                aria-label={`Open ${primary.title} case study`}
              >
                <ProjectVisual
                  image={primary.image}
                  title={primary.title}
                  category={primary.category}
                  slug={primary.slug}
                  className="border-b border-[var(--border)]"
                />
              </Link>
              <div className="p-5 sm:p-6 space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {primary.stack.map((tech) => (
                      <span
                        key={tech}
                        className="font-mono text-[11px] px-2 py-0.5 border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <ProjectLinks
                  slug={primary.slug}
                  liveUrl={primary.liveUrl}
                  repos={primary.repos}
                />
              </div>
            </div>

            <div className="lg:col-span-7 p-6 sm:p-7 space-y-5">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-text)]">
                  Primary Case Study · {primary.category}
                </p>
                <h3 className="mt-1.5 text-xl sm:text-2xl font-semibold text-[var(--text)] tracking-tight">
                  <Link
                    to={`/projects/${primary.slug}`}
                    className="hover:text-[var(--accent-text)] transition-colors"
                  >
                    {primary.title}
                  </Link>
                </h3>
              </div>

              <div className="space-y-3.5 text-sm leading-relaxed">
                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-1">
                    Problem
                  </h4>
                  <p className="text-[var(--text)]">{primary.caseStudy.problem}</p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-1">
                    Solution
                  </h4>
                  <p className="text-[var(--text)]">{primary.caseStudy.solution}</p>
                </div>

                <div>
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-1.5">
                    Key Features
                  </h4>
                  <ul className="space-y-1 text-[var(--text-muted)]">
                    {primary.caseStudy.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="font-mono text-[var(--accent-text)] mt-0.5">-</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-[var(--border)]">
                  <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-1">
                    My Role
                  </h4>
                  <p className="text-[var(--text)]">{primary.caseStudy.role}</p>
                </div>
              </div>
            </div>
          </article>
        ) : null}

        {/* Additional featured case studies */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-5">
          {secondary.map((project) => (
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
                  aria-label={`Open ${project.title} case study`}
                >
                  <ProjectVisual
                    image={project.image}
                    title={project.title}
                    category={project.category}
                    slug={project.slug}
                    compact
                  />
                </Link>
                <div className="p-5 space-y-3.5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)] mb-1">
                      {project.category}
                    </p>
                    <h3 className="text-base sm:text-lg font-semibold text-[var(--text)] tracking-tight">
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
                  </div>

                  {project.caseStudy ? (
                    <div className="space-y-2.5 text-xs sm:text-sm border-t border-[var(--border)] pt-3.5">
                      <div>
                        <span className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                          Problem:{' '}
                        </span>
                        <span className="text-[var(--text)]">{project.caseStudy.problem}</span>
                      </div>
                      <div>
                        <span className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
                          Solution:{' '}
                        </span>
                        <span className="text-[var(--text)]">{project.caseStudy.solution}</span>
                      </div>
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="px-5 pb-5 pt-2 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2 py-0.5 border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <ProjectLinks
                  slug={project.slug}
                  liveUrl={project.liveUrl}
                  repos={project.repos}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
