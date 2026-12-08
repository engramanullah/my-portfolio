import { FiArrowRight, FiAward, FiDownload, FiFileText, FiPrinter } from 'react-icons/fi';
import { Link, useNavigate } from 'react-router-dom';
import Card from '../components/ui/Card';
import CtaBand from '../components/ui/CtaBand';
import { PageMotion } from '../components/ui/MotionWrapper';
import PageHeader from '../components/ui/PageHeader';
import RelatedLinks from '../components/ui/RelatedLinks';
import Section from '../components/ui/Section';
import StickySectionNav from '../components/ui/StickySectionNav';
import Tag from '../components/ui/Tag';
import Timeline from '../components/ui/Timeline';
import {
  careerSummary,
  certifications,
  ownershipAreas,
  skillsInPractice,
  timelineItems,
  workingStyle,
} from '../data/experience';
import { profile } from '../data/profile';
import { skillGroups } from '../data/skills';
import { usePageMeta } from '../utils/seo';

const sectionNavItems = [
  { id: 'summary', label: 'Summary' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'ownership', label: 'Ownership' },
  { id: 'skills-matrix', label: 'Skills Matrix' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  { id: 'style', label: 'Working Style' },
  { id: 'resume', label: 'Resume' },
];

export default function ExperiencePage() {
  usePageMeta('/experience');

  const navigate = useNavigate();
  const educationOnly = timelineItems.filter((item) => item.type === 'Education');

  return (
    <PageMotion>
      <PageHeader
        index="04"
        label="Experience"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Experience' },
        ]}
        title="Full-stack delivery experience & skills in practice"
        description="Real role responsibilities at Hubmicroo, software engineering training, academic timeline, and applied stack experience."
        facts={[
          { label: 'Current Company', value: careerSummary.company },
          { label: 'Duration', value: profile.experienceDuration },
          { label: 'Project Domains', value: `${careerSummary.areasOfWork.length} Areas` },
        ]}
      />

      <StickySectionNav items={sectionNavItems} />

      {/* 1. Career summary */}
      <Section
        id="summary"
        variant="bg"
        index="01"
        label="Career Summary"
        title={`${careerSummary.role} at ${careerSummary.company}`}
        description={careerSummary.duration}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 border border-[var(--border)] bg-[var(--surface)] p-6 space-y-4">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-text)]">
              Role Context
            </p>
            <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed">
              {careerSummary.overview}
            </p>
            <div className="pt-3 border-t border-[var(--border)] font-mono text-xs text-[var(--text-muted)]">
              Period at Hubmicroo: {timelineItems[0]?.period}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 border border-[var(--border)] bg-[var(--border)] gap-px">
            {careerSummary.areasOfWork.map((area, idx) => (
              <Link
                key={area.domain}
                to={`/projects/${area.projectSlug}`}
                className="group bg-[var(--surface)] hover:bg-[var(--surface-hover)] p-4 flex items-center justify-between gap-3 transition-colors"
              >
                <div>
                  <span className="font-mono text-[10px] text-[var(--accent-text)]">
                    0{idx + 1}
                  </span>
                  <p className="text-sm font-medium text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors">
                    {area.domain}
                  </p>
                </div>
                <FiArrowRight
                  size={14}
                  aria-hidden="true"
                  className="shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-text)] transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* 2. Animated Experience Timeline */}
      <Section
        id="timeline"
        variant="surface"
        index="02"
        label="Career & Academic Timeline"
        title="Chronological milestones, responsibilities, & linked builds"
        description="Unconfirmed dates stay marked with TODO so no timeline figures are fabricated."
      >
        <Timeline items={timelineItems} />
      </Section>

      {/* 3. Responsibilities & Ownership */}
      <Section
        id="ownership"
        variant="bg"
        index="03"
        label="Responsibilities & Ownership"
        title="What I own inside engineering delivery"
        description="Core responsibilities handled directly across application builds without inflated percentage claims."
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ownershipAreas.map((area, idx) => (
            <Card key={area.id} className="p-6 space-y-3">
              <span className="font-mono text-xs text-[var(--accent-text)] border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 inline-block">
                0{idx + 1}
              </span>
              <h3 className="text-base sm:text-lg font-semibold text-[var(--text)]">
                {area.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {area.description}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 4. Skills in Practice Matrix (No percentage bars) */}
      <Section
        id="skills-matrix"
        variant="surface"
        index="04"
        label="Skills in Practice"
        title="Technologies mapped directly to shipped projects"
        description="Every tool listed is paired with real application areas rather than arbitrary proficiency percentages."
      >
        <div className="space-y-8">
          <div className="border border-[var(--border)] bg-[var(--bg)] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-[var(--border)] bg-[var(--surface)]">
                  <th className="p-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Technology
                  </th>
                  <th className="p-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Layer
                  </th>
                  <th className="p-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Applied Responsibility
                  </th>
                  <th className="p-4 font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    Projects
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)] text-sm">
                {skillsInPractice.map((row) => (
                  <tr
                    key={row.technology}
                    className="hover:bg-[var(--surface-hover)] transition-colors"
                  >
                    <td className="p-4 font-medium text-[var(--text)]">
                      {row.technology}
                    </td>
                    <td className="p-4">
                      <Tag tone="surface">{row.category}</Tag>
                    </td>
                    <td className="p-4 text-[var(--text-muted)] leading-relaxed">
                      {row.usedFor}
                    </td>
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1.5">
                        {row.projects.map((p) => (
                          <Link
                            key={p.slug}
                            to={`/projects/${p.slug}`}
                            className="font-mono text-[11px] px-2 py-0.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--accent-text)] transition-colors"
                          >
                            {p.title}
                          </Link>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {skillGroups.map((group) => (
              <div
                key={group.category}
                className="border border-[var(--border)] bg-[var(--bg)] p-5 space-y-3"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
                  <h3 className="text-sm font-semibold text-[var(--text)]">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {group.items.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <Tag key={item} tone="surface">
                      {item}
                    </Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 5. Certifications & Training */}
      <Section
        id="certifications"
        variant="bg"
        index="05"
        label="Certifications & Training"
        title="Formal technical & digital marketing credentials"
      >
        <div className="grid grid-cols-1 gap-4">
          {certifications.map((cert) => (
            <div
              key={cert.id || cert.title}
              className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 flex flex-col md:flex-row md:items-start justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-text)]">
                  <FiAward size={14} aria-hidden="true" />
                  <span>{cert.issuer} · {cert.type}</span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-[var(--text)]">
                  {cert.title}
                </h3>
                <p className="text-sm text-[var(--text-muted)] max-w-2xl leading-relaxed">
                  {cert.summary}
                </p>

                {cert.certificateAvailable && cert.assetUrl ? (
                  <div className="pt-3">
                    <a
                      href={cert.assetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] px-3.5 py-2 font-mono text-xs text-[var(--accent-text)] transition-colors"
                    >
                      <span>View Certificate</span>
                    </a>
                  </div>
                ) : cert.certificateAvailable ? (
                  <p className="font-mono text-[11px] text-[var(--accent-text)] border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 inline-block mt-1">
                    Certificate available — TODO: Add scanned certificate image path in src/data/experience.js
                  </p>
                ) : (
                  <p className="font-mono text-[11px] text-[var(--text-muted)] pt-1">
                    Program completion record (no separate certificate file claimed or uploaded).
                  </p>
                )}
              </div>

              <div className="shrink-0 flex flex-col items-start md:items-end gap-2">
                <span className="font-mono text-xs border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-[var(--text-muted)] inline-block">
                  {cert.date}
                </span>
                {cert.duration ? (
                  <span className="font-mono text-[11px] text-[var(--accent-text)]">
                    Duration: {cert.duration}
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 6. Education */}
      <Section
        id="education"
        variant="surface"
        index="06"
        label="Education"
        title="Academic background"
      >
        <div className="grid grid-cols-1 lg:grid-cols-3 border border-[var(--border)] bg-[var(--border)] gap-px">
          {educationOnly.map((edu) => (
            <div key={edu.id} className="bg-[var(--bg)] p-6 space-y-3">
              <p className="font-mono text-xs text-[var(--accent-text)]">
                {edu.period}
              </p>
              <h3 className="text-base sm:text-lg font-semibold text-[var(--text)]">
                {edu.role}
              </h3>
              <p className="text-sm font-medium text-[var(--text)]">
                {edu.organization}
              </p>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {edu.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 7. Working Style */}
      <Section
        id="style"
        variant="bg"
        index="07"
        label="Working Style"
        title="How I operate with engineering & product teams"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {workingStyle.map((item) => (
            <Card key={item.title} interactive={false} className="p-6 space-y-2">
              <h3 className="text-base sm:text-lg font-semibold text-[var(--text)]">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {item.detail}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 8. Resume Preview & Print/PDF */}
      <Section
        id="resume"
        variant="surface"
        index="08"
        label="Resume / CV"
        title="Structured one-column CV ready for recruiter review"
      >
        <div className="border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-text)]">
              ATS-Friendly A4 Print Format
            </p>
            <h3 className="text-xl font-semibold text-[var(--text)]">
              {profile.name} — {profile.title} ({profile.company})
            </h3>
            <p className="text-sm text-[var(--text-muted)] leading-relaxed">
              {profile.resume.summary}
            </p>
            {!profile.resume.hasPdfFile ? (
              <p className="font-mono text-[11px] text-[var(--text-muted)]">
                Direct static `/resume.pdf` file not uploaded yet (TODO). Use Print / Save PDF on the interactive CV view to export a clean PDF.
              </p>
            ) : null}
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:flex-col gap-3 lg:items-stretch">
            <button
              type="button"
              onClick={() => navigate('/resume?print=1')}
              className="min-h-[44px] px-4 inline-flex items-center justify-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer"
            >
              <FiPrinter size={14} aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <Link
              to="/resume"
              className="min-h-[44px] px-4 inline-flex items-center justify-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium uppercase tracking-wider transition-colors"
            >
              <FiFileText size={14} aria-hidden="true" />
              <span>Open Full /resume</span>
            </Link>

            {profile.resume.hasPdfFile ? (
              <a
                href={profile.resume.pdfPath}
                download={profile.resume.downloadName || 'Aman-Ullah-Full-Stack-Developer-Resume.pdf'}
                className="min-h-[44px] px-4 inline-flex items-center justify-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text)] text-xs font-medium uppercase tracking-wider transition-colors"
              >
                <FiDownload size={14} aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            ) : null}
          </div>
        </div>
      </Section>

      <CtaBand />

      <RelatedLinks
        links={[
          {
            label: '03 / Projects',
            title: 'Full-Stack Project Archive',
            description: 'Inspect how this experience translates into live modules and codebases.',
            to: '/projects',
          },
          {
            label: '01 / About',
            title: 'Engineering Philosophy',
            description: 'Read about how I choose stacks and organize development milestones.',
            to: '/about',
          },
          {
            label: '05 / Contact',
            title: 'Start a Conversation',
            description: 'Use the project planner or direct email and WhatsApp channels.',
            to: '/contact',
          },
        ]}
      />
    </PageMotion>
  );
}
