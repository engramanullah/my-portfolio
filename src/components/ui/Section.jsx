import SectionHeader from '../SectionHeader';

export default function Section({
  id,
  variant = 'bg',
  index,
  label,
  title,
  description,
  headerAction = null,
  className = '',
  children,
}) {
  const bgClass =
    variant === 'surface' ? 'bg-[var(--surface)]/95' : 'bg-transparent';

  return (
    <section
      id={id}
      className={`py-16 md:py-24 border-b border-[var(--border)] scroll-mt-28 ${bgClass} ${className}`}
    >
      <div className="container-grid">
        {title ? (
          headerAction ? (
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 border-b border-[var(--border)] pb-6">
              <SectionHeader
                index={index}
                label={label}
                title={title}
                description={description}
                className="mb-0"
              />
              {headerAction}
            </div>
          ) : (
            <SectionHeader
              index={index}
              label={label}
              title={title}
              description={description}
            />
          )
        ) : null}

        {children}
      </div>
    </section>
  );
}
