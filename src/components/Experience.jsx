import { timelineItems } from '../data/experience';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="section-shell">
      <div className="container-grid">
        <SectionHeader
          index="02"
          label="Experience & Education"
          title="Career, training, and academic background"
          description="Chronological overview of software development experience, certification training, and university studies."
        />

        <div className="border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8">
          <ol className="relative border-l border-[var(--border)] ml-2 space-y-6">
            {timelineItems.map((item, idx) => (
              <li key={item.id} className="pl-6 sm:pl-8 relative">
                {/* Square timeline marker */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[7px] top-6 w-3 h-3 border ${
                    idx === 0
                      ? 'bg-[var(--accent)] border-[var(--accent)]'
                      : 'bg-[var(--bg)] border-[var(--accent)]'
                  }`}
                />

                <div className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] hover:-translate-y-[2px] p-5 transition-all duration-200">
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)]">
                      {item.type}
                    </span>
                    <span className="font-mono text-xs text-[var(--text-muted)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base sm:text-lg font-semibold text-[var(--text)] tracking-tight">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                    {item.organization}
                  </p>
                  <p className="mt-2.5 text-sm text-[var(--text-muted)] leading-relaxed max-w-3xl">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
