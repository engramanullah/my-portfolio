import { useEffect, useState } from 'react';
import { FiArrowUp } from 'react-icons/fi';

const SIZE = 44;
const STROKE = 2;
const RADIUS = SIZE / 2 - STROKE / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function ScrollToTop() {
  const [scrollState, setScrollState] = useState({ visible: false, progress: 0 });

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;

      setScrollState({
        visible: scrollY > 200,
        progress,
      });
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleScrollTop = () => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const dashOffset = CIRCUMFERENCE * (1 - scrollState.progress);

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      aria-label="Scroll back to top"
      aria-hidden={!scrollState.visible}
      tabIndex={scrollState.visible ? 0 : -1}
      className={`scroll-ring-btn no-print fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 w-[44px] h-[44px] inline-flex items-center justify-center bg-[var(--surface)] text-[var(--text)] hover:text-[var(--accent-text)] transition-all duration-200 cursor-pointer group ${
        scrollState.visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-2 pointer-events-none'
      }`}
    >
      <svg
        width={SIZE}
        height={SIZE}
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        aria-hidden="true"
        className="w-full h-full block"
      >
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="var(--surface)"
          stroke="var(--border)"
          strokeWidth={STROKE}
        />
        <circle
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={STROKE}
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
        />
      </svg>
      <FiArrowUp
        size={15}
        aria-hidden="true"
        className="absolute transition-transform duration-200 group-hover:-translate-y-0.5"
      />
    </button>
  );
}
