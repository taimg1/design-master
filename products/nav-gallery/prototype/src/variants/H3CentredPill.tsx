import { useRef, useState } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { Icon } from '../components/Icons';
import { MobileDrawer } from '../components/MobileDrawer';
import { PILL_HEADER_LINKS } from '../data/siteData';

interface H3CentredPillProps {
  activeId: string;
  onSelect: (id: string) => void;
}

export function H3CentredPill({ activeId, onSelect }: H3CentredPillProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  return (
    <header
      data-section="nav"
      aria-label="Головна навігація H3 · центрована капсула"
      className="sticky top-0 z-30 pt-12 tablet:pt-16"
    >
      <a href="#main-content" className="skip-link">
        Перейти до вмісту
      </a>

      {/* Desktop: quiet empty left, centred glass pill (Dia), detached lime CTA capsule right (Dia + Sylva) */}
      <div className="hidden tablet:grid w-full grid-cols-[1fr_auto_1fr] items-center gap-16 pointer-events-none">
        <div aria-hidden="true" />

        <nav
          aria-label="Розділи журналу"
          className="glass-strong pointer-events-auto flex h-[56px] items-center gap-8 rounded-full pl-12 pr-8"
        >
          <BrandLogo
            href="./index.html"
            compact
            hideWordmark
            ariaLabel="Верес — на головну галереї"
          />
          <div className="flex items-center gap-4">
            {PILL_HEADER_LINKS.map((item) => {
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
          </div>
        </nav>

        <div className="pointer-events-auto flex justify-end">
          <Button
            href="#catalog"
            variant="primary"
            className="h-48 px-20 shadow-glass-token"
          >
            Почати
            <Icon name="arrow-right" size={16} />
          </Button>
        </div>
      </div>

      {/* Mobile: full-width floating rounded pill bar + drawer trigger */}
      <div className="glass-strong flex tablet:hidden h-[56px] w-full items-center justify-between gap-8 rounded-full pl-12 pr-4">
        <BrandLogo href="./index.html" compact />
        <div className="flex items-center gap-8">
          <Button href="#catalog" variant="primary">
            Почати
          </Button>
          <Button
            buttonRef={menuBtnRef}
            variant="icon"
            aria-label="Відкрити меню"
            aria-expanded={drawerOpen}
            aria-controls="h3-mobile-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Icon name="menu" size={18} />
          </Button>
        </div>
      </div>

      <MobileDrawer
        id="h3-mobile-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        triggerRef={menuBtnRef}
        activeId={activeId}
        onSelect={onSelect}
        ariaLabel="Мобільне меню H3"
      />
    </header>
  );
}
