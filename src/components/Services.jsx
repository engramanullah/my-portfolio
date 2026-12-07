import { services } from '../data/services';
import SectionHeader from './SectionHeader';

export default function Services() {
  return (
    <section id="services" className="section-shell">
      <div className="container-grid">
        <SectionHeader
          index="01"
          label="Services"
          title="Capabilities and technical scope"
          description="Practical full-stack development focused on clear API boundaries, role permissions, and reliable relational schemas."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, idx) => (
            <article
              key={service.id}
              className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] hover:-translate-y-[3px] p-6 flex flex-col justify-between gap-5 transition-all duration-200"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
              />

              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-xs text-[var(--accent-text)] border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-[var(--text)] tracking-tight group-hover:text-[var(--accent-text)] transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                  {service.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border)]">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono text-[11px] px-2 py-0.5 border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] group-hover:border-[var(--accent)]/40 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
