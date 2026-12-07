import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

export default function RelatedLinks({ links = [] }) {
  if (links.length === 0) return null;

  return (
    <section className="py-12 md:py-16 bg-transparent">
      <div className="container-grid">
        <div className="mb-6 flex items-center justify-between border-b border-[var(--border)] pb-3">
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
            Related Pages
          </span>
          <span className="font-mono text-[11px] text-[var(--accent-text)]">
            Continue Exploring
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] hover:-translate-y-[2px] p-5 flex flex-col justify-between gap-4 transition-all duration-200"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
              />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)]">
                  {item.label}
                </p>
                <h3 className="mt-1.5 text-base font-semibold text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors">
                <span>Open Page</span>
                <FiArrowRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
