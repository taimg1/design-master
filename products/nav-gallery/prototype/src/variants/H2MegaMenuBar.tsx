import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { Icon } from '../components/Icons';
import { MobileDrawer } from '../components/MobileDrawer';
import { MEGA_MENU_DATA } from '../data/siteData';

export type MegaMenuKey = 'catalog' | 'collections';

interface H2MegaMenuBarProps {
  activeId: string;
  onSelect: (id: string) => void;
  openMenu: MegaMenuKey | null;
  onOpenMenuChange: (menu: MegaMenuKey | null) => void;
  mobileDrawerOpen?: boolean;
  onMobileDrawerChange?: (open: boolean) => void;
}

export function H2MegaMenuBar({
  activeId,
  onSelect,
  openMenu,
  onOpenMenuChange,
  mobileDrawerOpen,
  onMobileDrawerChange,
}: H2MegaMenuBarProps) {
  const [internalDrawerOpen, setInternalDrawerOpen] = useState(false);
  const [activeRailId, setActiveRailId] = useState<string>('all');
  const catalogBtnRef = useRef<HTMLButtonElement>(null);
  const collectionsBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const drawerOpen = mobileDrawerOpen ?? internalDrawerOpen;
  const setDrawerOpen = onMobileDrawerChange ?? setInternalDrawerOpen;

  const isOpen = openMenu !== null;
  const activePanel = MEGA_MENU_DATA[openMenu ?? 'catalog'];

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onOpenMenuChange(null);
        lastTriggerRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onOpenMenuChange]);

  const toggleMenu = (key: MegaMenuKey, ref: HTMLButtonElement | null) => {
    lastTriggerRef.current = ref;
    if (openMenu === key) {
      onOpenMenuChange(null);
    } else {
      onOpenMenuChange(key);
      setActiveRailId(MEGA_MENU_DATA[key].rail[0].id);
    }
  };

  return (
    <header
      data-section="nav"
      aria-label="Головна навігація H2 з мегаменю"
      className="sticky top-0 z-40 pt-12 desktop:pt-16"
    >
      <a href="#main-content" className="skip-link">
        Перейти до вмісту
      </a>

      {/* Glass curtain behind the mega menu (Apple Vision Pro reference) */}
      <div
        aria-hidden="true"
        onClick={() => {
          onOpenMenuChange(null);
          lastTriggerRef.current?.focus();
        }}
        className={`glass-curtain fixed inset-0 z-30 hidden desktop:block ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      />

      {/* Top floating bar */}
      <div className="glass-strong relative z-40 flex h-[56px] desktop:h-[72px] w-full items-center gap-16 desktop:gap-24 rounded-lg desktop:rounded-xl pl-12 pr-4 tablet:pr-8 desktop:pl-20 desktop:pr-16">
        <BrandLogo href="./index.html" />

        <nav aria-label="Основні розділи" className="hidden desktop:flex flex-1 items-center gap-4">
          <button
            ref={catalogBtnRef}
            type="button"
            data-component="nav-link"
            data-open={openMenu === 'catalog' ? 'true' : undefined}
            aria-expanded={openMenu === 'catalog'}
            aria-controls="h2-mega-panel"
            aria-current={activeId === 'catalog' ? 'page' : undefined}
            onClick={() => toggleMenu('catalog', catalogBtnRef.current)}
            className="nav-pill-link"
          >
            Каталог
            {activeId === 'catalog' && <span className="cur-dot" aria-hidden="true" />}
            <Icon
              name="chevron-down"
              size={16}
              className={`transition-transform duration-(--duration-header) ease-out ${
                openMenu === 'catalog' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <button
            ref={collectionsBtnRef}
            type="button"
            data-component="nav-link"
            data-open={openMenu === 'collections' ? 'true' : undefined}
            aria-expanded={openMenu === 'collections'}
            aria-controls="h2-mega-panel"
            aria-current={activeId === 'collections' ? 'page' : undefined}
            onClick={() => toggleMenu('collections', collectionsBtnRef.current)}
            className="nav-pill-link"
          >
            Колекції
            {activeId === 'collections' && <span className="cur-dot" aria-hidden="true" />}
            <Icon
              name="chevron-down"
              size={16}
              className={`transition-transform duration-(--duration-header) ease-out ${
                openMenu === 'collections' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <a
            href="#journal"
            data-component="nav-link"
            aria-current={activeId === 'journal' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onOpenMenuChange(null);
              onSelect('journal');
            }}
            className="nav-pill-link"
          >
            Журнал
            {activeId === 'journal' && <span className="cur-dot" aria-hidden="true" />}
          </a>

          <a
            href="#showrooms"
            data-component="nav-link"
            aria-current={activeId === 'showrooms' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              onOpenMenuChange(null);
              onSelect('showrooms');
            }}
            className="nav-pill-link"
          >
            Шоуруми
            {activeId === 'showrooms' && <span className="cur-dot" aria-hidden="true" />}
          </a>

          <span
            role="link"
            aria-disabled="true"
            data-component="nav-link"
            className="nav-pill-link"
          >
            Майстерня
          </span>
        </nav>

        <div className="hidden desktop:flex items-center gap-12">
          {isOpen ? (
            <Button
              variant="icon"
              aria-label="Закрити мегаменю"
              onClick={() => {
                onOpenMenuChange(null);
                lastTriggerRef.current?.focus();
              }}
            >
              <Icon name="x" size={18} />
            </Button>
          ) : (
            <Button
              variant="icon"
              aria-label="Пошук по каталогу"
              onClick={() => toggleMenu('catalog', catalogBtnRef.current)}
            >
              <Icon name="search" size={18} />
            </Button>
          )}
          <Button href="#catalog" variant="primary" onClick={() => onOpenMenuChange(null)}>
            Підібрати
          </Button>
        </div>

        <div className="flex desktop:hidden flex-1 items-center justify-end gap-8">
          <Button href="#catalog" variant="primary">
            Підібрати
          </Button>
          <Button
            buttonRef={menuBtnRef}
            variant="icon"
            aria-label="Відкрити меню"
            aria-expanded={drawerOpen}
            aria-controls="h2-mobile-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Icon name="menu" size={18} />
          </Button>
        </div>
      </div>

      {/* Detached mega menu glass sheet (8px below header bar — Nothing + Arc'teryx + Linear) */}
      <div className="pointer-events-none absolute inset-x-0 top-[96px] z-40 hidden desktop:block">
        <div
          id="h2-mega-panel"
          role="region"
          aria-label={`Мегаменю: ${activePanel.label}`}
          aria-hidden={!isOpen}
          data-component="menu"
          data-open={isOpen ? 'true' : 'false'}
          className="mega-panel glass-strong pointer-events-auto grid w-full grid-cols-[248px_1fr_1fr_264px] gap-24 rounded-xl p-24"
        >
          <div className="flex flex-col gap-4 border-r border-border pr-16">
            <p className="px-12 pb-4 text-2xs font-medium uppercase tracking-caps text-text-muted">
              {activePanel.label}
            </p>
            {activePanel.rail.map((entry) => {
              const railCurrent = activeRailId === entry.id;
              if (entry.disabled) {
                return (
                  <span
                    key={entry.id}
                    role="link"
                    aria-disabled="true"
                    data-component="nav-link"
                    className="side-row"
                  >
                    <span className="truncate">{entry.label}</span>
                  </span>
                );
              }
              return (
                <button
                  key={entry.id}
                  type="button"
                  data-component="nav-link"
                  aria-current={railCurrent ? 'page' : undefined}
                  tabIndex={isOpen ? 0 : -1}
                  onClick={() => setActiveRailId(entry.id)}
                  className="side-row justify-between text-left"
                >
                  <span className="inline-flex min-w-0 items-center gap-8">
                    <span className="truncate">{entry.label}</span>
                    {railCurrent && <span className="cur-dot" aria-hidden="true" />}
                  </span>
                  {entry.badge && (
                    <span
                      data-component="badge"
                      className="inline-flex h-20 min-w-20 shrink-0 items-center justify-center rounded-full bg-surface-active px-8 text-2xs font-semibold text-text"
                    >
                      {entry.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {activePanel.columns.map((col) => (
            <div key={col.heading} className="flex flex-col gap-8">
              <p className="px-12 text-2xs font-medium uppercase tracking-caps text-text-muted">
                {col.heading}
              </p>
              <ul className="flex flex-col gap-4">
                {col.links.map((link) => (
                  <li key={link.id}>
                    <a
                      href="#catalog"
                      data-component="nav-link"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={(e) => {
                        e.preventDefault();
                        onSelect(activePanel.id);
                        onOpenMenuChange(null);
                      }}
                      className="flex flex-col gap-4 rounded-md px-12 py-8 transition-colors duration-(--duration-hover) ease-out hover:bg-surface-hover"
                    >
                      <span className="flex items-center justify-between gap-8 text-sm font-medium text-text">
                        <span>{link.label}</span>
                        {link.count !== undefined && (
                          <span className="text-xs text-text-muted">{link.count}</span>
                        )}
                      </span>
                      <span className="text-xs text-text-muted">{link.note}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div
            data-component="card"
            className={`${
              activePanel.feature.tone === 'teal' ? 'bg-backdrop-teal' : 'bg-backdrop-amber'
            } flex flex-col justify-between gap-16 rounded-lg border border-border-glass p-20 text-text`}
          >
            <div className="flex flex-col gap-8">
              <p className="text-2xs font-medium uppercase tracking-caps text-text">
                {activePanel.feature.eyebrow}
              </p>
              <h3 className="text-lg font-medium text-text">{activePanel.feature.title}</h3>
              <p className="text-sm text-text">{activePanel.feature.description}</p>
            </div>
            <div>
              <Button
                href="#collections"
                variant="secondary"
                tabIndex={isOpen ? 0 : -1}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(activePanel.id);
                  onOpenMenuChange(null);
                }}
              >
                {activePanel.feature.ctaLabel}
                <Icon name="arrow-right" size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <MobileDrawer
        id="h2-mobile-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        triggerRef={menuBtnRef}
        activeId={activeId}
        onSelect={onSelect}
        ariaLabel="Мобільне меню H2"
      />
    </header>
  );
}
