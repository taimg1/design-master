import * as Dialog from '@radix-ui/react-dialog';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type React from 'react';
import road from '../assets/photos/road-carpathians.webp';
import { ButtonLink } from '../components/Button';
import { cx } from '../components/cx';
import { Icon } from '../components/Icon';
import { CITIES, TOTAL_CARS } from '../data/cities';

export const NAV_LINKS = [
  { id: 'how', label: 'Як це працює' },
  { id: 'cars', label: 'Авто', panel: true },
  { id: 'owners', label: 'Власникам' },
  { id: 'faq', label: 'Питання' },
];

const CLASSES = ['Седани й хетчбеки', 'Універсали', 'Позашляховики 4×4', 'Мінівени на 7 місць'];
const TRIPS = ['На вихідні в Карпати', 'До кордону й назад', 'На тиждень і довше', 'З доставкою до дверей'];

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

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 16);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return scrolled;
}

const linkClass =
  'rounded-sm py-8 text-sm underline decoration-transparent underline-offset-8 transition duration-(--duration-fast) ease-out ' +
  'hover:decoration-current active:opacity-70 aria-[current=true]:decoration-current aria-expanded:decoration-current';

const panelLink = 'rounded-sm py-4 text-sm underline decoration-transparent underline-offset-4 transition duration-(--duration-fast) ease-out hover:decoration-current';

/** Arc'teryx mega panel: a rail of large links, three columns, one photo card. */
function CarsPanel({ onPick }: { onPick: () => void }) {
  return (
    <div className="mx-auto grid max-w-page grid-cols-12 gap-24 px-40 pt-24 pb-40">
      <ul className="col-span-3 flex flex-col gap-12 border-r border-border pr-24">
        {[`Усі ${TOTAL_CARS} авто`, 'Вільні на ці вихідні', 'Нові оголошення'].map(l => (
          <li key={l}><a href="#cars" onClick={onPick} data-component="nav-link" className={cx(panelLink, 'text-lg')}>{l}</a></li>
        ))}
      </ul>
      <div className="col-span-2 flex flex-col gap-12">
        <p className="text-sm font-medium">Міста</p>
        <ul className="flex flex-col gap-4">
          {CITIES.map(c => (
            <li key={c.id}>
              <a href="#cars" onClick={onPick} data-component="nav-link" className={cx(panelLink, 'flex justify-between gap-8')}>
                {c.name} <span className="font-mono text-xs text-text-muted">{c.cars}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="col-span-2 flex flex-col gap-12">
        <p className="text-sm font-medium">Клас</p>
        <ul className="flex flex-col gap-4">
          {CLASSES.map(l => <li key={l}><a href="#cars" onClick={onPick} data-component="nav-link" className={panelLink}>{l}</a></li>)}
        </ul>
      </div>
      <div className="col-span-2 flex flex-col gap-12">
        <p className="text-sm font-medium">Поїздки</p>
        <ul className="flex flex-col gap-4">
          {TRIPS.map(l => <li key={l}><a href="#cars" onClick={onPick} data-component="nav-link" className={panelLink}>{l}</a></li>)}
        </ul>
      </div>
      <a href="#cars" onClick={onPick} data-component="card" className="group col-span-3 flex flex-col gap-12 rounded-md">
        <span data-component="image" className="block aspect-16/9 overflow-hidden rounded-md bg-surface-alt">
          <img src={road} alt="Дорога крізь ялиновий ліс у Карпатах" decoding="async" className="size-full object-cover transition-transform duration-(--duration-base) ease-out group-hover:scale-103" />
        </span>
        <span className="flex flex-col gap-4">
          <span className="text-base font-medium">Карпати на вихідні</span>
          <span className="text-sm text-text-muted">Позашляховики й універсали від 1 100 грн / доба</span>
        </span>
      </a>
    </div>
  );
}

/** The full-screen menu below desktop (Arc'teryx): 24 px items, actions, support line, a round close button at the bottom. */
function MenuBody({ current, close }: { current: string | null; close: () => void }) {
  return (
    <>
      <div className="flex flex-col gap-24">
        <Dialog.Title className="py-12 text-xl font-medium tracking-display">поруч</Dialog.Title>
        <ul className="flex flex-col border-t border-border">
          {NAV_LINKS.map(l => (
            <li key={l.id} className="border-b border-border">
              <a
                href={`#${l.id}`}
                data-component="nav-link"
                aria-current={current === l.id ? 'true' : undefined}
                onClick={close}
                className="flex items-center justify-between py-16 text-xl underline decoration-transparent underline-offset-8 transition duration-(--duration-fast) ease-out hover:decoration-current aria-[current=true]:decoration-current"
              >
                {l.label}
                {l.id === 'cars' && <span className="inline-block font-mono text-sm text-text-muted">{TOTAL_CARS}</span>}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-12">
          <ButtonLink href="#top" onClick={close}>Знайти авто</ButtonLink>
          <ButtonLink href="#signin" variant="ghost" onClick={close}>Увійти</ButtonLink>
        </div>
      </div>
      <div className="flex items-end justify-between gap-16 pt-40">
        <p className="text-sm text-text-muted">Підтримка 24/7<br /><a href="tel:0800335217" data-component="link" className="inline-flex rounded-sm py-12 font-mono text-text">0 800 33 52 17</a></p>
        <Dialog.Close
          data-component="button"
          data-variant="secondary"
          aria-label="Закрити меню"
          className="flex size-56 shrink-0 cursor-pointer items-center justify-center rounded-full bg-surface-inverse text-text-inverse transition duration-(--duration-fast) ease-out hover:bg-text-muted active:scale-97"
        >
          <Icon as={X} size={24} />
        </Dialog.Close>
      </div>
    </>
  );
}

// 'top' (the hero) is observed too, so no link is current while the first screen is in view.
const ids = ['top', ...NAV_LINKS.map(l => l.id)];

export type NavState = 'top' | 'floating' | 'open';

/**
 * Fixed bar. At the top of the page: no box, on the page ground (Rivian). Once scrolled: a white bar floating 12 px
 * below the edge with a 12 px radius (Rivian, Arc'teryx at rest). «Авто» opens the panel: the bar snaps to full
 * width and squares off, then the panel drops (Arc'teryx). The hero starts 128 px down (96 on phones) to clear it.
 */
export function Nav({ forceState, staticMenu, inFlow, force, label = 'Головна навігація', caption }: {
  /** states.html only: the bar in a given state, in normal flow. */
  forceState?: NavState;
  /** states.html only: the phone menu rendered open, inline (no portal, no scroll lock). */
  staticMenu?: boolean;
  inFlow?: boolean;
  /** states.html only: forced pseudo-states per link id ('logo', 'how', …, 'signin', 'cta', 'menu'). */
  force?: Record<string, string>;
  label?: string;
  caption?: React.ReactNode;
} = {}) {
  const scrolled = useScrolled();
  const current = useCurrentSection(ids);
  const [panelOpen, setPanelOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const carsButton = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const shell = useRef<HTMLElement>(null);
  const state: NavState = forceState ?? (panelOpen ? 'open' : scrolled ? 'floating' : 'top');
  const open = state === 'open';

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setPanelOpen(false); carsButton.current?.focus(); } };
    const onDown = (e: PointerEvent) => { if (!shell.current?.contains(e.target as Node)) setPanelOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [panelOpen]);

  if (staticMenu) {
    const forcedCurrent = Object.keys(force ?? {}).find(k => force?.[k] === 'current') ?? null;
    return (
      <section data-section="nav" className="px-16 py-40 tablet:px-40">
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
              className="relative flex min-h-svh max-w-text flex-col justify-between rounded-lg border border-border bg-surface px-16 pt-12 pb-24"
            >
              <MenuBody current={forcedCurrent} close={() => {}} />
            </Dialog.Content>
          </Dialog.Root>
        </div>
      </section>
    );
  }

  return (
    <>
      {!inFlow && (
        <div
          aria-hidden="true"
          onClick={() => setPanelOpen(false)}
          className={cx('nav-scrim fixed inset-0 z-20 bg-surface-inverse', open ? 'opacity-40' : 'pointer-events-none opacity-0')}
        />
      )}
      <section
        ref={shell}
        data-section="nav"
        data-state={state}
        className={cx(
          'nav-shell inset-x-0 top-0 z-30',
          inFlow ? 'relative' : 'fixed',
          state === 'floating' ? 'px-8 pt-12 tablet:px-24' : 'px-0 pt-0',
        )}
      >
        {caption && <div className="mx-auto max-w-page px-16 pb-16 tablet:px-40">{caption}</div>}
        <div
          className={cx(
            // Border colour is set in every state, so the border never transitions from the ink default.
            'nav-bar mx-auto border-border',
            state === 'top' && 'bg-bg',
            state === 'floating' && 'max-w-page rounded-md border border-border bg-surface',
            state === 'open' && 'rounded-none border-b border-border bg-surface',
          )}
        >
          <nav aria-label={label} className={cx('mx-auto flex max-w-page items-center justify-between gap-24 py-12', state === 'floating' ? 'px-16 tablet:px-24' : 'px-16 tablet:px-40')}>
            <a href="#top" data-component="logo" data-force={force?.logo} aria-label="Поруч — на головну" className="rounded-sm py-8 text-xl font-medium tracking-display">
              поруч
            </a>

            <ul className="hidden items-center gap-32 desktop:flex">
              {NAV_LINKS.map(l => (
                <li key={l.id}>
                  {l.panel ? (
                    <button
                      ref={carsButton}
                      type="button"
                      data-component="nav-link"
                      data-force={force?.[l.id]}
                      aria-expanded={open}
                      aria-controls={panelId}
                      aria-current={current === l.id || force?.[l.id] === 'current' ? 'true' : undefined}
                      onClick={() => setPanelOpen(v => !v)}
                      className={cx(linkClass, 'inline-flex cursor-pointer items-center gap-4')}
                    >
                      {l.label}
                      <Icon as={ChevronDown} size={16} className={cx('transition-transform duration-(--duration-base) ease-out', open && 'rotate-180')} />
                    </button>
                  ) : (
                    <a
                      href={`#${l.id}`}
                      data-component="nav-link"
                      data-force={force?.[l.id]}
                      aria-current={current === l.id || force?.[l.id] === 'current' ? 'true' : undefined}
                      className={linkClass}
                    >
                      {l.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-24">
              <a href="#signin" data-component="link" data-force={force?.signin} className={cx(linkClass, 'hidden desktop:inline')}>Увійти</a>
              {/* Ink, not amber: the amber stays the hero search's single action on the first screen. */}
              <span className="hidden desktop:contents">
                <ButtonLink href="#top" size="sm" variant="secondary" data-force={force?.cta}>Знайти авто</ButtonLink>
              </span>

              <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
                <Dialog.Trigger
                  data-force={force?.menu}
                  data-component="button"
                  data-variant="secondary"
                  className="inline-flex cursor-pointer items-center gap-8 rounded-full bg-surface-inverse px-16 py-12 text-sm font-medium text-text-inverse transition duration-(--duration-fast) ease-out hover:bg-text-muted active:scale-97 desktop:hidden"
                >
                  <Icon as={Menu} size={16} /> Меню
                </Dialog.Trigger>
                <Dialog.Portal>
                  <Dialog.Content data-section="nav" data-component="menu" aria-describedby={undefined} className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-surface px-16 pt-12 pb-24 text-text">
                    <MenuBody current={current} close={() => setMenuOpen(false)} />
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            </div>
          </nav>

          <div
            id={panelId}
            data-component="menu"
            data-open={open}
            className={cx('nav-panel hidden desktop:block', open ? 'visible translate-y-0 opacity-100' : 'invisible absolute inset-x-0 -translate-y-8 opacity-0')}
          >
            <CarsPanel onPick={() => setPanelOpen(false)} />
          </div>
        </div>
      </section>
    </>
  );
}

