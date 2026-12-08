import {
  FiArrowLeft,
  FiArrowRight,
  FiExternalLink,
  FiGithub,
  FiLock,
} from 'react-icons/fi';
import { Link, useParams } from 'react-router-dom';
import ProjectVisual from '../components/ProjectVisual';
import CtaBand from '../components/ui/CtaBand';
import PageHeader from '../components/ui/PageHeader';
import Tag from '../components/ui/Tag';
import { projects } from '../data/projects';
import { projectDetails } from '../data/projectDetails';
import { services } from '../data/services';
import { usePageMeta } from '../utils/seo';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;
  const detail = project ? projectDetails[project.slug] : null;
  const relatedServices = detail
    ? services.filter((service) => detail.serviceIds?.includes(service.id))
    : [];

  usePageMeta(project ? `/projects/${project.slug}` : '/404');

  if (!project) {
    return (
      <section className="py-16 md:py-24 border-b border-[var(--border)]">
        <div className="container-grid">
          <div className="max-w-xl border border-[var(--border)] bg-[var(--surface)] p-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
              Project Not Found
            </p>
            <h1 className="text-2xl font-bold text-[var(--text)] tracking-tight">
              No case study matches &ldquo;{slug}&rdquo;
            </h1>
            <p className="mt-2.5 text-sm text-[var(--text-muted)] leading-relaxed">
              The project slug may have changed or does not exist in the repository archive.
            </p>
            <Link
              to="/projects"
              className="mt-6 min-h-[44px] px-5 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-sm font-medium transition-colors"
            >
              <FiArrowLeft size={14} aria-hidden="true" />
              <span>Back to All Projects</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const prevProject = projectIndex > 0 ? projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : null;

  return (
    <>
      <PageHeader
        index={project.featured ? 'Featured Case Study' : 'Case Study'}
        label={project.category}
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects' },
          { label: project.title },
        ]}
        title={project.title}
        description={project.summary}
        facts={[
          { label: 'Category', value: project.category },
          { label: 'Project Type', value: project.yearLabel },
          { label: 'Stack Count', value: `${project.stack.length} Tools` },
        ]}
      />

      <section className="py-12 md:py-16 border-b border-[var(--border)] bg-transparent defer-render">
        <div className="container-grid space-y-8">
          {/* Action bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              to="/projects"
              className="min-h-[40px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-mono uppercase tracking-wider text-[var(--text)] transition-colors"
            >
              <FiArrowLeft size={13} aria-hidden="true" />
              <span>Back to Archive</span>
            </Link>

            <div className="flex flex-wrap gap-2.5">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[42px] px-4 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium uppercase tracking-wider transition-colors"
                >
                  <span>Live Demo</span>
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
                    className="min-h-[42px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium transition-colors"
                  >
                    <FiGithub size={14} aria-hidden="true" />
                    <span>{repo.label}</span>
                  </a>
                ) : (
                  <span
                    key={repo.repoPath || repo.label}
                    className="min-h-[42px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] text-xs font-mono"
                    title={repo.repoPath ? `Private repository: ${repo.repoPath}` : ''}
                  >
                    <FiLock size={13} aria-hidden="true" />
                    <span>{repo.label}</span>
                  </span>
                )
              )}
            </div>
          </div>

          {/* Visual Preview */}
          <div className="border border-[var(--border)] bg-[var(--surface)]">
            <ProjectVisual
              image={project.image}
              title={project.title}
              category={project.category}
              slug={project.slug}
              priority
            />
            <div className="px-5 py-3 bg-[var(--bg)] flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-muted)]">
              <span>Preview: {project.imageSourceType || 'UI Preview'}</span>
              <span>Outcome: {project.outcomeLine}</span>
            </div>
          </div>

          {/* Case Study Deep-Dive Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-5">
              {project.caseStudy ? (
                <>
                  <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
                    <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
                      01 / Overview & Problem
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed mb-3">
                      {project.caseStudy.overview}
                    </p>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed border-t border-[var(--border)] pt-3">
                      <span className="font-mono text-[11px] uppercase text-[var(--text)]">
                        Core Problem:{' '}
                      </span>
                      {project.caseStudy.problem}
                    </p>
                  </div>

                  <div className="border border-[var(--border)] bg-[var(--surface)] p-6 space-y-3">
                    <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)]">
                      02 / Solution & System Architecture
                    </h2>
                    <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed">
                      {project.caseStudy.solution}
                    </p>
                    {project.caseStudy.architecture ? (
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed border-t border-[var(--border)] pt-3">
                        <span className="font-mono text-[11px] uppercase text-[var(--text)]">
                          Architecture:{' '}
                        </span>
                        {project.caseStudy.architecture}
                      </p>
                    ) : null}
                  </div>

                  <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
                    <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-3">
                      03 / Functional Modules
                    </h2>
                    <ul className="space-y-2 text-sm text-[var(--text)]">
                      {project.caseStudy.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5">
                          <span className="font-mono text-[var(--accent-text)] mt-0.5">-</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
                    <div>
                      <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
                        04 / Technical Challenges & Responsibility
                      </h2>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        {project.caseStudy.challenges}
                      </p>
                    </div>
                    <div className="border-t border-[var(--border)] pt-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-1">
                        My Role
                      </p>
                      <p className="text-sm text-[var(--text)] leading-relaxed">
                        {project.caseStudy.role}
                      </p>
                    </div>
                    <div className="border-t border-[var(--border)] pt-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-1">
                        Verified Outcomes & Status
                      </p>
                      <p className="text-sm text-[var(--text)] leading-relaxed">
                        {project.caseStudy.outcomes}
                      </p>
                    </div>
                  </div>

                  {detail?.implementation ? (
                    <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
                      <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-3">
                        05 / Implementation Notes
                      </h2>
                      <div className="space-y-3">
                        {detail.implementation.map((paragraph) => (
                          <p
                            key={paragraph.slice(0, 40)}
                            className="text-sm text-[var(--text-muted)] leading-relaxed"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </>
              ) : null}
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] mb-3">
                  Technology Stack
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <Link
                      key={tech}
                      to={`/projects?tech=${encodeURIComponent(tech)}`}
                      className="inline-flex items-center min-h-[42px] sm:min-h-0 hover:opacity-90"
                    >
                      <Tag tone="surface">{tech}</Tag>
                    </Link>
                  ))}
                </div>
              </div>

              {project.repos && project.repos.length > 0 ? (
                <div className="border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                    Repository References
                  </h2>
                  {project.repos.map((repo) =>
                    repo.url ? (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[42px] px-3.5 w-full flex items-center justify-between border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text)] transition-colors"
                      >
                        <span className="inline-flex items-center gap-2">
                          <FiGithub size={14} aria-hidden="true" />
                          <span>{repo.label}</span>
                        </span>
                        <FiExternalLink size={13} aria-hidden="true" />
                      </a>
                    ) : (
                      <div
                        key={repo.repoPath || repo.label}
                        className="px-3.5 py-2.5 border border-[var(--border)] bg-[var(--bg)] space-y-1"
                      >
                        <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                          <span className="inline-flex items-center gap-1.5">
                            <FiLock size={12} aria-hidden="true" />
                            <span>{repo.label}</span>
                          </span>
                        </div>
                        {repo.repoPath ? (
                          <p className="font-mono text-[11px] text-[var(--text)] break-all">
                            {repo.repoPath}
                          </p>
                        ) : null}
                      </div>
                    )
                  )}
                </div>
              ) : null}

              {relatedServices.length > 0 ? (
                <div className="border border-[var(--border)] bg-[var(--surface)] p-5">
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)] mb-3">
                    Related Services
                  </h2>
                  <ul className="space-y-2">
                    {relatedServices.map((service) => (
                      <li key={service.id}>
                        <Link
                          to={`/services#service-${service.id}`}
                          className="min-h-[40px] px-3 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] text-xs font-medium text-[var(--text)] transition-colors"
                        >
                          <span>{service.title}</span>
                          <FiArrowRight size={12} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)]">
                  Need a Similar System?
                </h2>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  Discuss your workflows, permissions, and deployment requirements directly.
                </p>
                <Link
                  to="/contact"
                  className="min-h-[42px] px-4 w-full inline-flex items-center justify-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium uppercase tracking-wider transition-colors"
                >
                  <span>Discuss Requirements</span>
                  <FiArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Previous / Next Case Study Navigation */}
          <nav
            aria-label="Adjacent project navigation"
            className="grid grid-cols-1 sm:grid-cols-2 border border-[var(--border)] bg-[var(--surface)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]"
          >
            <div>
              {prevProject ? (
                <Link
                  to={`/projects/${prevProject.slug}`}
                  className="group block p-5 hover:bg-[var(--surface-hover)] transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <FiArrowLeft size={12} aria-hidden="true" />
                    <span>Previous Project</span>
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors">
                    {prevProject.title}
                  </p>
                </Link>
              ) : (
                <div className="p-5 font-mono text-xs text-[var(--text-muted)]">
                  Start of project archive
                </div>
              )}
            </div>

            <div className="sm:text-right">
              {nextProject ? (
                <Link
                  to={`/projects/${nextProject.slug}`}
                  className="group block p-5 hover:bg-[var(--surface-hover)] transition-colors"
                >
                  <span className="inline-flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <span>Next Project</span>
                    <FiArrowRight size={12} aria-hidden="true" />
                  </span>
                  <p className="mt-1 text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors">
                    {nextProject.title}
                  </p>
                </Link>
              ) : (
                <div className="p-5 font-mono text-xs text-[var(--text-muted)]">
                  End of project archive
                </div>
              )}
            </div>
          </nav>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
