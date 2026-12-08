import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { LazyMotion, MotionConfig, domAnimation, m } from 'framer-motion';
import {
  FiArrowLeft,
  FiCheck,
  FiCopy,
  FiDownload,
  FiFileText,
  FiPrinter,
} from 'react-icons/fi';
import { resumeData } from '../data/resume';
import { usePageMeta } from '../utils/seo';

const SECTION_LINKS = [
  { id: 'resume-summary', label: 'Summary' },
  { id: 'resume-skills', label: 'Skills' },
  { id: 'resume-experience', label: 'Experience' },
  { id: 'resume-projects', label: 'Projects' },
  { id: 'resume-education', label: 'Education' },
  { id: 'resume-certifications', label: 'Certifications' },
  { id: 'resume-languages', label: 'Languages' },
];

export default function Resume() {
  usePageMeta('/resume');

  const [searchParams, setSearchParams] = useSearchParams();
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (searchParams.get('print') === '1') {
      const next = new URLSearchParams(searchParams);
      next.delete('print');
      setSearchParams(next, { replace: true });
      window.setTimeout(() => window.print(), 280);
    }
  }, [searchParams, setSearchParams]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Clipboard blocked in sandboxed browser
    }
  };

  const handleDownloadPdf = async () => {
    if (downloading) return;
    setDownloading(true);
    const pdfHref = `/${resumeData.pdfFileName}`;

    try {
      const head = await fetch(pdfHref, { method: 'HEAD' });
      const contentType = head.headers.get('content-type') || '';
      if (head.ok && contentType.includes('pdf')) {
        const anchor = document.createElement('a');
        anchor.href = pdfHref;
        anchor.download = resumeData.downloadFileName;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        setDownloading(false);
        return;
      }
    } catch {
      // Fallback to browser print if file unavailable
    }

    setDownloading(false);
    window.print();
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] pb-14 print:bg-white print:pb-0">
      {/* Sticky Top Action Bar (hidden when printing) */}
      <div className="no-print sticky top-14 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95">
        <div className="container-grid py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to="/"
              className="min-h-[40px] px-3 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text)] transition-colors"
            >
              <FiArrowLeft size={14} aria-hidden="true" />
              <span>Back to portfolio</span>
            </Link>

            <a
              href="/resume.txt"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-3 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] font-mono text-xs text-[var(--text-muted)] hover:text-[var(--text)] transition-colors"
            >
              <FiFileText size={13} aria-hidden="true" />
              <span>Plain Text (.txt)</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text)] transition-colors cursor-pointer"
            >
              {copiedUrl ? (
                <>
                  <FiCheck size={14} className="text-[var(--accent-text)]" aria-hidden="true" />
                  <span>Copied link</span>
                </>
              ) : (
                <>
                  <FiCopy size={14} aria-hidden="true" />
                  <span>Copy link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text)] transition-colors cursor-pointer"
            >
              <FiPrinter size={14} aria-hidden="true" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="min-h-[40px] px-4 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] disabled:opacity-60 text-[var(--btn-primary-text)] text-xs font-medium transition-colors cursor-pointer"
            >
              <FiDownload size={14} aria-hidden="true" />
              <span>{downloading ? 'Preparing...' : 'Download PDF'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area: Wide-Screen Section Mini-Nav + Single-Column White A4 Document */}
      <div className="container-grid pt-6 md:pt-10 print:pt-0 print:px-0 print:max-w-none">
        <div className="mx-auto max-w-[1040px] flex items-start justify-center gap-8 print:block print:max-w-none">
          {/* Mini Navigation Rail (Wide screens only) */}
          <aside
            aria-label="Resume sections"
            className="hidden xl:block w-44 shrink-0 sticky top-32 border border-[var(--border)] bg-[var(--surface)] p-4 no-print"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-3 pb-2 border-b border-[var(--border)]">
              Sections
            </p>
            <ul className="space-y-1">
              {SECTION_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block py-1.5 px-2 text-xs text-[var(--text-muted)] hover:text-[var(--accent-text)] hover:bg-[var(--surface-hover)] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Centered A4 White Paper Sheet */}
          <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">
              <m.article
                initial={{ opacity: 0.96, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="print-container w-full max-w-[820px] bg-[var(--resume-paper)] text-[var(--resume-ink)] border border-[var(--resume-rule)] p-6 sm:p-10 space-y-5 print:space-y-3 font-sans text-[13.5px] sm:text-[14px] leading-[1.45]"
              >
                {/* 1. Header */}
                <header className="border-b border-[var(--resume-rule)] pb-4 print:pb-2.5">
                  <div className="border-l-[3px] border-[var(--resume-accent)] pl-3">
                    <h1 className="text-2xl sm:text-[26px] print:text-[20px] font-bold tracking-tight text-[var(--resume-ink)] leading-tight">
                      {resumeData.header.name}{' '}
                      <span className="font-normal text-[var(--resume-muted)]">|</span>{' '}
                      <span className="text-lg sm:text-[20px] print:text-[15px] font-semibold text-[var(--resume-accent)]">
                        {resumeData.header.title}
                      </span>
                    </h1>
                    <p className="mt-1.5 print:mt-1 text-[12px] print:text-[9pt] text-[var(--resume-muted)] leading-relaxed flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span>{resumeData.header.location}</span>
                      {resumeData.header.links.map((item) => (
                        <span key={item.url} className="inline-flex items-center gap-x-2">
                          <span aria-hidden="true">|</span>
                          <a
                            href={item.url}
                            target={item.url.startsWith('mailto:') ? undefined : '_blank'}
                            rel={item.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                            className="resume-link text-[var(--resume-accent)] hover:underline"
                          >
                            {item.label}
                          </a>
                        </span>
                      ))}
                    </p>
                  </div>
                </header>

                {/* 2. Summary */}
                <section id="resume-summary" className="scroll-mt-32 space-y-1 print-avoid-break">
                  <h2 className="text-[11.5px] print:text-[9.5pt] font-bold uppercase tracking-[0.1em] text-[var(--resume-ink)] border-b border-[var(--resume-rule)] pb-1">
                    Summary
                  </h2>
                  <p className="text-[var(--resume-ink)]">{resumeData.summary}</p>
                </section>

                {/* 3. Skills */}
                <section id="resume-skills" className="scroll-mt-32 space-y-1 print-avoid-break">
                  <h2 className="text-[11.5px] print:text-[9.5pt] font-bold uppercase tracking-[0.1em] text-[var(--resume-ink)] border-b border-[var(--resume-rule)] pb-1">
                    Skills
                  </h2>
                  <div className="space-y-0.5">
                    {resumeData.skills.map((skillGroup) => (
                      <p key={skillGroup.group} className="text-[var(--resume-ink)]">
                        <span className="font-semibold">{skillGroup.group}: </span>
                        <span className="text-[var(--resume-muted)]">{skillGroup.items}</span>
                      </p>
                    ))}
                  </div>
                </section>

                {/* 4. Experience */}
                <section id="resume-experience" className="scroll-mt-32 space-y-2.5 print:space-y-2">
                  <h2 className="text-[11.5px] print:text-[10pt] font-bold uppercase tracking-[0.1em] text-[var(--resume-ink)] border-b border-[var(--resume-rule)] pb-1">
                    Experience
                  </h2>
                  <div className="space-y-3 print:space-y-2">
                    {resumeData.experience.map((exp) => (
                      <div key={exp.id} className="print-avoid-break space-y-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                          <h3 className="text-[14px] print:text-[10pt] font-semibold text-[var(--resume-ink)]">
                            {exp.role}{' '}
                            <span className="font-normal text-[var(--resume-muted)]">
                              — {exp.organization}, {exp.location}
                            </span>
                          </h3>
                          <span className="text-[12px] print:text-[9pt] font-medium text-[var(--resume-muted)]">
                            {exp.period}
                          </span>
                        </div>
                        <ul className="list-disc pl-5 space-y-0.5 text-[var(--resume-ink)]">
                          {exp.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 5. Projects */}
                <section id="resume-projects" className="scroll-mt-32 space-y-2.5 print:space-y-2">
                  <h2 className="text-[11.5px] print:text-[10pt] font-bold uppercase tracking-[0.1em] text-[var(--resume-ink)] border-b border-[var(--resume-rule)] pb-1">
                    Projects
                  </h2>
                  <div className="space-y-2.5 print:space-y-2">
                    {resumeData.projects.map((project) => (
                      <div key={project.name} className="print-avoid-break space-y-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                          <h3 className="text-[14px] print:text-[10pt] font-semibold text-[var(--resume-ink)]">
                            {project.name}
                          </h3>
                          <div className="flex flex-wrap items-center gap-x-3 text-[12px] print:text-[9pt]">
                            {project.links.map((link) => (
                              <a
                                key={link.url}
                                href={link.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="resume-link text-[var(--resume-accent)] hover:underline"
                              >
                                {link.label}
                              </a>
                            ))}
                          </div>
                        </div>
                        <p className="text-[12.5px] print:text-[9pt] text-[var(--resume-muted)]">
                          {project.description} <span className="font-medium text-[var(--resume-ink)]">Stack:</span>{' '}
                          {project.stack}
                          {project.repoNote ? ` (${project.repoNote})` : ''}
                        </p>
                        <ul className="list-disc pl-5 space-y-0.5 text-[var(--resume-ink)]">
                          {project.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </section>

                {/* 6. Education */}
                <section id="resume-education" className="scroll-mt-32 space-y-1.5 print-avoid-break">
                  <h2 className="text-[11.5px] print:text-[9.5pt] font-bold uppercase tracking-[0.1em] text-[var(--resume-ink)] border-b border-[var(--resume-rule)] pb-1">
                    Education
                  </h2>
                  {resumeData.education.map((edu) => (
                    <div key={edu.degree} className="space-y-0.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <h3 className="text-[14px] print:text-[10pt] font-semibold text-[var(--resume-ink)]">
                          {edu.degree}{' '}
                          <span className="font-normal text-[var(--resume-muted)]">
                            — {edu.institution}
                          </span>
                        </h3>
                        <span className="text-[12px] print:text-[9pt] font-medium text-[var(--resume-muted)]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-[12.5px] print:text-[9pt] text-[var(--resume-muted)]">{edu.details}</p>
                    </div>
                  ))}
                </section>

                {/* 7. Certifications */}
                <section id="resume-certifications" className="scroll-mt-32 space-y-1 print-avoid-break">
                  <h2 className="text-[11.5px] print:text-[9.5pt] font-bold uppercase tracking-[0.1em] text-[var(--resume-ink)] border-b border-[var(--resume-rule)] pb-1">
                    Certifications
                  </h2>
                  <ul className="list-disc pl-5 space-y-0.5 text-[var(--resume-ink)]">
                    {resumeData.certifications.map((cert) => (
                      <li key={cert.title}>
                        <span className="font-medium">{cert.title}</span> — {cert.issuer} ({cert.period})
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 8. Languages */}
                <section id="resume-languages" className="scroll-mt-32 space-y-1 print-avoid-break">
                  <h2 className="text-[11.5px] print:text-[9.5pt] font-bold uppercase tracking-[0.1em] text-[var(--resume-ink)] border-b border-[var(--resume-rule)] pb-1">
                    Languages
                  </h2>
                  <p className="text-[var(--resume-ink)]">{resumeData.languages.join(', ')}</p>
                </section>
              </m.article>
            </MotionConfig>
          </LazyMotion>
        </div>
      </div>
    </div>
  );
}
