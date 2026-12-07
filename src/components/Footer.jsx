import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiGithub,
  FiMail,
  FiMapPin,
} from 'react-icons/fi';
import { FaLinkedinIn, FaWhatsapp } from 'react-icons/fa';
import { profile } from '../data/profile';

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  const pageLinks = [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Projects', to: '/projects' },
  ];

  const credentialLinks = [
    { label: 'Experience & Stack', to: '/experience' },
    { label: 'Case Study: HMS', to: '/projects/hospital-management' },
    { label: 'Resume / CV', to: '/resume' },
    { label: 'Contact', to: '/contact' },
  ];

  const channels = [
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
      label: 'GitHub',
      value: profile.contact.githubLabel,
      href: profile.contact.github,
      icon: FiGithub,
      external: true,
    },
    {
      label: 'LinkedIn',
      value: profile.contact.linkedinLabel,
      href: profile.contact.linkedin,
      icon: FaLinkedinIn,
      external: true,
    },
  ];

  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)] no-print">
      {/* Top CTA Strip */}
      <div className="border-b border-[var(--border)] bg-[var(--bg)]/60">
        <div className="container-grid py-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-text)]">
              Work Together
            </p>
            <h2 className="mt-1 text-lg sm:text-xl font-semibold text-[var(--text)] tracking-tight">
              Need a Full Stack Web Developer for your next system or role?
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <Link
              to="/contact"
              className="min-h-[42px] px-4 inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-xs sm:text-sm font-medium transition-colors"
            >
              <span>Start a Conversation</span>
              <FiArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              to="/resume"
              className="min-h-[42px] px-4 inline-flex items-center border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text)] text-xs sm:text-sm font-medium transition-colors"
            >
              View Resume
            </Link>
          </div>
        </div>
      </div>

      {/* Main 12-Col Footer Grid */}
      <div className="container-grid py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Identity & Email Copy */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-base font-semibold text-[var(--text)]">
              <span className="inline-flex items-center justify-center w-7 h-7 bg-[var(--bg)] border border-[var(--border)] border-b-2 border-b-[var(--accent)] font-mono text-xs font-semibold text-[var(--text)]">
                {profile.shortMark}
              </span>
              <span>{profile.name}</span>
            </Link>

            <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-sm">
              {profile.title} at {profile.company}. Building React, Laravel, and Node.js applications with structured APIs and relational databases.
            </p>

            <div className="inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs text-[var(--text-muted)]">
              <span className="w-2 h-2 bg-[var(--accent)] shrink-0" aria-hidden="true" />
              <span>{profile.availability}</span>
            </div>

            <div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="min-h-[40px] px-3.5 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--accent)] text-xs font-mono text-[var(--text)] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <FiCheck size={14} className="text-[var(--accent-text)]" aria-hidden="true" />
                    <span>Copied {profile.contact.email}</span>
                  </>
                ) : (
                  <>
                    <FiCopy size={14} aria-hidden="true" />
                    <span>Copy {profile.contact.email}</span>
                  </>
                )}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email copied to clipboard' : ''}
              </span>
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-3">
              Pages
            </p>
            <nav aria-label="Footer pages" className="flex flex-col">
              {pageLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="min-h-[38px] inline-flex items-center text-sm text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Credentials & Work */}
          <div className="md:col-span-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-3">
              Credentials
            </p>
            <nav aria-label="Footer credentials" className="flex flex-col">
              {credentialLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="min-h-[38px] inline-flex items-center text-sm text-[var(--text-muted)] hover:text-[var(--accent-text)] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Direct Channels Grid */}
          <div className="md:col-span-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)] mb-3">
              Direct Channels
            </p>
            <div className="border border-[var(--border)] divide-y divide-[var(--border)] bg-[var(--bg)]">
              {channels.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className="min-h-[44px] px-3.5 py-2 flex items-center justify-between gap-3 hover:bg-[var(--surface-hover)] transition-colors group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Icon size={14} className="shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
                      <span className="text-xs font-medium text-[var(--text)] truncate">
                        {item.value}
                      </span>
                    </div>
                    <FiArrowUpRight
                      size={13}
                      aria-hidden="true"
                      className="shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent-text)] transition-colors"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p>
            © {currentYear} {profile.name} · {profile.company}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 font-mono">
            <FiMapPin size={12} aria-hidden="true" />
            <span>{profile.location}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
