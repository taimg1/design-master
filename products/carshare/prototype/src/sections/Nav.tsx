import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type React from 'react';
import { ButtonLink } from '../components/Button';
import { cx } from '../components/cx';
import { Icon } from '../components/Icon';

export const NAV_LINKS = [
  { id: 'how', label: 'Як це працює' },
  { id: 'cars', label: 'Авто' },
  { id: 'owners', label: 'Власникам' },
  { id: 'faq', label: 'Питання' },
];

/** Marks the link whose block is in the middle of the viewport (one-page landing). */
function useCurrentSection(ids: string[]) {
  const [current, setCurrent] = useState<string | null>(null);
  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;
    const io = new IntersectionObserver(entries => {
      for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id);
    }, { rootMargin: '-45% 0px -50% 0px' });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return current;
}

/**
 * After the hero the bar becomes compact and solid. It stays out of the way while reading down the page and slides
 * in when the visitor signals they want to go back up: wheel or swipe upwards, or PageUp / ArrowUp / Home.
 * Programmatic scrolling (anchor jumps, screenshot tools) does not reveal it.
 */
function useCompactBar() {
  const [pastHero, setPastHero] = useState(false);
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const hero = document.querySelector('[data-section="hero"]');
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting), { rootMargin: '-80px 0px 0px 0px' });
    io.observe(hero);
    let touchY = 0;
    const onWheel = (e: WheelEvent) => { if (Math.abs(e.deltaY) > 4) setRevealed(e.deltaY < 0); };
    const onTouchStart = (e: TouchEvent) => { touchY = e.touches[0].clientY; };
    const onTouchMove = (e: TouchEvent) => {
      const dy = e.touches[0].clientY - touchY;
      if (Math.abs(dy) > 8) { setRevealed(dy > 0); touchY = e.touches[0].clientY; }
    };
    const onKey = (e: KeyboardEvent) => {
      if (['PageUp', 'ArrowUp', 'Home'].includes(e.key)) setRevealed(true);
      if (['PageDown', 'ArrowDown', 'End', ' '].includes(e.key)) setRevealed(false);
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      io.disconnect();
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
    };
  }, []);
  return { pastHero, revealed };
}

function MaybePortal({ inline, children }: { inline?: boolean; children: React.ReactNode }) {
  return inline ? <>{children}</> : <Dialog.Portal>{children}</Dialog.Portal>;
}

const ids = ['top', ...NAV_LINKS.map(l => l.id)];

export function Nav({ forceCompact, staticMenu, inlineBar, force }: {
  forceCompact?: boolean;
  /** states.html only: the mobile menu rendered open, inline (no portal, no scroll lock). */
  staticMenu?: boolean;
  /** states.html only: the bar in normal flow on the inverse surface instead of over the hero photo. */
  inlineBar?: boolean;
  /** states.html only: forced pseudo-states per link id ('logo', 'how', …, 'signin', 'cta', 'menu'). */
  force?: Record<string, string>;
} = {}) {
  const { pastHero, revealed } = useCompactBar();
  const compact = forceCompact ?? pastHero;
  const hidden = !forceCompact && compact && !revealed;
  const current = useCurrentSection(ids);
  const [menuOpen, setMenuOpen] = useState(false);

  const linkTone = compact ? 'text-text' : 'text-text-inverse focus-visible:outline-text-inverse';

  return (
    <section
      data-section="nav"
      data-state={compact ? 'compact' : 'over-photo'}
      aria-hidden={hidden || undefined}
      inert={hidden || undefined}
      className={cx(
        'inset-x-0 top-0 z-30',
        inlineBar ? 'relative' : compact ? 'fixed' : 'absolute',
        compact ? 'border-b border-border bg-surface transition-transform duration-(--duration-base) ease-out' : inlineBar && 'bg-surface-inverse',
        hidden && 'invisible -translate-y-full',
      )}
    >
      <nav aria-label="Головна навігація" className={cx('mx-auto flex max-w-page items-center justify-between gap-24 px-24 tablet:px-40', compact ? 'py-8' : 'py-16')}>
        <a href="#top" data-component="logo" data-force={force?.logo} aria-label="Поруч — на головну" className={cx('rounded-sm py-8 font-heading text-xl font-medium', linkTone)}>
          Поруч
        </a>

        <ul className="hidden items-center gap-32 desktop:flex">
          {NAV_LINKS.map(l => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                data-component="nav-link"
                data-force={force?.[l.id]}
                aria-current={current === l.id || force?.[l.id] === 'current' ? 'true' : undefined}
                className={cx(
                  'rounded-sm text-sm underline-offset-8 hover:underline active:opacity-80 aria-[current=true]:underline',
                  linkTone,
                )}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-16">
          <a href="#signin" data-component="link" data-force={force?.signin} className={cx('hidden rounded-sm text-sm underline-offset-8 hover:underline tablet:inline', linkTone)}>
            Увійти
          </a>
          <span className="hidden tablet:contents">
            <ButtonLink href="#cars" size="sm" data-force={force?.cta} variant={compact ? 'primary' : 'on-photo'}>
              Знайти авто
            </ButtonLink>
          </span>

          <Dialog.Root open={staticMenu || menuOpen} onOpenChange={setMenuOpen} modal={!staticMenu}>
            <Dialog.Trigger
              data-force={force?.menu}
              data-component="button"
              data-variant={compact ? 'secondary' : 'on-photo'}
              className={cx(
                'inline-flex items-center gap-8 rounded-full border px-16 py-12 text-sm font-semibold desktop:hidden',
                'transition-colors duration-(--duration-base) ease-out',
                compact
                  ? 'border-border bg-surface text-text hover:border-text-muted active:bg-surface-alt'
                  : 'border-text-inverse text-text-inverse hover:bg-text-inverse hover:text-text focus-visible:outline-text-inverse',
              )}
            >
              <Icon as={Menu} size={18} /> Меню
            </Dialog.Trigger>
            <MaybePortal inline={staticMenu}>
              <Dialog.Content
                data-section={staticMenu ? undefined : 'nav'}
                data-component="menu"
                                aria-describedby={undefined}
                onInteractOutside={staticMenu ? e => e.preventDefault() : undefined}
                className={cx(
                  'flex flex-col justify-between gap-32 overflow-y-auto bg-surface px-24 py-16 text-text',
                  staticMenu ? 'relative min-h-svh border border-border' : 'fixed inset-0 z-50',
                )}
              >
                <div className="flex flex-col gap-32">
                <div className="flex items-center justify-between gap-24">
                  <Dialog.Title className="font-heading text-xl font-medium">Поруч</Dialog.Title>
                  <Dialog.Close
                    data-component="button"
                    data-variant="secondary"
                    aria-label="Закрити меню"
                    className="inline-flex items-center gap-8 rounded-full border border-border px-16 py-12 text-sm font-semibold hover:border-text-muted active:bg-surface-alt"
                  >
                    <Icon as={X} size={18} /> Закрити
                  </Dialog.Close>
                </div>
                <ul className="flex flex-col border-t border-border">
                  {NAV_LINKS.map(l => (
                    <li key={l.id} className="border-b border-border">
                      <a
                        href={`#${l.id}`}
                        data-component="nav-link"
                        aria-current={current === l.id ? 'true' : undefined}
                        onClick={() => setMenuOpen(false)}
                        className="flex py-16 font-heading text-2xl underline-offset-8 hover:underline aria-[current=true]:underline"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
                </div>
                <div className="flex flex-col gap-12">
                  <ButtonLink href="#cars" onClick={() => setMenuOpen(false)}>Знайти авто</ButtonLink>
                  <ButtonLink href="#signin" variant="secondary" onClick={() => setMenuOpen(false)}>Увійти</ButtonLink>
                </div>
              </Dialog.Content>
            </MaybePortal>
          </Dialog.Root>
        </div>
      </nav>
    </section>
  );
}
