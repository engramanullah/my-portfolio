import { useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion';
import { FiArrowLeft, FiDownload, FiPrinter } from 'react-icons/fi';
import { profile } from '../data/profile';
import { certifications, timelineItems } from '../data/experience';
import { skillGroups } from '../data/skills';
import { projects } from '../data/projects';
import { usePageMeta } from '../utils/seo';

export default function Resume() {
  usePageMeta({
    title: 'Resume / CV',
    description:
      'Printable one-column CV of Aman Ullah — Full Stack Web Developer at Hubmicroo (React, Laravel, Node.js, PostgreSQL, MySQL).',
    path: '/resume',
  });

  const [searchParams, setSearchParams] = useSearchParams();
  useEffect(() => {
    if (searchParams.get('print') === '1') {
      const next = new URLSearchParams(searchParams);
      next.delete('print');
      setSearchParams(next, { replace: true });
      window.setTimeout(() => window.print(), 260);
    }
  }, [searchParams, setSearchParams]);

  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="py-10 md:py-16">
      <div className="container-grid max-w-[900px]">
        {/* Top Action Bar (hidden when printing) */}
        <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 border border-[var(--border)] bg-[var(--surface)] p-4">
          <Link
            to="/"
            className="min-h-[44px] px-3 inline-flex items-center gap-2 text-sm font-medium text-[var(--text)] hover:text-[var(--accent-text)] transition-colors"
          >
            <FiArrowLeft size={16} aria-hidden="true" />
            <span>Back to Portfolio</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2">
            {profile.resume.hasPdfFile ? (
              <a
                href={profile.resume.pdfPath}
                download
                className="min-h-[44px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-sm font-medium text-[var(--text)] transition-colors"
              >
                <FiDownload size={15} aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[44px] px-4 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-sm font-medium transition-colors cursor-pointer"
            >
              <FiPrinter size={15} aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
          </div>
        </div>

        {/* One-Column Print-Friendly CV */}
        <LazyMotion features={domAnimation} strict>
          <MotionConfig reducedMotion="user">
            <m.article
              initial={{ opacity: 0.92, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="print-container border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10 space-y-8"
            >
          {/* Header */}
          <header className="border-b border-[var(--border)] pb-6 space-y-3">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
              {profile.name}
            </h1>
            <p className="text-base font-medium text-[var(--accent-text)]">
              {profile.title} · {profile.company}
            </p>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs sm:text-sm text-[var(--text-muted)] pt-1">
              <a
                href={`mailto:${profile.contact.email}`}
                className="hover:text-[var(--text)] underline-offset-4 hover:underline"
              >
                {profile.contact.email}
              </a>
              <a
                href={profile.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text)] underline-offset-4 hover:underline"
              >
                {profile.contact.whatsappDisplay}
              </a>
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text)] underline-offset-4 hover:underline"
              >
                {profile.contact.linkedinLabel}
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--text)] underline-offset-4 hover:underline"
              >
                {profile.contact.githubLabel}
              </a>
              <span>{profile.location}</span>
            </div>
          </header>

          {/* Summary */}
          <section className="space-y-2 print-avoid-break">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Summary
            </h2>
            <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed">
              {profile.resume.summary}
            </p>
          </section>

          {/* Experience, Certification & Education */}
          <section className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Experience & Education
            </h2>
            <div className="space-y-5">
              {timelineItems.map((item) => (
                <div
                  key={item.id}
                  className="print-avoid-break border-l-2 border-[var(--border)] pl-4 space-y-1"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[var(--text)]">
                      {item.role}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-[var(--accent-text)]">
                    {item.organization}
                  </p>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Key Projects */}
          <section className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Selected Projects
            </h2>
            <div className="space-y-4">
              {featuredProjects.map((project) => (
                <div key={project.id} className="print-avoid-break space-y-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-sm sm:text-base font-semibold text-[var(--text)]">
                      {project.title}
                    </h3>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {project.category}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {project.summary}
                  </p>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    Stack: {project.stack.join(', ')}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Stack */}
          <section className="space-y-3 border-t border-[var(--border)] pt-6 print-avoid-break">
            <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Technical Stack
            </h2>
            <div className="space-y-2 text-sm">
              {skillGroups.map((group) => (
                <p key={group.category} className="text-[var(--text)] leading-relaxed">
                  <span className="font-semibold">{group.category}: </span>
                  <span className="text-[var(--text-muted)]">
                    {group.items.join(', ')}
                  </span>
                </p>
              ))}
            </div>
          </section>

          {/* Certification & Languages */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-[var(--border)] pt-6 print-avoid-break">
            <div className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Certification
              </h2>
              {certifications.map((cert) => (
                <div key={cert.title}>
                  <p className="text-sm font-semibold text-[var(--text)]">{cert.title}</p>
                  <p className="text-xs text-[var(--text-muted)]">
                    {cert.issuer} · {cert.date}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <h2 className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Languages
              </h2>
              <p className="text-sm text-[var(--text)]">
                {profile.languages
                  .map((lang) =>
                    lang.level && !lang.level.startsWith('TODO')
                      ? `${lang.name} (${lang.level})`
                      : lang.name
                  )
                  .join(', ')}
              </p>
            </div>
          </section>
            </m.article>
          </MotionConfig>
        </LazyMotion>
      </div>
    </div>
  );
}
