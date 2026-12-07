import { profile } from '../data/profile';
import SectionHeader from './SectionHeader';

export default function About() {
  return (
    <section id="about" className="section-shell">
      <div className="container-grid">
        <SectionHeader
          index="01"
          label="About"
          title="Engineering web systems built for day-to-day operations"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6">
            <p className="text-base text-[var(--text-muted)] leading-relaxed">
              {profile.aboutParagraph}
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 border border-[var(--border)] bg-[var(--border)] gap-px">
            {profile.aboutFacts.map((item) => (
              <div
                key={item.label}
                className="group relative bg-[var(--surface)] hover:bg-[var(--surface-hover)] p-5 transition-colors duration-200"
              >
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                />
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  {item.label}
                </p>
                <p className="mt-1.5 text-sm font-medium text-[var(--text)] leading-relaxed">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 border border-[var(--border)] bg-[var(--surface)]">
          <div className="px-5 py-3 border-b border-[var(--border)] bg-[var(--bg)] flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
              Language Proficiency
            </span>
            <span className="font-mono text-[11px] text-[var(--accent-text)]">
              {profile.languages.length} Languages
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
            {profile.languages.map((lang) => (
              <div
                key={lang.name}
                className="p-4 hover:bg-[var(--surface-hover)] transition-colors"
              >
                <p className="text-sm font-semibold text-[var(--text)]">{lang.name}</p>
                <p className="mt-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                  {lang.level}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
