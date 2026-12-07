import { Link } from 'react-router-dom';

export default function PageHeader({
  index,
  label,
  breadcrumbs = [],
  title,
  description,
  facts = [],
}) {
  return (
    <header className="border-b border-[var(--border)] bg-transparent py-12 md:py-16">
      <div className="container-grid">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)]">
            {index} / {label}
          </p>

          {breadcrumbs.length > 0 ? (
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-mono text-xs text-[var(--text-muted)]"
            >
              {breadcrumbs.map((crumb, idx) => (
                <span key={crumb.label} className="inline-flex items-center gap-2">
                  {idx > 0 ? <span aria-hidden="true">/</span> : null}
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="hover:text-[var(--accent-text)] transition-colors py-1"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-[var(--text)]">{crumb.label}</span>
                  )}
                </span>
              ))}
            </nav>
          ) : null}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className={facts.length > 0 ? 'lg:col-span-7' : 'lg:col-span-10'}>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text)] leading-[1.08]">
              {title}
            </h1>
            {description ? (
              <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] max-w-3xl leading-relaxed">
                {description}
              </p>
            ) : null}
          </div>

          {facts.length > 0 ? (
            <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 border border-[var(--border)] bg-[var(--surface)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
              {facts.map((fact) => (
                <div key={fact.label} className="p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[var(--text)] leading-snug">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
