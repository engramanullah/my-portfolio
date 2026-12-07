import { m } from 'framer-motion';
import { Link } from 'react-router-dom';
import Tag from './Tag';

export default function Timeline({ items = [] }) {
  return (
    <div className="border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 relative">
      <div className="relative pl-6 sm:pl-8 space-y-6">
        <m.span
          aria-hidden="true"
          initial={{ scaleY: 0.2 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-2 bottom-2 w-px bg-[var(--border)] origin-top"
        />

        {items.map((item, idx) => (
          <m.div
            key={item.id}
            initial={{ opacity: 0.94, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.04, 0.16) }}
            className="relative"
          >
            <span
              aria-hidden="true"
              className={`absolute -left-[29px] sm:-left-[37px] top-1.5 w-2.5 h-2.5 border ${
                idx === 0
                  ? 'border-[var(--accent)] bg-[var(--accent)]'
                  : 'border-[var(--border)] bg-[var(--bg)]'
              }`}
            />

            <div className="group relative border border-[var(--border)] hover:border-[var(--accent)] bg-[var(--bg)] hover:bg-[var(--surface-hover)] p-5 sm:p-6 transition-colors duration-200 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[var(--accent-text)]">
                    {item.type}
                  </span>
                  <h3 className="mt-1 text-base sm:text-lg font-semibold text-[var(--text)]">
                    {item.role}
                  </h3>
                  <p className="text-sm font-medium text-[var(--text)]">
                    {item.organization}
                  </p>
                </div>

                <span className="font-mono text-xs text-[var(--text-muted)] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1">
                  {item.period}
                </span>
              </div>

              <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                {item.description}
              </p>

              {item.responsibilities && item.responsibilities.length > 0 ? (
                <ul className="space-y-1.5 text-sm text-[var(--text-muted)] border-t border-[var(--border)] pt-3">
                  {item.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2">
                      <span className="font-mono text-[var(--accent-text)] mt-0.5">-</span>
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              ) : null}

              {item.technologies && item.technologies.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.technologies.map((tech) => (
                    <Tag key={tech} tone="surface">
                      {tech}
                    </Tag>
                  ))}
                </div>
              ) : null}

              {item.linkedProjects && item.linkedProjects.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[var(--border)]">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mr-1">
                    Linked Projects:
                  </span>
                  {item.linkedProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      to={`/projects/${proj.slug}`}
                      className="font-mono text-[11px] px-2.5 py-1 border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] text-[var(--text)] hover:text-[var(--accent-text)] transition-colors"
                    >
                      {proj.title}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          </m.div>
        ))}
      </div>
    </div>
  );
}
