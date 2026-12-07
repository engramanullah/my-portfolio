import { skillGroups } from '../data/skills';
import SectionHeader from './SectionHeader';

export default function TechStack() {
  return (
    <section id="stack" className="section-shell">
      <div className="container-grid">
        <SectionHeader
          index="01"
          label="Tech Stack"
          title="Core technologies and tooling"
          description="Production tools across frontend state management, backend services, relational/document databases, and deployment."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] hover:-translate-y-[2px] p-6 transition-all duration-200"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
              />

              <div className="flex items-center justify-between gap-4 pb-3.5 mb-4 border-b border-[var(--border)]">
                <h3 className="text-base font-semibold text-[var(--text)] tracking-tight group-hover:text-[var(--accent-text)] transition-colors">
                  {group.category}
                </h3>
                <span className="font-mono text-xs text-[var(--text-muted)] border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5">
                  {group.items.length}
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-xs px-2.5 py-1 border border-[var(--border)] bg-[var(--bg)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent-text)] transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
