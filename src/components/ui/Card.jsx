export default function Card({
  as = 'div',
  interactive = true,
  className = '',
  children,
  ...props
}) {
  const Component = as;
  const hoverStyles = interactive
    ? 'hover:border-[var(--accent)] hover:bg-[var(--surface-hover)] hover:-translate-y-[2px]'
    : '';

  return (
    <Component
      className={`group relative border border-[var(--border)] bg-[var(--surface)] transition-all duration-200 ${hoverStyles} ${className}`}
      {...props}
    >
      {interactive ? (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 z-10 h-[2px] bg-[var(--accent)] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300"
        />
      ) : null}
      {children}
    </Component>
  );
}
