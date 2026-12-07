export default function SectionHeader({
  index,
  label,
  title,
  description,
  className = 'mb-8 md:mb-10',
}) {
  return (
    <div className={className}>
      <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text)] mb-2.5">
        {index} / {label}
      </p>
      <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text)]">
        {title}
      </h2>
      {description ? (
        <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-[var(--text-muted)] leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}
