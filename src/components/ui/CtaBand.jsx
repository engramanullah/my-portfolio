import { FiArrowRight, FiDownload, FiFileText, FiMail } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { profile } from '../../data/profile';

export default function CtaBand({
  index = 'Next Step',
  title = 'Ready to build or review your next web application?',
  description = 'Share project requirements directly or review my printable resume and direct communication channels.',
}) {
  return (
    <section className="py-16 md:py-24 border-b border-[var(--border)] bg-[var(--surface)]/95">
      <div className="container-grid">
        <div className="border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-2.5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)]">
              {index}
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[var(--text)] tracking-tight">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-2xl">
              {description}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="group min-h-[44px] px-5 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium uppercase tracking-wider transition-colors"
              >
                <span>Start a project</span>
                <FiArrowRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>

              {profile.resume.hasPdfFile ? (
                <a
                  href={profile.resume.pdfPath}
                  download={profile.resume.downloadName || 'Aman-Ullah-Full-Stack-Developer-Resume.pdf'}
                  className="min-h-[44px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium uppercase tracking-wider transition-colors"
                >
                  <FiDownload size={13} aria-hidden="true" />
                  <span>Download resume</span>
                </a>
              ) : (
                <Link
                  to="/resume"
                  className="min-h-[44px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium uppercase tracking-wider transition-colors"
                >
                  <FiFileText size={13} aria-hidden="true" />
                  <span>Download resume</span>
                </Link>
              )}
            </div>

            <div className="flex flex-wrap gap-4 pt-1 font-mono text-xs text-[var(--text-muted)]">
              <a
                href={`mailto:${profile.contact.email}`}
                className="min-h-[40px] inline-flex items-center gap-1.5 hover:text-[var(--accent-text)] transition-colors"
              >
                <FiMail size={13} aria-hidden="true" />
                <span>{profile.contact.email}</span>
              </a>
              <a
                href={profile.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center gap-1.5 hover:text-[var(--accent-text)] transition-colors"
              >
                <FaWhatsapp size={13} aria-hidden="true" />
                <span>WhatsApp ({profile.contact.whatsappDisplay})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
