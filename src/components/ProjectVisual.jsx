export default function ProjectVisual({
  image,
  title,
  category,
  slug,
  priority = false,
  compact = false,
  className = 'border-b border-[var(--border)]',
}) {
  const frameSize = compact ? 'h-40 sm:h-44' : 'aspect-[16/10]';

  if (image) {
    return (
      <div className={`relative w-full ${frameSize} bg-[var(--bg)] overflow-hidden ${className}`}>
        <img
          src={image}
          alt={`${title} screenshot`}
          width={720}
          height={450}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`w-full ${frameSize} bg-[var(--bg)] card-grid-bg flex flex-col justify-between p-4 sm:p-5 transition-colors duration-200 group-hover:bg-[var(--surface-hover)] ${className}`}
      role="img"
      aria-label={`${title} preview placeholder`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--accent-text)] border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5">
          {category}
        </span>
        <span className="font-mono text-[10px] text-[var(--text-muted)]">
          /{slug}.webp
        </span>
      </div>
      <div>
        <p className="text-sm sm:text-base font-semibold text-[var(--text)] leading-snug">
          {title}
        </p>
        <p className="font-mono text-[11px] text-[var(--text-muted)] mt-0.5">
          Screenshot pending
        </p>
      </div>
    </div>
  );
}
