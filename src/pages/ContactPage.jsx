import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiCopy,
  FiGithub,
  FiMail,
  FiMapPin,
} from 'react-icons/fi';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from 'react-icons/fa';
import Accordion from '../components/ui/Accordion';
import Card from '../components/ui/Card';
import { PageMotion } from '../components/ui/MotionWrapper';
import PageHeader from '../components/ui/PageHeader';
import RelatedLinks from '../components/ui/RelatedLinks';
import Section from '../components/ui/Section';
import StickySectionNav from '../components/ui/StickySectionNav';
import { contactData } from '../data/contact';
import { faqs } from '../data/faq';
import { profile } from '../data/profile';
import { usePageMeta } from '../utils/seo';

const sectionNavItems = [
  { id: 'channels', label: 'Channels' },
  { id: 'project-planner', label: 'Start a Project' },
  { id: 'quick-message', label: 'Quick Message' },
  { id: 'next-steps', label: 'Next Steps' },
  { id: 'availability', label: 'Availability' },
  { id: 'checklist', label: 'Checklist' },
  { id: 'faq', label: 'FAQ' },
  { id: 'socials', label: 'Socials' },
];

const SOCIAL_ICON_MAP = {
  github: FiGithub,
  linkedin: FaLinkedinIn,
  facebook: FaFacebookF,
  instagram: FaInstagram,
  youtube: FaYoutube,
  tiktok: FaTiktok,
};

function formatPakistanTime() {
  try {
    return new Intl.DateTimeFormat('en-US', {
      timeZone: profile.timezone.iana,
      weekday: 'short',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date());
  } catch {
    return 'PKT (UTC+5)';
  }
}

async function submitInquiry(payload, mailtoUrl, whatsappUrl) {
  const formspreeId = (import.meta.env.VITE_FORMSPREE_ID || '').trim();
  if (!formspreeId) {
    return {
      status: 'success',
      message: `Your inquiry has been prepared for ${profile.contact.email}. Use the Email Draft or WhatsApp dispatch buttons below to send directly.`,
      mailtoUrl,
      whatsappUrl,
    };
  }

  try {
    const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const apiMsg =
        Array.isArray(data?.errors) && data.errors.length > 0
          ? data.errors.map((e) => e.message).join(', ')
          : 'Unable to send message right now.';
      throw new Error(apiMsg);
    }

    return {
      status: 'success',
      message: 'Message submitted successfully. I will reply as soon as possible.',
      mailtoUrl: '',
      whatsappUrl: '',
    };
  } catch (error) {
    return {
      status: 'error',
      message:
        error instanceof Error && error.message
          ? `${error.message} Use the direct email or WhatsApp action below instead.`
          : 'Submission failed. Use the direct email or WhatsApp action below instead.',
      mailtoUrl,
      whatsappUrl,
    };
  }
}

function DispatchConfirmation({ state }) {
  if (state.status === 'idle') return null;
  return (
    <div
      role={state.status === 'error' ? 'alert' : 'status'}
      aria-live="polite"
      className={`p-4 border text-sm leading-relaxed space-y-3 ${
        state.status === 'success'
          ? 'border-[var(--accent)] bg-[var(--bg)] text-[var(--text)]'
          : 'border-red-500/60 bg-red-500/10 text-[var(--text)]'
      }`}
    >
      <p>{state.message}</p>
      {state.mailtoUrl || state.whatsappUrl ? (
        <div className="flex flex-wrap gap-2">
          {state.mailtoUrl ? (
            <a
              href={state.mailtoUrl}
              className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text)]"
            >
              <FiMail size={13} aria-hidden="true" />
              <span>Open Email Draft</span>
            </a>
          ) : null}
          {state.whatsappUrl ? (
            <a
              href={state.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium"
            >
              <FaWhatsapp size={13} aria-hidden="true" />
              <span>Send via WhatsApp</span>
            </a>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default function ContactPage() {
  usePageMeta({
    title: 'Contact',
    description:
      'Contact Aman Ullah for Full Stack Web Development, REST APIs, or product inquiries via guided planner, quick form, email, or WhatsApp.',
    path: '/contact',
  });

  const [copiedKey, setCopiedKey] = useState('');
  const [localTime, setLocalTime] = useState(formatPakistanTime);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setLocalTime(formatPakistanTime());
    }, 30000);
    return () => window.clearInterval(interval);
  }, []);

  const handleCopyValue = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(''), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  // Multi-step Project Planner state
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState(contactData.projectTypes[0].label);
  const [selectedFeatures, setSelectedFeatures] = useState([
    contactData.projectFeatures[0],
    contactData.projectFeatures[1],
  ]);
  const [projectNotes, setProjectNotes] = useState('');
  const [timeline, setTimeline] = useState(contactData.timelineOptions[0]);
  const [budget, setBudget] = useState(contactData.budgetOptions[0]);
  const [plannerName, setPlannerName] = useState('');
  const [plannerEmail, setPlannerEmail] = useState('');
  const [plannerCompany, setPlannerCompany] = useState('');
  const [plannerGotcha, setPlannerGotcha] = useState('');
  const [plannerError, setPlannerError] = useState('');
  const [plannerSending, setPlannerSending] = useState(false);
  const [plannerResult, setPlannerResult] = useState({
    status: 'idle',
    message: '',
    mailtoUrl: '',
    whatsappUrl: '',
  });

  const toggleFeature = (feat) => {
    setSelectedFeatures((prev) =>
      prev.includes(feat) ? prev.filter((item) => item !== feat) : [...prev, feat]
    );
  };

  const handleNextStep = () => {
    setPlannerError('');
    if (step === 1 && !projectType) {
      setPlannerError('Please select a project type to continue.');
      return;
    }
    if (step === 2 && selectedFeatures.length === 0 && !projectNotes.trim()) {
      setPlannerError('Select at least one feature or summarize your requirements.');
      return;
    }
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePlannerSubmit = async (event) => {
    event.preventDefault();
    setPlannerError('');

    if (plannerGotcha) {
      setPlannerResult({
        status: 'success',
        message: 'Project brief received.',
        mailtoUrl: '',
        whatsappUrl: '',
      });
      return;
    }

    if (!plannerName.trim()) {
      setPlannerError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(plannerEmail.trim())) {
      setPlannerError('Please enter a valid email address.');
      return;
    }

    const summaryLines = [
      `Name: ${plannerName}`,
      `Email: ${plannerEmail}`,
      plannerCompany ? `Company: ${plannerCompany}` : null,
      `Project Type: ${projectType}`,
      `Features: ${selectedFeatures.join(', ') || 'Not specified'}`,
      `Timeline: ${timeline}`,
      `Scope / Budget: ${budget}`,
      projectNotes.trim() ? `\nNotes:\n${projectNotes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    const mailtoUrl = `mailto:${profile.contact.email}?subject=${encodeURIComponent(
      `Project Scope: ${projectType}`
    )}&body=${encodeURIComponent(summaryLines)}`;
    const whatsappUrl = `${profile.contact.whatsappHref}?text=${encodeURIComponent(
      `Hi Aman Ullah,\n${summaryLines}`
    )}`;

    setPlannerSending(true);
    const result = await submitInquiry(
      {
        name: plannerName,
        email: plannerEmail,
        subject: `Project Scope: ${projectType}`,
        message: summaryLines,
      },
      mailtoUrl,
      whatsappUrl
    );
    setPlannerSending(false);
    setPlannerResult(result);
  };

  // Quick Message Form
  const [quickState, setQuickState] = useState({
    status: 'idle',
    message: '',
    mailtoUrl: '',
    whatsappUrl: '',
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      message: '',
      _gotcha: '',
    },
  });

  const onQuickSubmit = async (values) => {
    if (values._gotcha) {
      setQuickState({
        status: 'success',
        message: 'Message received. Thank you for reaching out.',
        mailtoUrl: '',
        whatsappUrl: '',
      });
      reset();
      return;
    }

    const bodyText = `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`;
    const mailtoUrl = `mailto:${profile.contact.email}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${values.name}`
    )}&body=${encodeURIComponent(bodyText)}`;
    const whatsappUrl = `${profile.contact.whatsappHref}?text=${encodeURIComponent(
      `Hi Aman Ullah,\n${bodyText}`
    )}`;

    const res = await submitInquiry(
      {
        name: values.name,
        email: values.email,
        subject: `Portfolio Inquiry from ${values.name}`,
        message: values.message,
      },
      mailtoUrl,
      whatsappUrl
    );
    setQuickState(res);
    if (res.status === 'success') reset();
  };

  const contactChannels = [
    {
      id: 'email',
      label: 'Email',
      value: profile.contact.email,
      copyValue: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      actionText: 'Compose Email',
      icon: FiMail,
      external: false,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: profile.contact.whatsappDisplay,
      copyValue: profile.contact.whatsappDisplay,
      href: profile.contact.whatsappHref,
      actionText: 'Open WhatsApp',
      icon: FaWhatsapp,
      external: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: profile.contact.linkedinLabel,
      copyValue: profile.contact.linkedin,
      href: profile.contact.linkedin,
      actionText: 'Open LinkedIn',
      icon: FaLinkedinIn,
      external: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: profile.contact.githubLabel,
      copyValue: profile.contact.github,
      href: profile.contact.github,
      actionText: 'Open GitHub',
      icon: FiGithub,
      external: true,
    },
  ];

  return (
    <PageMotion>
      <PageHeader
        index="05"
        label="Contact"
        breadcrumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
        title="Start a technical conversation or scope inquiry"
        description="Reach out via direct channels, complete the guided project planner, or send a quick message."
        facts={[
          { label: 'Location', value: 'Rahim Yar Khan, PK' },
          { label: 'Timezone', value: profile.timezone.label },
          { label: 'Local Time', value: localTime },
        ]}
      />

      <StickySectionNav items={sectionNavItems} />

      {/* 1. Direct Contact Options + Local Time */}
      <Section
        id="channels"
        variant="bg"
        index="01"
        label="Contact Options"
        title="Direct communication channels with one-click copy"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {contactChannels.map((ch) => {
              const Icon = ch.icon;
              const isCopied = copiedKey === ch.id;
              return (
                <div
                  key={ch.id}
                  className="border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-10 h-10 shrink-0 border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--accent-text)]">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                          {ch.label}
                        </p>
                        <p className="text-sm sm:text-base font-medium text-[var(--text)] truncate">
                          {ch.value}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border)]">
                    <button
                      type="button"
                      onClick={() => handleCopyValue(ch.id, ch.copyValue)}
                      className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] font-mono text-xs text-[var(--text)] cursor-pointer transition-colors"
                    >
                      {isCopied ? (
                        <>
                          <FiCheck size={13} className="text-[var(--accent-text)]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <FiCopy size={13} aria-hidden="true" />
                          <span>Copy {ch.label}</span>
                        </>
                      )}
                    </button>

                    <a
                      href={ch.href}
                      target={ch.external ? '_blank' : undefined}
                      rel={ch.external ? 'noopener noreferrer' : undefined}
                      className="min-h-[40px] px-3.5 inline-flex items-center gap-1.5 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] font-mono text-xs transition-colors"
                    >
                      <span>{ch.actionText}</span>
                      <FiArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 shrink-0 border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--accent-text)]">
                <FiMapPin size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Base Location
                </p>
                <p className="text-sm font-medium text-[var(--text)]">
                  {profile.location}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 border border-[var(--border)] bg-[var(--bg)] px-4 py-2">
              <FiClock size={14} className="text-[var(--accent-text)]" aria-hidden="true" />
              <div className="font-mono text-xs">
                <span className="text-[var(--text-muted)] mr-2">
                  {profile.timezone.label}:
                </span>
                <span className="text-[var(--text)] font-semibold">{localTime}</span>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. Multi-step Start-a-Project Form */}
      <Section
        id="project-planner"
        variant="surface"
        index="02"
        label="Start a Project"
        title="Guided project scoping planner"
        description="Four short steps to outline project type, modules, timeline, and contact details."
      >
        <div className="border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-8 space-y-6">
          {/* Progress header */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent-text)]">
                Step 0{step} of 04
              </span>
              <div className="flex flex-wrap gap-1.5">
                {['Type', 'Features', 'Timeline', 'Summary & Send'].map((label, idx) => {
                  const num = idx + 1;
                  const active = step === num;
                  const completed = step > num;
                  return (
                    <button
                      key={label}
                      type="button"
                      disabled={num > step}
                      onClick={() => {
                        if (num <= step) setStep(num);
                      }}
                      className={`min-h-[34px] px-2.5 font-mono text-[11px] border transition-colors ${
                        active
                          ? 'border-[var(--accent)] bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)]'
                          : completed
                          ? 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] cursor-pointer hover:border-[var(--accent)]'
                          : 'border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)] opacity-60'
                      }`}
                    >
                      0{num}. {label}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="w-full h-1.5 bg-[var(--border)]">
              <div
                className="h-full bg-[var(--accent)] transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              />
            </div>
          </div>

          <form onSubmit={handlePlannerSubmit} noValidate className="space-y-6">
            <div className="hidden" aria-hidden="true">
              <label htmlFor="planner-gotcha">Leave empty</label>
              <input
                id="planner-gotcha"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={plannerGotcha}
                onChange={(e) => setPlannerGotcha(e.target.value)}
              />
            </div>

            {step === 1 ? (
              <div className="space-y-4">
                <p className="text-sm font-medium text-[var(--text)]">
                  1. Select the type of system or engineering support needed:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {contactData.projectTypes.map((item) => {
                    const selected = projectType === item.label;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setProjectType(item.label)}
                        className={`p-4 text-left border transition-colors cursor-pointer ${
                          selected
                            ? 'border-[var(--accent)] bg-[var(--surface-hover)]'
                            : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)]'
                        }`}
                      >
                        <p className="text-sm font-semibold text-[var(--text)]">
                          {item.label}
                        </p>
                        <p className="mt-1 font-mono text-[11px] text-[var(--text-muted)]">
                          {item.hint}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="space-y-5">
                <p className="text-sm font-medium text-[var(--text)]">
                  2. Select key modules or capabilities needed:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {contactData.projectFeatures.map((feat) => {
                    const checked = selectedFeatures.includes(feat);
                    return (
                      <button
                        key={feat}
                        type="button"
                        aria-pressed={checked}
                        onClick={() => toggleFeature(feat)}
                        className={`min-h-[46px] px-4 py-2.5 text-left border flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          checked
                            ? 'border-[var(--accent)] bg-[var(--surface-hover)] text-[var(--text)]'
                            : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)]'
                        }`}
                      >
                        <span className="text-sm">{feat}</span>
                        <span
                          className={`w-4 h-4 shrink-0 border flex items-center justify-center ${
                            checked
                              ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--btn-primary-text)]'
                              : 'border-[var(--border)] bg-[var(--bg)]'
                          }`}
                        >
                          {checked ? <FiCheck size={12} aria-hidden="true" /> : null}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div>
                  <label
                    htmlFor="planner-notes"
                    className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2"
                  >
                    Additional Context (Optional)
                  </label>
                  <textarea
                    id="planner-notes"
                    rows={3}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder="Briefly describe user roles, existing repo links, or key workflow requirements..."
                    className="w-full px-3.5 py-2.5 border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Target Timeline
                  </p>
                  {contactData.timelineOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={timeline === opt}
                      onClick={() => setTimeline(opt)}
                      className={`w-full min-h-[44px] px-4 text-left text-sm border transition-colors cursor-pointer ${
                        timeline === opt
                          ? 'border-[var(--accent)] bg-[var(--surface-hover)] text-[var(--text)] font-medium'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                <div className="space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                    Budget & Scope Approach
                  </p>
                  {contactData.budgetOptions.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      aria-pressed={budget === opt}
                      onClick={() => setBudget(opt)}
                      className={`w-full min-h-[44px] px-4 text-left text-sm border transition-colors cursor-pointer ${
                        budget === opt
                          ? 'border-[var(--accent)] bg-[var(--surface-hover)] text-[var(--text)] font-medium'
                          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--accent)]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {step === 4 ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-5 border border-[var(--border)] bg-[var(--surface)] p-5 space-y-3 text-sm">
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent-text)]">
                    Scope Summary
                  </p>
                  <div>
                    <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      Project Type
                    </p>
                    <p className="font-medium text-[var(--text)]">{projectType}</p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      Selected Features ({selectedFeatures.length})
                    </p>
                    <p className="text-[var(--text)]">
                      {selectedFeatures.join(', ') || 'None selected'}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                      Timeline & Budget
                    </p>
                    <p className="text-[var(--text)]">
                      {timeline} · {budget}
                    </p>
                  </div>
                  {projectNotes.trim() ? (
                    <div>
                      <p className="font-mono text-[10px] uppercase text-[var(--text-muted)]">
                        Notes
                      </p>
                      <p className="text-[var(--text-muted)]">{projectNotes}</p>
                    </div>
                  ) : null}
                </div>

                <div className="lg:col-span-7 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="planner-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2"
                      >
                        Your Name *
                      </label>
                      <input
                        id="planner-name"
                        type="text"
                        value={plannerName}
                        onChange={(e) => setPlannerName(e.target.value)}
                        placeholder="Full name"
                        className="w-full min-h-[44px] px-3.5 border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="planner-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2"
                      >
                        Email Address *
                      </label>
                      <input
                        id="planner-email"
                        type="email"
                        value={plannerEmail}
                        onChange={(e) => setPlannerEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full min-h-[44px] px-3.5 border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="planner-company"
                      className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2"
                    >
                      Company / Team (Optional)
                    </label>
                    <input
                      id="planner-company"
                      type="text"
                      value={plannerCompany}
                      onChange={(e) => setPlannerCompany(e.target.value)}
                      placeholder="Organization name"
                      className="w-full min-h-[44px] px-3.5 border border-[var(--border)] bg-[var(--surface)] text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            ) : null}

            {plannerError ? (
              <p role="alert" className="text-xs font-medium text-[var(--danger-text)]">
                {plannerError}
              </p>
            ) : null}

            <DispatchConfirmation state={plannerResult} />

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[var(--border)]">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => {
                    setPlannerError('');
                    setStep((prev) => Math.max(prev - 1, 1));
                  }}
                  className="min-h-[44px] px-4 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-sm text-[var(--text)] cursor-pointer transition-colors"
                >
                  <FiArrowLeft size={14} aria-hidden="true" />
                  <span>Previous Step</span>
                </button>
              ) : (
                <span />
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="min-h-[44px] px-5 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-sm font-medium cursor-pointer transition-colors"
                >
                  <span>Continue</span>
                  <FiArrowRight size={14} aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={plannerSending}
                  className="min-h-[44px] px-6 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] disabled:opacity-60 text-[var(--btn-primary-text)] text-sm font-medium cursor-pointer transition-colors"
                >
                  <span>{plannerSending ? 'Preparing...' : 'Submit Project Inquiry'}</span>
                  <FiArrowRight size={14} aria-hidden="true" />
                </button>
              )}
            </div>
          </form>
        </div>
      </Section>

      {/* 3. Simple Quick Message Form */}
      <Section
        id="quick-message"
        variant="bg"
        index="03"
        label="Quick Message"
        title="Prefer a shorter direct note?"
        description="Send a name, email, and message directly without stepping through the multi-step planner."
      >
        <div id="contact" className="max-w-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <form onSubmit={handleSubmit(onQuickSubmit)} noValidate className="space-y-5">
            <div className="hidden" aria-hidden="true">
              <label htmlFor="quick-gotcha">Leave empty</label>
              <input id="quick-gotcha" type="text" tabIndex={-1} autoComplete="off" {...register('_gotcha')} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  aria-invalid={errors.name ? 'true' : 'false'}
                  {...register('name', {
                    required: 'Please enter your name.',
                    minLength: { value: 2, message: 'Name must be at least 2 characters.' },
                  })}
                  className="w-full min-h-[44px] px-3.5 border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.name ? (
                  <p role="alert" className="mt-1.5 text-xs text-[var(--danger-text)]">
                    {errors.name.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  aria-invalid={errors.email ? 'true' : 'false'}
                  {...register('email', {
                    required: 'Please enter your email address.',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'Enter a valid email address.',
                    },
                  })}
                  className="w-full min-h-[44px] px-3.5 border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.email ? (
                  <p role="alert" className="mt-1.5 text-xs text-[var(--danger-text)]">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)] mb-2"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                placeholder="Share a quick question, role inquiry, or call request..."
                aria-invalid={errors.message ? 'true' : 'false'}
                {...register('message', {
                  required: 'Please enter your message.',
                  minLength: { value: 10, message: 'Message must be at least 10 characters.' },
                })}
                className="w-full px-3.5 py-2.5 border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--text)] focus:border-[var(--accent)] focus:outline-none resize-y"
              />
              {errors.message ? (
                <p role="alert" className="mt-1.5 text-xs text-[var(--danger-text)]">
                  {errors.message.message}
                </p>
              ) : null}
            </div>

            <DispatchConfirmation state={quickState} />

            <button
              type="submit"
              disabled={isSubmitting}
              className="min-h-[44px] px-6 inline-flex items-center justify-center bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] disabled:opacity-60 text-[var(--btn-primary-text)] text-sm font-medium transition-colors cursor-pointer"
            >
              {isSubmitting ? 'Sending...' : 'Send Quick Message'}
            </button>
          </form>
        </div>
      </Section>

      {/* 4. What Happens Next */}
      <Section
        id="next-steps"
        variant="surface"
        index="04"
        label="What Happens Next"
        title="From your inquiry to build kickoff"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[var(--border)] bg-[var(--border)] gap-px">
          {contactData.nextSteps.map((item) => (
            <div key={item.step} className="bg-[var(--bg)] p-6 flex flex-col justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-[var(--accent-text)] mb-2">
                  {item.step}
                </p>
                <h3 className="text-base font-semibold text-[var(--text)]">{item.title}</h3>
                <p className="mt-2 text-sm text-[var(--text-muted)] leading-relaxed">
                  {item.detail}
                </p>
              </div>
              <p className="font-mono text-[11px] text-[var(--text-muted)] border-t border-[var(--border)] pt-3">
                {item.timing}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* 5. Availability & Working Hours */}
      <Section
        id="availability"
        variant="bg"
        index="05"
        label="Availability & Hours"
        title="Current working capacity & time overlap"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[var(--border)] bg-[var(--border)] gap-px">
          <div className="bg-[var(--surface)] p-5 space-y-1.5">
            <p className="font-mono text-[11px] uppercase text-[var(--accent-text)]">
              Status
            </p>
            <p className="text-sm font-medium text-[var(--text)]">
              {profile.availability}
            </p>
          </div>
          <div className="bg-[var(--surface)] p-5 space-y-1.5">
            <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
              Working Hours
            </p>
            <p className="text-sm text-[var(--text)]">
              {contactData.availabilityInfo.workingHours}
            </p>
          </div>
          <div className="bg-[var(--surface)] p-5 space-y-1.5">
            <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
              Remote Overlap
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              {contactData.availabilityInfo.remoteOverlap}
            </p>
          </div>
          <div className="bg-[var(--surface)] p-5 space-y-1.5">
            <p className="font-mono text-[11px] uppercase text-[var(--text-muted)]">
              Preferred Channels
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              {contactData.availabilityInfo.preferredChannel}
            </p>
          </div>
        </div>
      </Section>

      {/* 6. Before You Contact Me Checklist */}
      <Section
        id="checklist"
        variant="surface"
        index="06"
        label="Preparation Checklist"
        title="Helpful details to include for faster scoping"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {contactData.beforeContactChecklist.map((entry, idx) => (
            <Card key={entry.item} interactive={false} className="p-5 space-y-2">
              <span className="font-mono text-xs text-[var(--accent-text)]">
                0{idx + 1}
              </span>
              <h3 className="text-base font-semibold text-[var(--text)]">
                {entry.item}
              </h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {entry.detail}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      {/* 7. FAQ */}
      <Section
        id="faq"
        variant="bg"
        index="07"
        label="FAQ"
        title="Answers on timelines, communication, & payment approach"
      >
        <Accordion items={faqs} prefix="contact-faq" />
      </Section>

      {/* 8. Social Profiles */}
      <Section
        id="socials"
        variant="surface"
        index="08"
        label="Social Profiles"
        title="Verified developer & social accounts"
        description="Unverified channels remain clearly marked TODO rather than linking to placeholder URLs."
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {profile.socials.map((soc) => {
            const Icon = SOCIAL_ICON_MAP[soc.id] || FiGithub;
            if (soc.url) {
              return (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${soc.label}: ${soc.handle}`}
                  className="group min-h-[76px] p-4 border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] flex flex-col justify-between gap-2 transition-colors"
                >
                  <div className="flex items-center justify-between text-[var(--text)] group-hover:text-[var(--accent-text)]">
                    <Icon size={18} aria-hidden="true" />
                    <FiArrowUpRight size={13} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[var(--text)]">{soc.label}</p>
                    <p className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                      {soc.handle}
                    </p>
                  </div>
                </a>
              );
            }

            return (
              <div
                key={soc.id}
                aria-label={`${soc.label} link pending TODO`}
                className="min-h-[76px] p-4 border border-[var(--border)] bg-[var(--bg)] opacity-75 flex flex-col justify-between gap-2"
              >
                <div className="flex items-center justify-between text-[var(--text-muted)]">
                  <Icon size={18} aria-hidden="true" />
                  <span className="font-mono text-[10px] border border-[var(--border)] px-1.5 py-0.5">
                    TODO
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--text)]">{soc.label}</p>
                  <p className="font-mono text-[10px] text-[var(--text-muted)] truncate">
                    {soc.handle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      <RelatedLinks
        links={[
          {
            label: '03 / Projects',
            title: 'Inspect Portfolio Case Studies',
            description: 'Review hospital, workforce, logistics, e-commerce, and Laravel builds.',
            to: '/projects',
          },
          {
            label: '02 / Services',
            title: 'Service Specifications & Process',
            description: 'See what is included in full-stack, REST API, and Laravel engagements.',
            to: '/services',
          },
          {
            label: '04 / Experience',
            title: 'Timeline & Printable Resume',
            description: 'Inspect Hubmicroo responsibilities, skills matrix, and ATS-ready CV.',
            to: '/experience',
          },
        ]}
      />
    </PageMotion>
  );
}
