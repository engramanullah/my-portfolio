export default function Stat({ label, value, note = '', className = '' }) {
  return (
    <div
      className={`border border-[var(--border)] bg-[var(--surface)] p-5 hover:bg-[var(--surface-hover)] transition-colors ${className}`}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
        {label}
      </p>
      <p className="mt-1.5 text-xl sm:text-2xl font-bold text-[var(--text)] tracking-tight">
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
