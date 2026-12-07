import { workProcess } from '../data/services';
import SectionHeader from './SectionHeader';

export default function WorkProcess() {
  return (
    <section id="process" className="section-shell">
      <div className="container-grid">
        <SectionHeader
          index="02"
          label="Work Process"
          title="How projects move from specification to production"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {workProcess.map((item) => (
            <div
              key={item.step}
              className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] hover:-translate-y-[3px] p-5 flex flex-col justify-between gap-4 transition-all duration-200"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
              />
              <div>
                <p className="font-mono text-xs text-[var(--accent-text)] mb-2.5">
                  {item.step}
                </p>
                <h3 className="text-base font-semibold text-[var(--text)] tracking-tight group-hover:text-[var(--accent-text)] transition-colors">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
