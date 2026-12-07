import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import FeaturedProjects from '../components/FeaturedProjects';
import Hero from '../components/Hero';
import SectionHeader from '../components/SectionHeader';
import { services } from '../data/services';
import { usePageMeta } from '../utils/seo';

const directoryCards = [
  {
    index: '01',
    title: 'About & Education',
    detail: 'Background at Hubmicroo, BS Software Engineering progress, and languages.',
    to: '/about',
    cta: 'Open About',
  },
  {
    index: '02',
    title: 'Engineering Process & FAQ',
    detail: '5-stage project workflow, delivery scope, and engagement answers.',
    to: '/services',
    cta: 'Open Services',
  },
  {
    index: '03',
    title: 'Experience & Tech Stack',
    detail: 'Interactive matrix of frontend, backend, database tools, and timeline.',
    to: '/experience',
    cta: 'Open Experience',
  },
  {
    index: '04',
    title: 'Direct Project Inquiry',
    detail: 'Send project requirements, email directly, or message on WhatsApp.',
    to: '/contact',
    cta: 'Open Contact',
  },
];

export default function HomePage() {
  usePageMeta({
    title: 'Aman Ullah | Full Stack Web Developer',
    description:
      'Portfolio of Aman Ullah, Full Stack Web Developer at Hubmicroo building web applications, REST APIs, and role-based systems with React, Laravel, and Node.js.',
    path: '/',
  });

  return (
    <>
      <Hero />
      <FeaturedProjects showViewAll />

      {/* Capabilities Snapshot & Dedicated Page Index */}
      <section className="section-shell border-b-0">
        <div className="container-grid space-y-12">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 border-b border-[var(--border)] pb-6">
              <SectionHeader
                index="02"
                label="Capabilities"
                title="Core full-stack services"
                description="Focused deliverables spanning React interfaces, Laravel portals, REST APIs, and PostgreSQL/MySQL schemas."
                className="mb-0"
              />
              <Link
                to="/services"
                className="group shrink-0 min-h-[40px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:bg-[var(--surface-hover)] text-xs font-mono uppercase tracking-wider text-[var(--text)] transition-colors self-start sm:self-end"
              >
                <span>Process & FAQ</span>
                <FiArrowRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {services.map((service, idx) => (
                <Link
                  key={service.id}
                  to="/services"
                  className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--surface)] hover:bg-[var(--surface-hover)] hover:-translate-y-[3px] p-5 flex flex-col justify-between gap-4 transition-all duration-200"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
                  />
                  <div>
                    <span className="font-mono text-[11px] text-[var(--accent-text)] border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 text-base font-semibold text-[var(--text)] tracking-tight group-hover:text-[var(--accent-text)] transition-colors">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text-muted)] leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border)]">
                    {service.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2 py-0.5 border border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Dedicated Sections Directory */}
          <div className="border border-[var(--border)] bg-[var(--surface)]">
            <div className="px-5 py-3.5 border-b border-[var(--border)] bg-[var(--bg)] flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text)]">
                Portfolio Sections
              </span>
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                Dedicated pages for detailed evaluation
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
              {directoryCards.map((card) => (
                <Link
                  key={card.to}
                  to={card.to}
                  className="group p-5 hover:bg-[var(--surface-hover)] flex flex-col justify-between gap-4 transition-colors"
                >
                  <div>
                    <p className="font-mono text-[11px] text-[var(--accent-text)]">
                      {card.index}
                    </p>
                    <h3 className="mt-1.5 text-sm font-semibold text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-[var(--text-muted)] leading-relaxed">
                      {card.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)]">
                    <span>{card.cta}</span>
                    <FiArrowRight
                      size={12}
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
