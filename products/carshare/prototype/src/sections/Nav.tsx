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
 * Becomes a compact solid bar once the hero has scrolled away. The top inset (96 px) is larger than the page's
 * scroll-padding-top (80 px), so an anchor jump or a search that scrolls to a block lands past the boundary.
 */
function usePastHero() {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const hero = document.querySelector('[data-section="hero"]');
    if (!hero) return;
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting), { rootMargin: '-96px 0px 0px 0px' });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return past;
}

const MENU_PANEL = 'flex flex-col justify-between gap-32 overflow-y-auto bg-surface px-24 py-16 text-text';

/** The full-screen menu below desktop: logo and close, the section links, then both actions. */
function MenuBody({ current, close }: { current: string | null; close: () => void }) {
  return (
    <>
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
                        onClick={close}
                        className="flex py-16 font-heading text-2xl underline-offset-8 hover:underline aria-[current=true]:underline"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
                </div>
                <div className="flex flex-col gap-12">
                  <ButtonLink href="#cars" onClick={close}>Знайти авто</ButtonLink>
                  <ButtonLink href="#signin" variant="secondary" onClick={close}>Увійти</ButtonLink>
                </div>
    </>
  );
}

// 'top' (the hero) is observed too, so no link is current while the first screen is in view.
const ids = ['top', ...NAV_LINKS.map(l => l.id)];

export function Nav({ forceCompact, staticMenu, inlineBar, force, label = 'Головна навігація', caption }: {
  forceCompact?: boolean;
  /** states.html only: the mobile menu rendered open, inline (no portal, no scroll lock). */
  staticMenu?: boolean;
  /** states.html only: the bar in normal flow on the inverse surface instead of over the hero photo. */
  inlineBar?: boolean;
  /** states.html only: forced pseudo-states per link id ('logo', 'how', …, 'signin', 'cta', 'menu'). */
  force?: Record<string, string>;
  /** states.html only: a unique landmark name per specimen, and a caption shown inside the block above the bar. */
  label?: string;
  caption?: React.ReactNode;
} = {}) {
  const pastHero = usePastHero();
  const compact = forceCompact ?? pastHero;
  const current = useCurrentSection(ids);
  const [menuOpen, setMenuOpen] = useState(false);

  if (staticMenu) {
    // states.html: the open menu rendered in place (no portal, no scroll lock), as it looks on a phone.
    const forcedCurrent = Object.keys(force ?? {}).find(k => force?.[k] === 'current') ?? null;
    return (
      <section data-section="nav" className="relative px-24 py-40 tablet:px-40">
        <div className="mx-auto flex max-w-page flex-col gap-24">
        {caption}
        <Dialog.Root open modal={false}>
          <Dialog.Content
            data-component="menu"
            aria-describedby={undefined}
            onInteractOutside={e => e.preventDefault()}
            onEscapeKeyDown={e => e.preventDefault()}
            onOpenAutoFocus={e => e.preventDefault()}
            aria-label={label}
            className={`relative min-h-svh max-w-text rounded-md border border-border ${MENU_PANEL}`}
          >
            <MenuBody current={forcedCurrent} close={() => {}} />
          </Dialog.Content>
        </Dialog.Root>
        </div>
      </section>
    );
  }

  const linkTone = compact ? 'text-text' : 'text-text-inverse focus-visible:outline-text-inverse';

  return (
    <section
      data-section="nav"
      data-state={compact ? 'compact' : 'over-photo'}
      className={cx(
        // No colour transition on the over-photo → compact switch: the solid bar paints on its first fixed frame.
        'inset-x-0 top-0 z-30',
        inlineBar ? 'relative' : compact ? 'fixed' : 'absolute',
        compact ? 'border-b border-border bg-surface' : inlineBar && 'bg-surface-inverse',
      )}
    >
      {caption && <div className={cx('mx-auto max-w-page px-24 pt-40 tablet:px-40', compact ? 'text-text' : 'text-text-inverse')}>{caption}</div>}
      <nav aria-label={label} className={cx('mx-auto flex max-w-page items-center justify-between gap-24 px-24 tablet:px-40', compact ? 'py-8' : 'py-16')}>
        <a href="#top" data-component="logo" data-force={force?.logo} aria-label="Поруч — на головну" className={cx('inline-flex items-center rounded-sm py-8 font-heading text-xl font-medium', linkTone)}>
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
          {/* Below desktop the bar holds the logo and «Меню» only; sign-in and the CTA live in the menu. */}
          <a href="#signin" data-component="link" data-force={force?.signin} className={cx('hidden rounded-sm text-sm underline-offset-8 hover:underline desktop:inline', linkTone)}>
            Увійти
          </a>
          <span className="hidden desktop:contents">
            {/* Keyed by the bar state, so the variant flip repaints at once instead of fading through transparent. */}
            <ButtonLink key={compact ? 'compact' : 'over-photo'} href="#cars" size="sm" data-force={force?.cta} variant={compact ? 'primary' : 'on-photo'}>
              Знайти авто
            </ButtonLink>
          </span>

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger
              key={compact ? 'compact' : 'over-photo'}
              data-force={force?.menu}
              data-component="button"
              data-variant={compact ? 'secondary' : 'on-photo'}
              className={cx(
                'inline-flex items-center gap-8 rounded-full border px-16 py-12 text-sm font-semibold desktop:hidden',
                'transition-colors duration-(--duration-base) ease-out',
                compact
                  ? 'border-border bg-surface text-text hover:border-text-muted active:bg-surface-alt'
                  // Filled with the inverse surface: the label keeps AA contrast wherever the photo is bright behind it.
                  : 'border-text-inverse bg-surface-inverse text-text-inverse hover:bg-text-inverse hover:text-text focus-visible:outline-text-inverse',
              )}
            >
              <Icon as={Menu} size={18} /> Меню
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content data-section="nav" data-component="menu" aria-describedby={undefined} className={`fixed inset-0 z-50 ${MENU_PANEL}`}>
                <MenuBody current={current} close={() => setMenuOpen(false)} />
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </nav>
    </section>
  );
}
