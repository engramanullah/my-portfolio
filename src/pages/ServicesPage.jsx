import {
  FiActivity,
  FiArrowRight,
  FiBriefcase,
  FiCheck,
  FiCode,
  FiCpu,
  FiDatabase,
  FiGitBranch,
  FiGlobe,
  FiGrid,
  FiLayers,
  FiLayout,
  FiServer,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Accordion from '../components/ui/Accordion';
import Card from '../components/ui/Card';
import CtaBand from '../components/ui/CtaBand';
import PageHeader from '../components/ui/PageHeader';
import RelatedLinks from '../components/ui/RelatedLinks';
import Section from '../components/ui/Section';
import StickySectionNav from '../components/ui/StickySectionNav';
import Tag from '../components/ui/Tag';
import { faqs } from '../data/faq';
import { serviceDetails } from '../data/serviceDetails';
import {
  collaborationTools,
  deliverablesChecklist,
  engagementModels,
  industries,
  services,
  workProcess,
} from '../data/services';
import { usePageMeta } from '../utils/seo';

const SERVICE_ICONS = {
  layers: FiLayers,
  globe: FiGlobe,
  server: FiServer,
  layout: FiLayout,
  cpu: FiCpu,
  gitBranch: FiGitBranch,
  grid: FiGrid,
  database: FiDatabase,
  activity: FiActivity,
  briefcase: FiBriefcase,
  code: FiCode,
};

const sectionNavItems = [
  { id: 'overview', label: 'Overview' },
  { id: 'details', label: 'Service Details' },
  { id: 'industries', label: 'Industries' },
  { id: 'engagement', label: 'Engagement' },
  { id: 'process', label: 'Process' },
  { id: 'deliverables', label: 'Deliverables' },
  { id: 'collaboration', label: 'Collaboration' },
  { id: 'faq', label: 'FAQ' },
];

export default function ServicesPage() {
  usePageMeta('/services');

  const visibleServices = services
    .filter((service) => service.visible !== false)
    .sort((a, b) => (a.displayOrder || 0) - (b.displayOrder || 0));

  const scrollToDetail = (serviceId) => {
    const target = document.getElementById(`service-${serviceId}`);
    if (!target) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    target.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      <PageHeader
        index="02"
        label="Services"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
        title="Full-stack engineering & backend architecture services"
        description="Twelve focused services covering Laravel/PHP, React.js, Node.js APIs, admin dashboards, databases, and AI-enabled web applications."
        facts={[
          { label: 'Core Services', value: `${visibleServices.length} Areas` },
          { label: 'Domains Built', value: `${industries.length} Sectors` },
          { label: 'Delivery Model', value: `${workProcess.length} Stages` },
        ]}
      />

      <StickySectionNav items={sectionNavItems} />

      {/* 1. Services overview */}
      <Section
        id="overview"
        variant="bg"
        index="01"
        label="Services Overview"
        title="Twelve technical & solution capabilities"
        description="Select any card below to inspect exact scope, deliverables, and related implementation work."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {visibleServices.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName] || FiLayers;
            const orderLabel = String(service.displayOrder || idx + 1).padStart(2, '0');
            return (
              <Card key={service.id} className="p-6 flex flex-col justify-between gap-5">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[var(--accent-text)] border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5">
                        {orderLabel}
                      </span>
                      <span className="w-7 h-7 border border-[var(--border)] bg-[var(--bg)] inline-flex items-center justify-center text-[var(--accent-text)]">
                        <Icon size={14} aria-hidden="true" />
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => scrollToDetail(service.id)}
                      className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors cursor-pointer"
                    >
                      Inspect Spec
                    </button>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[var(--text)] tracking-tight">
                    <button
                      type="button"
                      onClick={() => scrollToDetail(service.id)}
                      className="text-left hover:text-[var(--accent-text)] transition-colors cursor-pointer"
                    >
                      {service.title}
                    </button>
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[var(--border)]">
                  {service.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* 2. Service detail blocks */}
      <Section
        id="details"
        variant="surface"
        index="02"
        label="Service Specifications"
        title="What each service covers in practice"
        description="Clear boundaries across architecture, implementation, client deliverables, and live portfolio references."
        className="defer-render"
      >
        <div className="space-y-6">
          {visibleServices.map((service, idx) => {
            const reverseDesktop = idx % 2 === 1;
            const Icon = SERVICE_ICONS[service.iconName] || FiLayers;
            const orderLabel = String(service.displayOrder || idx + 1).padStart(2, '0');
            return (
              <article
                key={service.id}
                id={`service-${service.id}`}
                className="scroll-mt-32 border border-[var(--border)] bg-[var(--bg)] grid grid-cols-1 lg:grid-cols-12"
              >
                <div
                  className={`lg:col-span-5 p-6 sm:p-7 border-b lg:border-b-0 border-[var(--border)] flex flex-col justify-between gap-6 bg-[var(--surface)]/60 ${
                    reverseDesktop
                      ? 'lg:order-2 lg:border-l'
                      : 'lg:border-r'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs text-[var(--accent-text)] border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 inline-flex items-center gap-1.5">
                        <Icon size={13} aria-hidden="true" />
                        <span>Service {orderLabel}</span>
                      </span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-[var(--text)] tracking-tight">
                      {service.title}
                    </h3>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1">
                        What it is
                      </p>
                      <p className="text-sm text-[var(--text)] leading-relaxed">
                        {service.whatItIs}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-1">
                        Who it is for
                      </p>
                      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                        {service.whoItIsFor}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {service.tags.map((tech) => (
                        <Tag key={tech} tone="surface">
                          {tech}
                        </Tag>
                      ))}
                    </div>
                    {service.relatedProjectSlug ? (
                      <Link
                        to={`/projects/${service.relatedProjectSlug}`}
                        className="min-h-[40px] px-3.5 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-mono uppercase tracking-wider text-[var(--text)] hover:text-[var(--accent-text)] transition-colors"
                      >
                        <span>Related Project: {service.relatedProjectTitle}</span>
                        <FiArrowRight size={13} aria-hidden="true" />
                      </Link>
                    ) : (
                      <Link
                        to="/contact"
                        className="min-h-[40px] px-3.5 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-mono uppercase tracking-wider text-[var(--text)] hover:text-[var(--accent-text)] transition-colors"
                      >
                        <span>Discuss Scope</span>
                        <FiArrowRight size={13} aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                </div>

                <div
                  className={`lg:col-span-7 p-6 sm:p-7 grid grid-cols-1 md:grid-cols-2 gap-6 ${
                    reverseDesktop ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-3">
                      What is included
                    </h4>
                    <ul className="space-y-2.5 text-sm text-[var(--text)]">
                      {service.included.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span className="font-mono text-[var(--accent-text)] mt-0.5">-</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-3">
                      Typical deliverables
                    </h4>
                    <ul className="space-y-2.5 text-sm text-[var(--text-muted)]">
                      {service.deliverables.map((deliv) => (
                        <li key={deliv} className="flex items-start gap-2.5">
                          <FiCheck
                            size={14}
                            aria-hidden="true"
                            className="shrink-0 mt-1 text-[var(--accent-text)]"
                          />
                          <span>{deliv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {serviceDetails[service.id] ? (
                    <div className="md:col-span-2 pt-5 border-t border-[var(--border)]">
                      <h4 className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)] mb-3">
                        How this service is delivered
                      </h4>
                      <div className="space-y-3">
                        {serviceDetails[service.id].map((paragraph) => (
                          <p
                            key={paragraph.slice(0, 40)}
                            className="text-sm text-[var(--text-muted)] leading-relaxed"
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      {/* 3. Industries and use cases */}
      <Section
        id="industries"
        variant="bg"
        index="03"
        label="Industries & Use Cases"
        title="Domains backed by shipped applications"
        description="Every domain listed below links directly to a real project case study built in that sector."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[var(--border)] bg-[var(--border)] gap-px">
          {industries.map((item) => (
            <Link
              key={item.id}
              to={`/projects/${item.projectSlug}`}
              className="group bg-[var(--surface)] hover:bg-[var(--surface-hover)] p-6 flex flex-col justify-between gap-4 transition-colors"
            >
              <div>
                <h3 className="text-base font-semibold text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors">
                  {item.domain}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-text)]">
                <span>View {item.projectTitle}</span>
                <FiArrowRight
                  size={13}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      {/* 4. Engagement models */}
      <Section
        id="engagement"
        variant="surface"
        index="04"
        label="Engagement Models"
        title="How we can structure work together"
        description="Pricing rates are scoped honestly per requirements without fixed artificial tiers."
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 border border-[var(--border)] bg-[var(--border)] gap-px">
          {engagementModels.map((model) => (
            <div
              key={model.id}
              className="bg-[var(--bg)] p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[var(--text)]">
                  {model.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {model.summary}
                </p>
                <ul className="space-y-2 text-sm text-[var(--text)] border-t border-[var(--border)] pt-4">
                  {model.howItWorks.map((step) => (
                    <li key={step} className="flex items-start gap-2">
                      <span className="font-mono text-[var(--accent-text)] mt-0.5">-</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3 pt-4 border-t border-[var(--border)]">
                <p className="text-xs text-[var(--text-muted)]">
                  <span className="font-mono uppercase text-[var(--text)]">Best for: </span>
                  {model.bestFor}
                </p>
                <div className="border border-[var(--border)] bg-[var(--surface)] px-3 py-2 font-mono text-xs text-[var(--accent-text)]">
                  {model.pricing}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. Delivery process */}
      <Section
        id="process"
        variant="bg"
        index="05"
        label="Delivery Process"
        title="How projects move from specification to production"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {workProcess.map((item) => (
            <Card key={item.step} className="p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[var(--accent-text)] mb-2.5">
                  {item.step}
                </p>
                <h3 className="text-base font-semibold text-[var(--text)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--border)]">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Client Receives
                </p>
                <p className="mt-1 text-xs text-[var(--text)] leading-relaxed">
                  {item.clientReceives}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      {/* 6. What you receive */}
      <Section
        id="deliverables"
        variant="surface"
        index="06"
        label="Handover Checklist"
        title="What you receive upon delivery"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[var(--border)] bg-[var(--border)] gap-px">
          {deliverablesChecklist.map((item) => (
            <div key={item.title} className="bg-[var(--bg)] p-6 space-y-2">
              <div className="flex items-center gap-2 text-[var(--accent-text)] font-mono text-xs uppercase tracking-wider">
                <FiCheck size={14} aria-hidden="true" />
                <span>Verified Deliverable</span>
              </div>
              <h3 className="text-base font-semibold text-[var(--text)]">{item.title}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 7. Tools and collaboration */}
      <Section
        id="collaboration"
        variant="bg"
        index="07"
        label="Collaboration & Tooling"
        title="How work and technical documentation stay transparent"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {collaborationTools.map((item) => (
            <Card key={item.tool} interactive={false} className="p-5 space-y-2">
              <h3 className="text-base font-semibold text-[var(--text)]">{item.tool}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.role}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 8. FAQ */}
      <Section
        id="faq"
        variant="surface"
        index="08"
        label="FAQ"
        title="Common questions before starting a project"
      >
        <Accordion items={faqs} prefix="services-faq" />
      </Section>

      <CtaBand
        index="Start a Scope"
        title="Need a structured web application or REST API?"
        description="Send your project requirements through the guided scoping form or reach out directly via email or WhatsApp."
      />

      <RelatedLinks
        links={[
          {
            label: '03 / Projects',
            title: 'Inspect Live & Repository Work',
            description: 'See how these services translate into shipped healthcare, workforce, e-commerce, and Laravel apps.',
            to: '/projects',
          },
          {
            label: '04 / Experience',
            title: 'Engineering Track Record',
            description: 'Review Hubmicroo responsibilities, skills-in-practice matrix, and printable CV.',
            to: '/experience',
          },
          {
            label: '05 / Contact',
            title: 'Scope Your Project',
            description: 'Use the multi-step project intake wizard or quick direct message channels.',
            to: '/contact',
          },
        ]}
      />
    </>
  );
}
