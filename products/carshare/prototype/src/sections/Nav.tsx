import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, ChevronDown, X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type React from 'react';
import lvivPhoto from '../assets/photos/city-lviv.webp';
import { Button, ButtonLink } from '../components/Button';
import { cx } from '../components/cx';
import { Icon } from '../components/Icon';
import { CITIES, TOTAL_CARS } from '../data/cities';
import { formatNumber } from '../lib/format';

export const NAV_LINKS = [
  { id: 'how', label: 'Як це працює' },
  { id: 'cars', label: 'Авто' },
  { id: 'owners', label: 'Власникам' },
  { id: 'faq', label: 'Питання' },
];

const QUICK_FILTERS = [
  { href: '#cars', label: `Усі ${TOTAL_CARS} авто` },
  { href: '#cars', label: 'Вільні на вихідні' },
  { href: '#cars', label: 'З коробкою автомат' },
  { href: '#cars', label: 'Повний привід 4×4' },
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

/** Tracks whether the page has scrolled past the top header so sticky nav becomes compact. */
function useScrolled(enabled: boolean) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!enabled) return;
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [enabled]);
  return scrolled;
}

const ids = ['top', ...NAV_LINKS.map(l => l.id)];

/**
 * Arc'teryx-inspired full-width mega panel for cities, rendered inside <nav> so it stays within the navigation landmark:
 * left rail (quick filters) + 2-column city index + right promo photo card.
 */
function CitiesMegaPanel({ id, onPickCity, onClose }: { id: string; onPickCity?: (cityId: string) => void; onClose: () => void }) {
  return (
    <div
      id={id}
      data-component="menu"
      aria-label="Міста й швидкі фільтри"
      className="mega-panel-enter border-y border-border bg-surface"
    >
      <div className="mx-auto grid max-w-page grid-cols-1 gap-32 px-16 py-32 tablet:px-40 desktop:grid-cols-12 desktop:gap-40">
        <div className="flex flex-col gap-12 desktop:col-span-3">
          <p className="font-mono text-xs text-text-muted uppercase">Швидкий вибір</p>
          <ul className="flex flex-col border-t border-border">
            {QUICK_FILTERS.map(item => (
              <li key={item.label} className="border-b border-border">
                <a
                  href={item.href}
                  data-component="link"
                  onClick={onClose}
                  className="group flex items-center justify-between gap-12 py-12 text-sm font-medium text-text transition-colors duration-(--duration-fast) ease-out hover:text-text-muted"
                >
                  <span>{item.label}</span>
                  <Icon as={ArrowRight} size={14} className="transition-transform duration-(--duration-fast) ease-out group-hover:translate-x-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-12 desktop:col-span-5">
          <p className="font-mono text-xs text-text-muted uppercase">Сім міст заходу</p>
          <ul className="grid grid-cols-1 gap-x-24 border-t border-border tablet:grid-cols-2">
            {CITIES.map(c => (
              <li key={c.id} className="border-b border-border">
                <a
                  href="#cars"
                  data-component="link"
                  onClick={e => {
                    if (onPickCity) {
                      e.preventDefault();
                      onPickCity(c.id);
                    }
                    onClose();
                  }}
                  className="group flex flex-col gap-4 py-12 text-sm transition-colors duration-(--duration-fast) ease-out"
                >
                  <span className="font-medium text-text underline-offset-4 group-hover:underline">{c.name}</span>
                  <span className="font-mono text-xs text-text-muted">
                    {c.cars} авто · від {formatNumber(c.fromPrice)} грн
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-12 desktop:col-span-4">
          <a
            href="#cars"
            data-component="card"
            onClick={e => {
              if (onPickCity) {
                e.preventDefault();
                onPickCity('lviv');
              }
              onClose();
            }}
            className="group flex flex-col gap-12 rounded-md"
          >
            <div data-component="image" className="aspect-4/3 overflow-hidden rounded-md bg-surface-alt">
              <img
                src={lvivPhoto}
                alt="Бруківка старого Львова з авто в кінці вулиці"
                width={1200}
                height={900}
                className="size-full object-cover transition-transform duration-(--duration-base) ease-out group-hover:scale-103"
              />
            </div>
            <div className="flex items-baseline justify-between gap-12">
              <div>
                <p className="text-base font-medium text-text underline-offset-4 group-hover:underline">Львів — 64 авто поруч</p>
                <p className="text-xs text-text-muted">23 вільні на найближчі вихідні</p>
              </div>
              <Icon as={ArrowRight} size={16} className="shrink-0 transition-transform duration-(--duration-fast) ease-out group-hover:translate-x-4" />
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}

const MENU_PANEL = 'flex flex-col justify-between gap-32 overflow-y-auto bg-bg px-16 py-16 text-text tablet:px-40';

/** Arc'teryx-inspired full-screen mobile menu: large 24px hairline links, quick cities, actions & help bar. */
function MenuBody({ current, close, onPickCity }: {
  current: string | null;
  close: () => void;
  onPickCity?: (cityId: string) => void;
}) {
  return (
    <>
      <div className="flex flex-col gap-24">
        <div className="flex items-center justify-between gap-16">
          <Dialog.Title className="font-heading text-xl font-medium tracking-display">поруч</Dialog.Title>
          <Dialog.Close asChild>
            <Button variant="ghost" size="sm" aria-label="Закрити меню">
              <Icon as={X} size={16} /> Закрити
            </Button>
          </Dialog.Close>
        </div>

        <ul className="flex flex-col border-t border-border">
          {NAV_LINKS.map(l => (
            <li key={l.id} className="border-b border-border">
              <a
                href={`#${l.id}`}
                data-component="nav-link"
                aria-current={current === l.id ? 'page' : undefined}
                onClick={close}
                className="flex items-center justify-between py-16 font-heading text-xl font-medium tracking-display text-text underline-offset-4 hover:underline aria-[current=page]:underline"
              >
                <span>{l.label}</span>
                <Icon as={ArrowRight} size={18} className="text-text-muted" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-12">
          <p className="font-mono text-xs text-text-muted uppercase">Міста</p>
          <div className="flex flex-wrap gap-8">
            {CITIES.map(c => (
              <a
                key={c.id}
                href="#cars"
                data-component="link"
                onClick={e => {
                  if (onPickCity) {
                    e.preventDefault();
                    onPickCity(c.id);
                  }
                  close();
                }}
                className="rounded-full border border-border bg-surface px-16 py-12 text-sm text-text transition-colors duration-(--duration-fast) ease-out hover:border-border-strong"
              >
                {c.name}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-16 border-t border-border pt-24">
        <div className="flex flex-col gap-12">
          <ButtonLink href="#cars" onClick={close}>Знайти авто</ButtonLink>
          <ButtonLink href="#signin" variant="ghost" onClick={close}>Увійти</ButtonLink>
        </div>
        <div className="flex items-center justify-between gap-12 text-xs text-text-muted">
          <span>Підтримка 24/7</span>
          <a
            href="tel:0800335217"
            data-component="link"
            className="inline-flex items-center py-16 font-mono text-xs text-text underline underline-offset-4"
          >
            0 800 33 52 17
          </a>
        </div>
      </div>
    </>
  );
}

/**
 * Light-ground etalon navigation combining Rivian's slim balanced bar, On's 200ms growing link underline,
 * Wander's crisp typography, and Arc'teryx's expandable cities mega-panel & full-screen mobile menu.
 * Compact sticky bar on long pages (index.html) so aria-current stays visible during scroll.
 */
export function Nav({
  sticky = false,
  staticMenu,
  staticMega,
  force,
  label = 'Головна навігація',
  caption,
  onPickCity,
}: {
  /** Stick to top of viewport and compact on scroll (true on index.html, false on states.html). */
  sticky?: boolean;
  staticMenu?: boolean;
  staticMega?: boolean;
  force?: Record<string, string>;
  label?: string;
  caption?: React.ReactNode;
  onPickCity?: (cityId: string) => void;
} = {}) {
  const panelId = useId();
  const navSectionRef = useRef<HTMLElement>(null);
  const current = useCurrentSection(ids);
  const scrolled = useScrolled(sticky);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMegaOpen(false);
    };
    const onPointerDown = (e: PointerEvent) => {
      if (navSectionRef.current && !navSectionRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [megaOpen]);

  if (staticMenu) {
    const forcedCurrent = Object.keys(force ?? {}).find(k => force?.[k] === 'current') ?? null;
    return (
      <section data-section="nav" className="border-t border-border px-16 py-40 tablet:px-40">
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
              className={`relative max-w-text rounded-lg border border-border ${MENU_PANEL}`}
            >
              <MenuBody current={forcedCurrent} close={() => {}} onPickCity={onPickCity} />
            </Dialog.Content>
          </Dialog.Root>
        </div>
      </section>
    );
  }

  const showMega = Boolean(staticMega || megaOpen);
  const compact = sticky && scrolled && !showMega;

  return (
    <section
      ref={navSectionRef}
      data-section="nav"
      data-state={showMega ? 'panel-open' : compact ? 'compact' : 'default'}
      className={cx(
        'z-30 transition-colors duration-(--duration-fast) ease-out',
        sticky ? 'sticky top-0' : 'relative',
        showMega ? 'bg-surface' : compact ? 'border-b border-border bg-surface' : 'bg-bg',
      )}
    >
      {caption && (
        <div className="mx-auto max-w-page px-16 pt-40 tablet:px-40">
          {caption}
        </div>
      )}

      <nav aria-label={label}>
        <div
          className={cx(
            'mx-auto flex max-w-page items-center justify-between gap-24 px-16 tablet:px-40',
            compact ? 'py-8 tablet:py-12' : 'py-12 tablet:py-16 desktop:py-24',
          )}
        >
          <a
            href="#top"
            data-component="logo"
            data-force={force?.logo}
            aria-current={sticky && (!current || current === 'top') ? 'page' : undefined}
            aria-label="Поруч — на головну"
            className="inline-flex items-center rounded-sm py-8 font-heading text-xl font-medium tracking-display text-text"
          >
            поруч
          </a>

          <ul className="hidden items-center gap-32 desktop:flex">
            {NAV_LINKS.slice(0, 2).map(l => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  data-component="nav-link"
                  data-force={force?.[l.id]}
                  aria-current={current === l.id || force?.[l.id] === 'current' ? 'page' : undefined}
                  className="nav-underline inline-block rounded-sm py-8 text-sm text-text"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                data-component="nav-link"
                data-force={force?.cities}
                aria-expanded={showMega}
                aria-controls={panelId}
                onClick={() => setMegaOpen(v => !v)}
                className="nav-underline inline-flex cursor-pointer items-center gap-4 rounded-sm py-8 text-sm text-text"
              >
                <span>Міста</span>
                <Icon
                  as={ChevronDown}
                  size={14}
                  className={cx('transition-transform duration-(--duration-fast) ease-out', showMega && 'rotate-180')}
                />
              </button>
            </li>
            {NAV_LINKS.slice(2).map(l => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  data-component="nav-link"
                  data-force={force?.[l.id]}
                  aria-current={current === l.id || force?.[l.id] === 'current' ? 'page' : undefined}
                  className="nav-underline inline-block rounded-sm py-8 text-sm text-text"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-16">
            <a
              href="#signin"
              data-component="link"
              data-force={force?.signin}
              className="nav-underline hidden rounded-sm py-8 text-sm text-text desktop:inline-block"
            >
              Увійти
            </a>
            <span className="hidden desktop:contents">
              <ButtonLink href="#cars" size="sm" variant="secondary" data-force={force?.cta}>
                Знайти авто
              </ButtonLink>
            </span>

            <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
              <Dialog.Trigger asChild>
                <Button variant="secondary" size="sm" data-force={force?.menu} className="desktop:hidden" aria-expanded={menuOpen}>
                  Меню
                </Button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Content
                  data-section="nav"
                  data-component="menu"
                  aria-describedby={undefined}
                  className={`fixed inset-0 z-50 ${MENU_PANEL}`}
                >
                  <MenuBody current={current} close={() => setMenuOpen(false)} onPickCity={onPickCity} />
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>

        {showMega && <CitiesMegaPanel id={panelId} onPickCity={onPickCity} onClose={() => setMegaOpen(false)} />}
      </nav>
    </section>
  );
}
