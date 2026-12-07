import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { faqs } from '../data/faq';
import SectionHeader from './SectionHeader';

export default function Faq() {
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="section-shell">
      <div className="container-grid">
        <SectionHeader
          index="03"
          label="FAQ"
          title="Common questions before starting a project"
        />

        <div className="border border-[var(--border)] divide-y divide-[var(--border)] bg-[var(--surface)]">
          {faqs.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className={`w-full min-h-[54px] px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer ${
                      isOpen
                        ? 'bg-[var(--surface-hover)] text-[var(--text)]'
                        : 'hover:bg-[var(--surface-hover)] text-[var(--text)]'
                    }`}
                  >
                    <span className="text-sm sm:text-base font-medium">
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
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="animate-panel-in px-6 pb-5 pt-1 text-sm text-[var(--text-muted)] leading-relaxed max-w-3xl"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
