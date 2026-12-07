import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FiMail, FiMapPin, FiGithub, FiArrowUpRight } from 'react-icons/fi';
import { FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { profile } from '../data/profile';
import SectionHeader from './SectionHeader';

export default function Contact() {
  const [submitState, setSubmitState] = useState({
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
      subject: '',
      message: '',
      _gotcha: '',
    },
  });

  const onSubmit = async (values) => {
    // Honeypot check: silently succeed if filled by automated spam
    if (values._gotcha) {
      setSubmitState({
        status: 'success',
        message: 'Your message has been received. Thank you for reaching out.',
        mailtoUrl: '',
        whatsappUrl: '',
      });
      reset();
      return;
    }

    const emailBody = `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`;
    const mailtoUrl = `mailto:${profile.contact.email}?subject=${encodeURIComponent(
      values.subject
    )}&body=${encodeURIComponent(emailBody)}`;
    const whatsappUrl = `${profile.contact.whatsappHref}?text=${encodeURIComponent(
      `Hi Aman Ullah,\nName: ${values.name}\nEmail: ${values.email}\nSubject: ${values.subject}\n\n${values.message}`
    )}`;

    const formspreeId = (import.meta.env.VITE_FORMSPREE_ID || '').trim();
    if (!formspreeId) {
      // Seamless direct mail/WhatsApp dispatch when Formspree ID is not set yet
      const link = document.createElement('a');
      link.href = mailtoUrl;
      link.click();

      setSubmitState({
        status: 'success',
        message: `Your email draft to ${profile.contact.email} has been prepared. You can also send this inquiry directly via WhatsApp below.`,
        mailtoUrl,
        whatsappUrl,
      });
      reset();
      return;
    }

    setSubmitState({ status: 'idle', message: '', mailtoUrl: '', whatsappUrl: '' });

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          subject: values.subject,
          message: values.message,
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        const apiMsg =
          Array.isArray(payload?.errors) && payload.errors.length > 0
            ? payload.errors.map((e) => e.message).join(', ')
            : 'Unable to send message right now.';
        throw new Error(apiMsg);
      }

      setSubmitState({
        status: 'success',
        message: 'Message sent successfully. I will reply as soon as possible.',
        mailtoUrl: '',
        whatsappUrl: '',
      });
      reset();
    } catch (error) {
      setSubmitState({
        status: 'error',
        message:
          error instanceof Error && error.message
            ? `${error.message} Use the direct email or WhatsApp action below instead.`
            : `Submission failed. Use the direct email or WhatsApp action below instead.`,
        mailtoUrl,
        whatsappUrl,
      });
    }
  };

  const directChannels = [
    {
      label: 'Email',
      value: profile.contact.email,
      href: `mailto:${profile.contact.email}`,
      icon: FiMail,
      external: false,
    },
    {
      label: 'WhatsApp',
      value: profile.contact.whatsappDisplay,
      href: profile.contact.whatsappHref,
      icon: FaWhatsapp,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: profile.contact.linkedinLabel,
      href: profile.contact.linkedin,
      icon: FaLinkedinIn,
      external: true,
    },
    {
      label: 'GitHub',
      value: profile.contact.githubLabel,
      href: profile.contact.github,
      icon: FiGithub,
      external: true,
    },
  ];

  return (
    <section id="contact" className="section-shell">
      <div className="container-grid">
        <SectionHeader
          index="01"
          label="Get In Touch"
          title="Start a conversation"
          description="Reach out for full-stack engineering roles, REST API architecture, or product development."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels */}
          <div className="lg:col-span-5 border border-[var(--border)] bg-[var(--surface)] divide-y divide-[var(--border)]">
            {directChannels.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="min-h-[64px] px-6 py-4 flex items-center justify-between gap-4 hover:bg-[var(--surface-hover)] transition-colors group"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <span className="w-10 h-10 shrink-0 border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--accent-text)]">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                        {item.label}
                      </p>
                      <p className="text-sm font-medium text-[var(--text)] truncate">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <FiArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-text)] transition-colors"
                  />
                </a>
              );
            })}

            <div className="px-6 py-4 flex items-center gap-4">
              <span className="w-10 h-10 shrink-0 border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center text-[var(--text-muted)]">
                <FiMapPin size={16} aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
                  Location
                </p>
                <p className="text-sm font-medium text-[var(--text)]">
                  {profile.location}
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
              {/* Honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-gotcha">Leave this field empty</label>
                <input
                  id="contact-gotcha"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register('_gotcha')}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs uppercase tracking-wider text-[var(--text)] mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={errors.name ? 'true' : 'false'}
                    placeholder="Your name"
                    {...register('name', {
                      required: 'Please enter your name.',
                      minLength: { value: 2, message: 'Name must be at least 2 characters.' },
                    })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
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
                    className="block font-mono text-xs uppercase tracking-wider text-[var(--text)] mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={errors.email ? 'true' : 'false'}
                    placeholder="you@company.com"
                    {...register('email', {
                      required: 'Please enter your email address.',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Please enter a valid email address.',
                      },
                    })}
                    className="w-full min-h-[44px] px-3.5 py-2.5 border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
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
                  htmlFor="contact-subject"
                  className="block font-mono text-xs uppercase tracking-wider text-[var(--text)] mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  aria-invalid={errors.subject ? 'true' : 'false'}
                  placeholder="Project inquiry or role"
                  {...register('subject', {
                    required: 'Please enter a subject.',
                    minLength: { value: 3, message: 'Subject must be at least 3 characters.' },
                  })}
                  className="w-full min-h-[44px] px-3.5 py-2.5 border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
                />
                {errors.subject ? (
                  <p role="alert" className="mt-1.5 text-xs text-[var(--danger-text)]">
                    {errors.subject.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs uppercase tracking-wider text-[var(--text)] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  aria-invalid={errors.message ? 'true' : 'false'}
                  placeholder="Share project scope, timeline, or role details..."
                  {...register('message', {
                    required: 'Please enter your message.',
                    minLength: { value: 10, message: 'Message must be at least 10 characters.' },
                  })}
                  className="w-full px-3.5 py-2.5 border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-y"
                />
                {errors.message ? (
                  <p role="alert" className="mt-1.5 text-xs text-[var(--danger-text)]">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>

              {submitState.status !== 'idle' ? (
                <div
                  role={submitState.status === 'error' ? 'alert' : 'status'}
                  aria-live="polite"
                  className={`p-4 border text-sm leading-relaxed space-y-3 ${
                    submitState.status === 'success'
                      ? 'border-[var(--accent)] bg-[var(--bg)] text-[var(--text)]'
                      : 'border-red-500/60 bg-red-500/10 text-[var(--text)]'
                  }`}
                >
                  <p>{submitState.message}</p>
                  {submitState.mailtoUrl || submitState.whatsappUrl ? (
                    <div className="flex flex-wrap gap-2">
                      {submitState.mailtoUrl ? (
                        <a
                          href={submitState.mailtoUrl}
                          className="min-h-[38px] px-3.5 inline-flex items-center gap-1.5 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-xs font-medium text-[var(--text)]"
                        >
                          <FiMail size={13} aria-hidden="true" />
                          <span>Open Email Draft</span>
                        </a>
                      ) : null}
                      {submitState.whatsappUrl ? (
                        <a
                          href={submitState.whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[38px] px-3.5 inline-flex items-center gap-1.5 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs font-medium"
                        >
                          <FaWhatsapp size={13} aria-hidden="true" />
                          <span>Send via WhatsApp</span>
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="min-h-[44px] px-6 inline-flex items-center justify-center bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] disabled:opacity-60 text-[var(--btn-primary-text)] text-sm font-medium transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
