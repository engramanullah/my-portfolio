export default function Tag({ children, tone = 'default', className = '' }) {
  const toneClasses = {
    default: 'border-[var(--border)] bg-[var(--bg)] text-[var(--text-muted)]',
    surface: 'border-[var(--border)] bg-[var(--surface)] text-[var(--text)]',
    accent: 'border-[var(--accent)] bg-[var(--bg)] text-[var(--accent-text)]',
  };

  return (
    <span
      className={`inline-block font-mono text-[11px] px-2 py-0.5 border ${toneClasses[tone] || toneClasses.default} ${className}`}
    >
      {children}
    </span>
  );
}
