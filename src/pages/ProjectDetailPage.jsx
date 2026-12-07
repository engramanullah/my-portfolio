import { useEffect } from 'react';
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiGithub } from 'react-icons/fi';
import { Link, useParams } from 'react-router-dom';
import ProjectVisual from '../components/ProjectVisual';
import { projects } from '../data/projects';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((item) => item.slug === slug);
  const project = projectIndex >= 0 ? projects[projectIndex] : null;

  useEffect(() => {
    if (project) {
      document.title = `${project.title} — Case Study | Aman Ullah`;
    } else {
      document.title = 'Project Not Found | Aman Ullah';
    }
  }, [project]);

  if (!project) {
    return (
      <section className="section-shell border-b-0">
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
    <section className="section-shell border-b-0">
      <div className="container-grid space-y-8">
        {/* Top Breadcrumb & Back Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
            <Link to="/projects" className="hover:text-[var(--accent-text)] transition-colors">
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--text)]">{project.title}</span>
          </nav>

          <Link
            to="/projects"
            className="min-h-[38px] px-3.5 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-mono uppercase tracking-wider text-[var(--text)] transition-colors"
          >
            <FiArrowLeft size={13} aria-hidden="true" />
            <span>All Projects</span>
          </Link>
        </div>

        {/* Title & Primary Action Bar */}
        <header className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
              {project.featured ? 'Featured Case Study' : 'Project Case Study'} · {project.category}
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)] leading-[1.1]">
              {project.title}
            </h1>
            <p className="mt-3 text-base text-[var(--text-muted)] leading-relaxed max-w-3xl">
              {project.summary}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-2.5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium uppercase tracking-wider transition-colors"
              >
                <span>Live Demo</span>
                <FiExternalLink size={13} aria-hidden="true" />
              </a>
            ) : null}

            {project.repos?.map((repo) => (
              <a
                key={repo.url}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium transition-colors"
              >
                <FiGithub size={14} aria-hidden="true" />
                <span>{repo.label}</span>
              </a>
            ))}
          </div>
        </header>

        {/* Project Visual Preview Frame */}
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
            <span>Category: {project.category}</span>
          </div>
        </div>

        {/* Case Study Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 space-y-5">
            {project.caseStudy ? (
              <>
                <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
                    01 / Problem Statement
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed">
                    {project.caseStudy.problem}
                  </p>
                </div>

                <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
                    02 / Architecture & Solution
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed">
                    {project.caseStudy.solution}
                  </p>
                </div>

                <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-3">
                    03 / Key Functional Modules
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

                <div className="border border-[var(--border)] bg-[var(--surface)] p-6">
                  <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
                    04 / Engineering Responsibility
                  </h2>
                  <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed">
                    {project.caseStudy.role}
                  </p>
                </div>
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
                  <span
                    key={tech}
                    className="font-mono text-xs px-2.5 py-1 border border-[var(--border)] bg-[var(--bg)] text-[var(--text)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.repos && project.repos.length > 0 ? (
              <div className="border border-[var(--border)] bg-[var(--surface)] p-5 space-y-2.5">
                <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Source Repositories
                </h2>
                {project.repos.map((repo) => (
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
                ))}
              </div>
            ) : null}

            <div className="border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)]">
                Similar Project?
              </h2>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                Need a custom web platform, REST API, or role-based internal system tailored to your workflow?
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
  );
}
