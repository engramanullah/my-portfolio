import { FiArrowUpRight } from 'react-icons/fi';
import {
  MotionFade,
  PageMotion,
} from '../components/ui/MotionWrapper';
import Card from '../components/ui/Card';
import CtaBand from '../components/ui/CtaBand';
import PageHeader from '../components/ui/PageHeader';
import RelatedLinks from '../components/ui/RelatedLinks';
import Section from '../components/ui/Section';
import StickySectionNav from '../components/ui/StickySectionNav';
import Timeline from '../components/ui/Timeline';
import { aboutContent } from '../data/about';
import { timelineItems } from '../data/experience';
import { profile } from '../data/profile';
import { usePageMeta } from '../utils/seo';

const sectionNavItems = [
  { id: 'intro', label: 'Intro' },
  { id: 'glance', label: 'At a Glance' },
  { id: 'principles', label: 'Principles' },
  { id: 'approach', label: 'Approach' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'education', label: 'Education' },
  { id: 'languages', label: 'Languages' },
  { id: 'beyond-code', label: 'Beyond Code' },
];

export default function AboutPage() {
  usePageMeta({
    title: 'About',
    description:
      'About Aman Ullah, Full Stack Web Developer at Hubmicroo — engineering principles, workflow, Laravel vs Node.js philosophy, education at IUB RYK, and Devicon certification.',
    path: '/about',
  });

  const glanceFacts = [
    { label: 'Current Role', value: `${profile.title} at ${profile.company}` },
    { label: 'Experience', value: profile.experienceDuration },
    { label: 'Location', value: profile.location },
    {
      label: 'Education',
      value: 'BS Software Engineering — Islamia University of Bahawalpur (RYK) Campus, In Progress',
    },
    {
      label: 'Certification',
      value: 'Full Stack Web Developer — Devicon Software House',
    },
    {
      label: 'Languages',
      value: profile.languages.map((l) => l.name).join(', '),
    },
    { label: 'Availability', value: profile.availability },
  ];

  const academicAndTraining = timelineItems.filter((item) => item.type !== 'Work');

  return (
    <PageMotion>
      <PageHeader
        index="01"
        label="About"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'About' },
        ]}
        title="Software engineer focused on predictable full-stack systems"
        description="Building operational web applications, documented REST APIs, and role-based dashboards with React, Laravel, and Node.js."
        facts={[
          { label: 'Company', value: profile.company },
          { label: 'Experience', value: profile.experienceDuration },
          { label: 'Location', value: 'Rahim Yar Khan, PK' },
        ]}
      />

      <StickySectionNav items={sectionNavItems} />

      {/* 1. Introduction */}
      <Section id="intro" variant="bg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <MotionFade className="lg:col-span-4">
            <div className="border border-[var(--border)] bg-[var(--surface)] p-2 max-w-[300px]">
              <div className="border border-[var(--border)] bg-[var(--bg)] overflow-hidden">
                <img
                  src={profile.profileImage.src}
                  alt={profile.profileImage.alt}
                  width={profile.profileImage.width}
                  height={profile.profileImage.height}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full aspect-square object-cover object-top"
                />
              </div>
              <div className="mt-2 px-3 py-2 border border-[var(--border)] bg-[var(--bg)] space-y-1">
                <p className="text-sm font-semibold text-[var(--text)]">{profile.name}</p>
                <p className="font-mono text-[11px] text-[var(--accent-text)]">
                  {profile.title} · {profile.company}
                </p>
              </div>
            </div>
          </MotionFade>

          <MotionFade delay={0.05} className="lg:col-span-8 space-y-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2">
                01 / Introduction
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)]">
                {aboutContent.introHeading}
              </h2>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
              {aboutContent.introParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
            </div>
          </MotionFade>
        </div>
      </Section>

      {/* 2. At a glance */}
      <Section
        id="glance"
        variant="surface"
        index="02"
        label="At a Glance"
        title="Key profile facts"
        description="Summary of current employment, academic status, certification, and working location."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--border)] bg-[var(--border)] gap-px">
          {glanceFacts.map((item) => (
            <div
              key={item.label}
              className={`bg-[var(--bg)] p-5 hover:bg-[var(--surface-hover)] transition-colors ${
                item.label === 'Availability' ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {item.label}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[var(--text)] leading-relaxed">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 3. How I work */}
      <Section
        id="principles"
        variant="bg"
        index="03"
        label="How I Work"
        title="Engineering principles applied across projects"
        description="Practical habits that keep multi-role applications secure, maintainable, and straightforward to evolve."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {aboutContent.principles.map((item, idx) => (
            <Card key={item.id} className="p-6 flex flex-col gap-3">
              <span className="font-mono text-xs text-[var(--accent-text)] border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 self-start">
                0{idx + 1}
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-[var(--text)]">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 4. Engineering approach */}
      <Section
        id="approach"
        variant="surface"
        index="04"
        label="Engineering Approach"
        title="Five steps from requirements to production handover"
        description="Structured delivery sequence pairing technical clarity with concrete outputs at each stage."
      >
        <div className="grid grid-cols-1 md:grid-cols-5 border border-[var(--border)] bg-[var(--border)] gap-px">
          {aboutContent.approachSteps.map((step) => (
            <div
              key={step.step}
              className="bg-[var(--bg)] p-5 flex flex-col justify-between gap-5 hover:bg-[var(--surface-hover)] transition-colors"
            >
              <div>
                <p className="font-mono text-xs text-[var(--accent-text)] mb-2">
                  {step.step}
                </p>
                <h3 className="text-base font-semibold text-[var(--text)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                  {step.description}
                </p>
              </div>
              <div className="pt-3 border-t border-[var(--border)]">
                <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Client Receives
                </p>
                <p className="mt-1 text-xs text-[var(--text)] leading-relaxed">
                  {step.clientReceives}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. Technology philosophy */}
      <Section
        id="philosophy"
        variant="bg"
        index="05"
        label="Technology Philosophy"
        title="Choosing between Laravel and Node.js ecosystems"
        description="Selecting backend conventions and relational tooling based on workflow complexity and long-term maintenance."
      >
        <div className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {aboutContent.philosophy.paragraphs.map((text, idx) => (
              <div
                key={text.slice(0, 24)}
                className="border border-[var(--border)] bg-[var(--surface)] p-5 text-sm text-[var(--text-muted)] leading-relaxed"
              >
                <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent-text)] mb-2">
                  0{idx + 1} / Context
                </p>
                <p>{text}</p>
              </div>
            ))}
          </div>

          <div className="border border-[var(--border)] bg-[var(--surface)] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--bg)]">
                  <th className="p-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Decision Axis
                  </th>
                  <th className="p-4 font-mono text-xs uppercase tracking-wider text-[var(--accent-text)]">
                    Laravel + MySQL
                  </th>
                  <th className="p-4 font-mono text-xs uppercase tracking-wider text-[var(--accent-text)]">
                    Node.js / Express + React
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-sm">
                {aboutContent.philosophy.comparisonTable.map((row) => (
                  <tr key={row.dimension} className="hover:bg-[var(--surface-hover)] transition-colors">
                    <td className="p-4 font-medium text-[var(--text)]">{row.dimension}</td>
                    <td className="p-4 text-[var(--text-muted)]">{row.laravel}</td>
                    <td className="p-4 text-[var(--text-muted)]">{row.node}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Section>

      {/* 6. Education and training */}
      <Section
        id="education"
        variant="surface"
        index="06"
        label="Education & Training"
        title="Academic progression and practical certification"
        description="University coursework in Software Engineering alongside structured full-stack development training. Unconfirmed dates remain flagged with TODO."
      >
        <Timeline items={academicAndTraining} />
      </Section>

      {/* 7. Languages */}
      <Section
        id="languages"
        variant="bg"
        index="07"
        label="Languages"
        title="Spoken and written languages"
        description="Proficiency labels are intentionally marked TODO unless explicitly verified."
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[var(--border)] bg-[var(--border)] gap-px">
          {profile.languages.map((lang) => (
            <div
              key={lang.name}
              className="bg-[var(--surface)] p-5 hover:bg-[var(--surface-hover)] transition-colors"
            >
              <p className="text-base font-semibold text-[var(--text)]">{lang.name}</p>
              <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                {lang.level}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 8. Beyond code */}
      <Section
        id="beyond-code"
        variant="surface"
        index="08"
        label="Beyond Code"
        title="Continuous study and community sharing"
      >
        <div className="space-y-6">
          <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-3xl">
            {aboutContent.beyondCode.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {aboutContent.beyondCode.items.map((item) => (
              <div
                key={item.label}
                className="border border-[var(--border)] bg-[var(--bg)] p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="text-base font-semibold text-[var(--text)]">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                    {item.detail}
                  </p>
                </div>

                {item.linkHref ? (
                  <a
                    href={item.linkHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[var(--accent-text)] hover:underline"
                  >
                    <span>{item.linkLabel}</span>
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </a>
                ) : item.statusNote ? (
                  <p className="font-mono text-[11px] text-[var(--text-muted)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1.5">
                    {item.statusNote}
                  </p>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <CtaBand
        index="Work Together"
        title="Looking for a developer with solid architecture and communication discipline?"
        description="Explore my services, browse full-stack case studies, or start a conversation directly."
      />

      <RelatedLinks
        links={[
          {
            label: '02 / Services',
            title: 'Capabilities & Deliverables',
            description: 'Inspect how full-stack apps, REST APIs, Laravel portals, and RBAC systems are scoped and delivered.',
            to: '/services',
          },
          {
            label: '03 / Projects',
            title: 'Project Archive & Case Studies',
            description: 'Browse all 12 projects across healthcare, logistics, workforce, e-commerce, and Laravel.',
            to: '/projects',
          },
          {
            label: '04 / Experience',
            title: 'Experience & Tech Stack',
            description: 'Review Hubmicroo responsibilities, skills-in-practice matrix, and printable CV.',
            to: '/experience',
          },
        ]}
      />
    </PageMotion>
  );
}
