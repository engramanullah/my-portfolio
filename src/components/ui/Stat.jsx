export default function Stat({
  label,
  value,
  note = '',
  compact = false,
  className = '',
}) {
  return (
    <div
      className={`${
        compact ? 'p-4' : 'border border-[var(--border)] bg-[var(--surface)] p-5'
      } hover:bg-[var(--surface-hover)] transition-colors ${className}`}
    >
      <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
        {label}
      </p>
      <p
        className={`mt-1 font-bold text-[var(--text)] leading-snug tracking-tight ${
          compact ? 'text-sm sm:text-base' : 'text-xl sm:text-2xl'
        }`}
      >
        {value}
      </p>
      {note ? (
        <p className="mt-1 text-xs text-[var(--text-muted)] leading-relaxed">
          {note}
        </p>
      ) : null}
    </div>
  );
}
