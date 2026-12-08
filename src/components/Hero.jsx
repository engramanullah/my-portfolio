import { FiArrowRight, FiArrowUpRight, FiFileText } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';

export default function Hero() {
  const quickFacts = [
    { label: 'Experience', value: `${profile.experienceDuration} (${profile.company})` },
    { label: 'Location', value: profile.location },
    { label: 'Availability', value: profile.availability },
  ];

  return (
    <section id="home" className="section-shell">
      <div className="container-grid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-3">
              {profile.title} · {profile.specialization}
            </p>

            <div className="inline-flex items-center gap-2.5 border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 mb-5 max-w-full">
              <span className="w-2 h-2 shrink-0 bg-[var(--accent)]" aria-hidden="true" />
              <span className="text-xs text-[var(--text-muted)]">
                {profile.availability} — {profile.careerObjective}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[var(--text)] leading-[1.08]">
              {profile.name}
            </h1>

            <p className="mt-4 text-base sm:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed">
              {profile.heroSummary}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/projects"
                className="min-h-[44px] px-5 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-sm font-medium transition-colors group"
              >
                <span>View Projects</span>
                <FiArrowRight
                  size={15}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>

              <Link
                to="/contact"
                className="min-h-[44px] px-5 inline-flex items-center border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:bg-[var(--surface-hover)] text-[var(--text)] text-sm font-medium transition-colors"
              >
                Contact Me
              </Link>

              <Link
                to="/resume"
                className="min-h-[44px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-[var(--text)] text-sm font-medium transition-colors"
              >
                <FiFileText size={14} aria-hidden="true" />
                <span>View CV</span>
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[36px] hover:text-[var(--accent-text)] transition-colors"
              >
                <span>LinkedIn</span>
                <FiArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={profile.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[36px] hover:text-[var(--accent-text)] transition-colors"
              >
                <span>GitHub</span>
                <FiArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={profile.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 min-h-[36px] hover:text-[var(--accent-text)] transition-colors"
              >
                <span>WhatsApp</span>
                <FiArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Compact square profile photo (eager LCP) */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <div className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] p-1.5 w-full max-w-[230px] sm:max-w-[250px] lg:max-w-[270px] transition-colors duration-200">
              <div className="overflow-hidden border border-[var(--border)] bg-[var(--bg)]">
                <img
                  src={profile.profileImage.src}
                  alt={profile.profileImage.alt}
                  width={profile.profileImage.width}
                  height={profile.profileImage.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="sync"
                  className="w-full aspect-square object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-1.5 px-2 py-1.5 bg-[var(--bg)] border border-[var(--border)] flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
                <span>{profile.company}</span>
                <span className="text-[var(--accent-text)]">{profile.experienceDuration}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bordered facts row */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 border border-[var(--border)] bg-[var(--surface)] divide-y md:divide-y-0 md:divide-x divide-[var(--border)]">
          {quickFacts.map((fact) => (
            <div
              key={fact.label}
              className="p-4 sm:p-5 hover:bg-[var(--surface-hover)] transition-colors"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {fact.label}
              </p>
              <p className="mt-1 text-sm font-medium text-[var(--text)]">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
