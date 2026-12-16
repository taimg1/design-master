import { Plus } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';
import { cx } from './cx';
import { Icon } from './Icon';

export type AccordionItem = { q: string; a: ReactNode };

/**
 * Ramp-inspired spec-sheet hairline accordion: full-width hairline rows, boxed toggle affordance,
 * smooth 300ms icon turn (plus -> cross).
 */
export function Accordion({ items, initiallyOpen = [0], force }: {
  items: AccordionItem[];
  initiallyOpen?: number[];
  /** states.html only: forced pseudo-state per item index. */
  force?: Record<number, string>;
}) {
  const id = useId();
  const [open, setOpen] = useState<Set<number>>(new Set(initiallyOpen));
  const toggle = (i: number) => setOpen(prev => {
    const next = new Set(prev);
    if (next.has(i)) next.delete(i);
    else next.add(i);
    return next;
  });

  return (
    <div data-component="accordion" className="flex flex-col border-t border-border">
      {items.map((item, i) => {
        const isOpen = open.has(i);
        return (
          <div key={item.q} className="border-b border-border" data-state={isOpen ? 'open' : 'closed'}>
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                data-force={force?.[i]}
                onClick={() => toggle(i)}
                className="group flex w-full cursor-pointer items-center justify-between gap-24 rounded-sm py-24 text-left font-heading text-lg font-medium text-text transition-colors duration-(--duration-fast) ease-out hover:text-text-muted active:text-text-muted"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden="true"
                  className={cx(
                    'flex size-32 shrink-0 items-center justify-center rounded-sm border border-border bg-surface text-text transition-colors duration-(--duration-fast) ease-out',
                    'group-hover:border-border-strong group-hover:bg-surface-alt',
                    force?.[i] === 'hover' && 'border-border-strong bg-surface-alt',
                  )}
                >
                  <Icon
                    as={Plus}
                    size={16}
                    className={cx('transition-transform duration-(--duration-base) ease-out', isOpen && 'rotate-45')}
                  />
                </span>
              </button>
            </h3>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} hidden={!isOpen} className="max-w-text pb-24 text-base text-text-muted">
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
