import { certifications } from '../data/experience';
import SectionHeader from './SectionHeader';

export default function Certification() {
  return (
    <section id="certification" className="section-shell">
      <div className="container-grid">
        <SectionHeader
          index="03"
          label="Certification"
          title="Verified training credentials"
        />

        <div className="grid grid-cols-1 gap-4">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] hover:-translate-y-[2px] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 transition-all duration-200"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
              />
              <div className="space-y-2 max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-text)]">
                  {cert.issuer}
                </p>
                <h3 className="text-lg sm:text-xl font-semibold text-[var(--text)] tracking-tight">
                  {cert.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {cert.summary}
                </p>
              </div>
              <div className="shrink-0">
                <span className="inline-block font-mono text-xs text-[var(--text-muted)] border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                  {cert.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
