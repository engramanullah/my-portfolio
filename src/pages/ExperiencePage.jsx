import { FiArrowRight, FiFileText } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Certification from '../components/Certification';
import Experience from '../components/Experience';
import TechStack from '../components/TechStack';

export default function ExperiencePage() {
  return (
    <>
      <TechStack />
      <Experience />
      <Certification />

      <section className="section-shell border-b-0">
        <div className="container-grid">
          <div className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-1.5">
                Verification
              </p>
              <h2 className="text-xl sm:text-2xl font-semibold text-[var(--text)] tracking-tight">
                See these technologies applied in real projects
              </h2>
              <p className="mt-1.5 text-sm text-[var(--text-muted)] max-w-2xl">
                Explore dedicated project case studies or open the clean printable resume.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/projects"
                className="group min-h-[44px] px-4 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium uppercase tracking-wider transition-colors"
              >
                <span>View Projects</span>
                <FiArrowRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                to="/resume"
                className="min-h-[44px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium uppercase tracking-wider transition-colors"
              >
                <FiFileText size={13} aria-hidden="true" />
                <span>Print Resume</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
