import { Link } from 'react-router-dom';
import { usePageMeta } from '../utils/seo';

export default function NotFound() {
  usePageMeta({
    title: 'Page Not Found',
    description: 'Requested route could not be found on Aman Ullah portfolio.',
    path: '/404',
  });

  return (
    <section className="section-shell">
      <div className="container-grid">
        <div className="border border-[var(--border)] bg-[var(--surface)] p-8 sm:p-12 max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-3">
            404 / Not Found
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text)]">
            Page not found
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
            The route you requested does not exist. Return to the main portfolio or open the resume page.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/"
              className="min-h-[44px] px-5 inline-flex items-center bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-sm font-medium transition-colors"
            >
              Return Home
            </Link>
            <Link
              to="/projects"
              className="min-h-[44px] px-5 inline-flex items-center border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-sm font-medium text-[var(--text)] transition-colors"
            >
              Browse Projects
            </Link>
            <Link
              to="/resume"
              className="min-h-[44px] px-5 inline-flex items-center border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-sm font-medium text-[var(--text)] transition-colors"
            >
              View Resume
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
