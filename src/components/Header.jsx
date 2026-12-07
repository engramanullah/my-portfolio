import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi';
import { profile } from '../data/profile';
import { useTheme } from '../context/themeContext';

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const menuContainerRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const container = menuContainerRef.current;
    const focusables = container
      ? Array.from(
          container.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
      : [];

    if (focusables.length > 0) {
      focusables[0].focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
        return;
      }

      if (event.key === 'Tab' && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    const handlePopState = () => {
      setMenuOpen(false);
    };

    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('popstate', handlePopState);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('popstate', handlePopState);
    };
  }, [menuOpen]);

  const checkActive = (to) => {
    if (to === '/') return pathname === '/';
    return pathname === to || pathname.startsWith(`${to}/`);
  };

  return (
    <header className="sticky top-0 z-50 bg-[var(--bg)] border-b border-[var(--border)] no-print">
      <div className="container-grid h-14 flex items-center justify-between gap-3">
        {/* Wordmark */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold tracking-tight text-[var(--text)] hover:text-[var(--accent-text)] transition-colors"
        >
          <span className="inline-flex items-center justify-center w-6 h-6 bg-[var(--surface)] border border-[var(--border)] border-b-2 border-b-[var(--accent)] font-mono text-[11px] font-semibold text-[var(--text)]">
            {profile.shortMark}
          </span>
          <span>{profile.name}</span>
        </Link>

        {/* Desktop NavLinks */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-0.5">
          {profile.navLinks.map((item) => {
            const isActive = checkActive(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={`relative px-2.5 h-9 inline-flex items-center text-[13px] font-medium transition-colors ${
                  isActive
                    ? 'text-[var(--accent-text)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                <span>{item.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute left-2.5 right-2.5 bottom-0 h-[2px] bg-[var(--accent)] origin-left transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </NavLink>
            );
          })}
        </nav>

        {/* Desktop Right Actions */}
        <div className="hidden lg:flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="h-9 w-9 inline-flex items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <FiSun size={15} /> : <FiMoon size={15} />}
          </button>

          <Link
            to="/resume"
            className={`h-9 px-3.5 inline-flex items-center border text-[13px] font-medium transition-colors ${
              pathname === '/resume'
                ? 'border-[var(--accent)] bg-[var(--surface)] text-[var(--accent-text)]'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)]'
            }`}
          >
            Resume
          </Link>

          <Link
            to="/contact"
            className="h-9 px-3.5 inline-flex items-center bg-[var(--btn-primary-bg)] hover:bg-[var(--btn-primary-hover)] text-[var(--btn-primary-text)] text-[13px] font-medium transition-colors"
          >
            Hire Me
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
          >
            {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
          </button>

          <button
            ref={toggleBtnRef}
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]"
          >
            {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
          </button>
        </div>
      </div>

      {/* Full-width square mobile menu */}
      {menuOpen ? (
        <div
          id="mobile-nav-menu"
          ref={menuContainerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="lg:hidden fixed inset-x-0 top-14 bottom-0 z-50 bg-[var(--bg)] border-t border-[var(--border)] overflow-y-auto"
        >
          <div className="container-grid py-5 flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)]">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  toggleBtnRef.current?.focus();
                }}
                className="min-h-[44px] px-3 inline-flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] text-xs font-mono uppercase text-[var(--text)]"
              >
                <FiX size={14} />
                <span>Close</span>
              </button>
            </div>

            <nav aria-label="Mobile pages" className="flex flex-col border border-[var(--border)] divide-y divide-[var(--border)]">
              {profile.navLinks.map((item) => {
                const isActive = checkActive(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className={`min-h-[48px] px-4 flex items-center justify-between text-left text-sm font-medium bg-[var(--surface)] ${
                      isActive ? 'text-[var(--accent-text)]' : 'text-[var(--text)]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {isActive ? 'ACTIVE' : '->'}
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/resume"
                onClick={() => setMenuOpen(false)}
                className="min-h-[48px] px-4 inline-flex items-center justify-center border border-[var(--border)] bg-[var(--surface)] text-sm font-medium text-[var(--text)]"
              >
                Resume
              </Link>
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="min-h-[48px] px-4 inline-flex items-center justify-center bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] text-sm font-medium"
              >
                Hire Me
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
