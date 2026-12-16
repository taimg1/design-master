import { Plus } from 'lucide-react';
import { useId, useState, type ReactNode } from 'react';
import { cx } from './cx';
import { Icon } from './Icon';

export type AccordionItem = { q: string; a: ReactNode };

/** Hairline disclosure list (Mercury): each question is a button with aria-expanded controlling its answer region. */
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
    if (next.has(i)) next.delete(i); else next.add(i);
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
                className="group flex w-full cursor-pointer items-center justify-between gap-24 rounded-sm py-24 text-left text-lg underline decoration-transparent underline-offset-4 transition duration-(--duration-fast) ease-out hover:decoration-current active:opacity-70"
              >
                {item.q}
                <Icon as={Plus} className={cx('shrink-0 text-text-muted transition-transform duration-(--duration-base) ease-out', isOpen && 'rotate-45')} />
              </button>
            </h3>
            <div id={`${id}-a${i}`} role="region" aria-labelledby={`${id}-q${i}`} hidden={!isOpen} className="max-w-text pb-24 text-text-muted">
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
