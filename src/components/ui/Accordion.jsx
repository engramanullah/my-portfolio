import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

export default function Accordion({ items = [], prefix = 'acc' }) {
  const [openId, setOpenId] = useState(items[0]?.id ?? null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="border border-[var(--border)] divide-y divide-[var(--border)] bg-[var(--surface)]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${prefix}-panel-${item.id}`;
        const triggerId = `${prefix}-trigger-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggleItem(item.id)}
                className="w-full min-h-[56px] px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[var(--surface-hover)] transition-colors cursor-pointer"
              >
                <span className="text-sm sm:text-base font-medium text-[var(--text)]">
                  {item.question}
                </span>
                <FiChevronDown
                  size={18}
                  aria-hidden="true"
                  className={`shrink-0 text-[var(--text-muted)] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[var(--accent-text)]' : ''
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              hidden={!isOpen}
              className="px-5 sm:px-6 pb-5 pt-1 text-sm text-[var(--text-muted)] leading-relaxed border-t border-[var(--border)]/60 bg-[var(--bg)]/40"
            >
              {item.answer}
            </div>
          </div>
        );
      })}
    </div>
  );
}
