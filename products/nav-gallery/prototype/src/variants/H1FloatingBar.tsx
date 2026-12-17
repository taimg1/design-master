import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { Icon } from '../components/Icons';
import { MobileDrawer } from '../components/MobileDrawer';
import { SearchPill } from '../components/SearchPill';
import { PRIMARY_HEADER_LINKS } from '../data/siteData';

interface H1FloatingBarProps {
  activeId: string;
  onSelect: (id: string) => void;
  forcedCompact?: boolean | null;
  onResetCompact?: () => void;
  mobileDrawerOpen?: boolean;
  onMobileDrawerChange?: (open: boolean) => void;
}

export function H1FloatingBar({
  activeId,
  onSelect,
  forcedCompact = null,
  onResetCompact,
  mobileDrawerOpen,
  onMobileDrawerChange,
}: H1FloatingBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [internalDrawerOpen, setInternalDrawerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [unread, setUnread] = useState(3);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  const drawerOpen = mobileDrawerOpen ?? internalDrawerOpen;
  const setDrawerOpen = onMobileDrawerChange ?? setInternalDrawerOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isCompact = forcedCompact !== null ? forcedCompact : scrolled;

  return (
    <header
      data-section="nav"
      aria-label="Головна навігація H1"
      data-compact={isCompact ? 'true' : 'false'}
      className="h1-shell sticky top-0 z-30 flex justify-center"
    >
      <a href="#main-content" className="skip-link">
        Перейти до вмісту
      </a>

      <div
        data-compact={isCompact ? 'true' : 'false'}
        className="h1-bar glass-strong flex w-full items-center gap-16 desktop:gap-24"
      >
        <BrandLogo href="./index.html" compact={isCompact} />

        <nav aria-label="Розділи каталогу" className="hidden tablet:flex flex-1 items-center gap-4">
          {PRIMARY_HEADER_LINKS.map((item) => {
            const isCurrent = item.id === activeId;
            if (item.disabled) {
              return (
                <span
                  key={item.id}
                  role="link"
                  aria-disabled="true"
                  data-component="nav-link"
                  className="nav-pill-link"
                >
                  {item.label}
                </span>
              );
            }
            return (
              <a
                key={item.id}
                href={item.href}
                data-component="nav-link"
                aria-current={isCurrent ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(item.id);
                  const target = document.querySelector(item.href);
                  target?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="nav-pill-link"
              >
                {item.label}
                {isCurrent && <span className="cur-dot" aria-hidden="true" />}
              </a>
            );
          })}
        </nav>

        {/* Desktop utilities: full cluster at rest, trimmed cluster when compact */}
        <div className="hidden tablet:flex items-center gap-12">
          {isCompact ? (
            <Button
              variant="icon"
              aria-label="Розгорнути пошук"
              onClick={() => {
                onResetCompact?.();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <Icon name="search" size={18} />
            </Button>
          ) : (
            <>
              <SearchPill
                value={query}
                onChange={setQuery}
                placeholder="Пошук у каталозі"
                shortcut="⌘K"
                enableGlobalShortcut
                className="hidden desktop:flex w-[240px]"
              />
              <Button
                variant="icon"
                aria-label={unread > 0 ? `Сповіщення, ${unread} нові` : 'Сповіщення прочитано'}
                badge={unread > 0 ? unread : undefined}
                onClick={() => setUnread((n) => (n > 0 ? 0 : 3))}
              >
                <Icon name="bell" size={18} />
              </Button>
            </>
          )}

          <Button href="#catalog" variant="primary">
            {!isCompact && <Icon name="plus" size={16} />}
            Почати
          </Button>

          {!isCompact && (
            <span
              data-component="avatar"
              aria-label="Олена Коваль"
              className="inline-flex h-40 w-40 shrink-0 items-center justify-center rounded-full border border-border-strong bg-surface-alt text-sm font-medium text-text"
            >
              ОК
            </span>
          )}
        </div>

        {/* Mobile right controls (>= 44px touch targets) */}
        <div className="flex tablet:hidden flex-1 items-center justify-end gap-8">
          <Button href="#catalog" variant="primary">
            Почати
          </Button>
          <Button
            buttonRef={menuBtnRef}
            variant="icon"
            aria-label="Відкрити меню"
            aria-expanded={drawerOpen}
            aria-controls="h1-mobile-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Icon name="menu" size={18} />
          </Button>
        </div>
      </div>

      <MobileDrawer
        id="h1-mobile-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        triggerRef={menuBtnRef}
        activeId={activeId}
        onSelect={onSelect}
        ariaLabel="Мобільне меню H1"
      />
    </header>
  );
}
