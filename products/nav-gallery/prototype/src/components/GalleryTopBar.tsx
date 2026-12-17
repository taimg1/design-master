import { useRef, useState } from 'react';
import { BrandLogo } from './BrandLogo';
import { Button } from './Button';
import { Icon } from './Icons';
import { MobileDrawer } from './MobileDrawer';
import type { DrawerGroup } from './MobileDrawer';
import { GALLERY_VARIANTS } from '../data/siteData';

interface GalleryTopBarProps {
  current: 'INDEX' | 'STATES';
}

const GALLERY_DRAWER_GROUPS: DrawerGroup[] = [
  {
    id: 'headers',
    label: 'Хедери',
    items: GALLERY_VARIANTS.filter((v) => v.kind === 'header').map((v) => ({
      id: v.id,
      label: `${v.id} · ${v.shortTitle}`,
      href: v.href,
      icon: 'layers',
    })),
  },
  {
    id: 'side-nav',
    label: 'Бічна навігація',
    items: GALLERY_VARIANTS.filter((v) => v.kind === 'side-nav').map((v) => ({
      id: v.id,
      label: `${v.id} · ${v.shortTitle}`,
      href: v.href,
      icon: 'grid',
    })),
  },
];

export function GalleryTopBar({ current }: GalleryTopBarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  return (
    <header
      data-section="nav"
      aria-label="Навігація галереї"
      className="sticky top-0 z-30 pt-12 desktop:pt-16"
    >
      <a href="#main-content" className="skip-link">
        Перейти до вмісту
      </a>

      <div className="glass-strong flex h-[56px] w-full items-center justify-between gap-16 rounded-lg desktop:rounded-xl pl-12 pr-4 tablet:pr-8 desktop:pl-16">
        <BrandLogo href="./index.html" compact subtitle="Галерея" />

        <nav aria-label="Розділи галереї" className="hidden desktop:flex flex-1 items-center gap-4">
          <a
            href="./index.html"
            data-component="nav-link"
            aria-current={current === 'INDEX' ? 'page' : undefined}
            className="nav-pill-link"
          >
            Варіанти
            {current === 'INDEX' && <span className="cur-dot" aria-hidden="true" />}
          </a>
          <a href="./index.html#headers" data-component="nav-link" className="nav-pill-link">
            Хедери (H1–H3)
          </a>
          <a href="./index.html#side-nav" data-component="nav-link" className="nav-pill-link">
            Бічна навігація (S1–S3)
          </a>
          <a
            href="./states.html"
            data-component="nav-link"
            aria-current={current === 'STATES' ? 'page' : undefined}
            className="nav-pill-link"
          >
            Матриця станів
            {current === 'STATES' && <span className="cur-dot" aria-hidden="true" />}
          </a>
        </nav>

        <div className="hidden desktop:flex items-center gap-8">
          {current === 'INDEX' ? (
            <Button href="./h1.html" variant="primary">
              Почати з H1
              <Icon name="arrow-right" size={16} />
            </Button>
          ) : (
            <Button href="./index.html" variant="primary">
              <Icon name="arrow-left" size={16} />
              До галереї
            </Button>
          )}
        </div>

        <div className="flex desktop:hidden items-center gap-8">
          <Button
            href={current === 'INDEX' ? './states.html' : './index.html'}
            variant="primary"
          >
            {current === 'INDEX' ? 'Стани' : 'Галерея'}
          </Button>
          <Button
            buttonRef={menuBtnRef}
            variant="icon"
            aria-label="Відкрити список варіантів"
            aria-expanded={drawerOpen}
            aria-controls="gallery-mobile-drawer"
            onClick={() => setDrawerOpen(true)}
          >
            <Icon name="menu" size={18} />
          </Button>
        </div>
      </div>

      <MobileDrawer
        id="gallery-mobile-drawer"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        triggerRef={menuBtnRef}
        groups={GALLERY_DRAWER_GROUPS}
        footerItems={[
          { id: 'INDEX', label: 'Індекс галереї', href: './index.html', icon: 'house' },
          { id: 'STATES', label: 'Матриця станів', href: './states.html', icon: 'sparkles' },
        ]}
        activeId={current}
        ariaLabel="Навігація по галереї"
      />
    </header>
  );
}
