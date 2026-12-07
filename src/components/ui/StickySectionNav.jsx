import { useEffect, useState } from 'react';

export default function StickySectionNav({ items = [] }) {
  const [activeId, setActiveId] = useState(items[0]?.id || '');

  useEffect(() => {
    if (items.length === 0) return undefined;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-110px 0px -60% 0px',
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  const handleJump = (id) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    el.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  if (items.length === 0) return null;

  return (
    <div className="hidden lg:block sticky top-14 z-30 border-b border-[var(--border)] bg-[var(--bg)]/95 no-print">
      <div className="container-grid">
        <nav
          aria-label="Page sections"
          className="flex items-center gap-1 overflow-x-auto py-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] mr-3 shrink-0">
            On this page
          </span>
          {items.map((item, idx) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className={`shrink-0 px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors cursor-pointer ${
                  isActive
                    ? 'border-[var(--accent)] bg-[var(--surface)] text-[var(--accent-text)]'
                    : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--border)]'
                }`}
              >
                0{idx + 1} · {item.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
