import { useEffect, useRef, useState } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { Button } from '../components/Button';
import { Icon } from '../components/Icons';
import { MobileDrawer } from '../components/MobileDrawer';
import { DEMO_TILES } from '../data/siteData';

function useIsMobileViewport() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false,
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (event: MediaQueryListEvent) => setIsMobile(event.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return isMobile;
}

interface S3MobileDrawerDemoProps {
  activeId: string;
  onSelect: (id: string) => void;
}

export function S3MobileDrawerDemo({ activeId, onSelect }: S3MobileDrawerDemoProps) {
  const isMobile = useIsMobileViewport();
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const desktopTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileTriggerRef = useRef<HTMLButtonElement>(null);

  const toggleDrawer = () => {
    setHasInteracted(true);
    setDrawerOpen((o) => !o);
  };

  const closeDrawer = () => {
    setHasInteracted(true);
    setDrawerOpen(false);
  };

  const openDrawer = () => {
    setHasInteracted(true);
    setDrawerOpen(true);
  };

  return (
    <section
      data-section="side-nav"
      aria-label="Варіант S3 · мобільна скляна шухляда"
      className="flex flex-col gap-24"
    >
      <a href="#main-content" className="skip-link">
        Перейти до вмісту
      </a>

      {isMobile ? (
        /* Native mobile experience at 390px: full-viewport compact bar + real fixed glass drawer */
        <>
          <div className="sticky top-0 z-30 pt-12">
            <div className="glass-strong flex h-[56px] w-full items-center justify-between gap-8 rounded-lg pl-12 pr-4">
              <BrandLogo href="./index.html" compact />
              <div className="flex items-center gap-8">
                <Button href="#catalog" variant="primary">
                  Почати
                </Button>
                <Button
                  buttonRef={mobileTriggerRef}
                  variant="icon"
                  aria-label={drawerOpen ? 'Закрити меню' : 'Відкрити меню'}
                  aria-expanded={drawerOpen}
                  aria-controls="s3-live-drawer"
                  onClick={toggleDrawer}
                >
                  <Icon name="menu" size={18} />
                </Button>
              </div>
            </div>
          </div>

          <MobileDrawer
            id="s3-live-drawer"
            open={drawerOpen}
            onClose={closeDrawer}
            triggerRef={mobileTriggerRef}
            activeId={activeId}
            onSelect={onSelect}
            autoFocus={hasInteracted}
            ariaLabel="Мобільна шухляда S3"
          />

          <div className="glass-panel flex flex-col gap-12 rounded-xl p-20">
            <p className="text-2xs font-medium uppercase tracking-caps text-text-muted">
              S3 · Мобільна навігація
            </p>
            <h1 className="text-xl font-medium tracking-display text-text">
              Мобільна скляна шухляда
            </h1>
            <p className="text-sm text-text-muted">
              Шухляда працює поверх сторінки з рядками 48 px, затемненням scrim 56 %, пасткою фокуса й закриттям по Escape.
            </p>
            <div>
              <Button variant="secondary" onClick={openDrawer}>
                Відкрити шухляду
              </Button>
            </div>
          </div>
        </>
      ) : (
        /* Desktop showcase: live interactive 390x760 mobile viewport frame beside controls & anatomy */
        <div className="grid grid-cols-1 items-start gap-32 tablet:grid-cols-[390px_1fr]">
          <div className="glass-stage shadow-glass-token relative h-[760px] w-[390px] overflow-hidden rounded-xl border border-border-glass">
            {/* Compact 56px mobile header inside the 390px stage */}
            <div className="glass-strong absolute top-12 right-12 left-12 z-20 flex h-[56px] items-center justify-between gap-8 rounded-lg pl-12 pr-4">
              <BrandLogo href="./index.html" compact />
              <div className="flex items-center gap-8">
                <Button href="#catalog" variant="primary">
                  Почати
                </Button>
                <Button
                  buttonRef={desktopTriggerRef}
                  variant="icon"
                  aria-label={drawerOpen ? 'Закрити меню' : 'Відкрити меню'}
                  aria-expanded={drawerOpen}
                  aria-controls="s3-stage-drawer"
                  onClick={toggleDrawer}
                >
                  <Icon name="menu" size={18} />
                </Button>
              </div>
            </div>

            {/* Mobile demo storefront behind the scrim */}
            <div className="absolute inset-x-0 top-96 flex flex-col gap-16 px-20">
              <p className="text-2xs font-medium uppercase tracking-caps text-text">
                Весняна колекція
              </p>
              <p className="text-xl font-medium tracking-display text-text">
                Речі, з якими дім стає тихішим
              </p>
              {DEMO_TILES.slice(0, 2).map((tile) => (
                <div
                  key={tile.id}
                  className={`${
                    tile.tone === 'teal' ? 'bg-backdrop-teal' : 'bg-backdrop-amber'
                  } flex h-[140px] flex-col justify-between rounded-xl border border-border-glass p-20 text-text`}
                >
                  <span className="text-lg font-medium text-text">{tile.title}</span>
                  <span className="text-sm text-text">{tile.count}</span>
                </div>
              ))}
            </div>

            {/* Real off-canvas glass drawer inside the 390px stage */}
            <MobileDrawer
              id="s3-stage-drawer"
              contained
              open={drawerOpen}
              onClose={closeDrawer}
              triggerRef={desktopTriggerRef}
              activeId={activeId}
              onSelect={onSelect}
              autoFocus={hasInteracted}
              ariaLabel="Мобільна шухляда S3"
            />
          </div>

          <div className="glass-panel flex flex-col gap-24 rounded-xl p-24">
            <div className="flex flex-col gap-8">
              <p className="text-2xs font-medium uppercase tracking-caps text-text-muted">
                S3 · Мобільна навігація
              </p>
              <h1 className="text-2xl font-medium tracking-display text-text">
                Відкрита скляна шухляда
              </h1>
              <p className="max-w-[58ch] text-base text-text-muted">
                На вузьких екранах (&lt; 768 px) ця сама шухляда відкривається на всю висоту вʼюпорту поверх затемнення scrim 56 %. На десктопі показана в живому кадрі 390 × 760 px із реальною анімацією, пасткою фокуса й закриттям клавішею Escape.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-12">
              <Button variant="secondary" onClick={toggleDrawer}>
                {drawerOpen ? 'Закрити шухляду' : 'Відкрити шухляду'}
              </Button>
              <Button href="./index.html" variant="ghost">
                <Icon name="arrow-left" size={16} />
                Уся галерея
              </Button>
            </div>

            <ul className="flex flex-col gap-12 border-t border-border pt-20 text-sm text-text-muted">
              <li>
                <span className="font-medium text-text">Шар скла:</span> surface-glass-strong (82 %, blur 20, saturate 1.5), тому підписи тримають AA-контраст понад 5.31 навіть над світлим вмістом сторінки.
              </li>
              <li>
                <span className="font-medium text-text">Дотик:</span> рядки висотою 48 px, кнопки-іконки 48 px, відступ 8 px від краю екрана та радіус 24 px.
              </li>
              <li>
                <span className="font-medium text-text">Рух:</span> виїжджає зліва за 280 ms (ease-out), ховається за 200 ms, scrim 56 %; за prefers-reduced-motion — 0 ms.
              </li>
              <li>
                <span className="font-medium text-text">Клавіатура:</span> Tab циклічно залишається всередині відкритої шухляди, Escape закриває й повертає фокус на кнопку меню.
              </li>
            </ul>
          </div>
        </div>
      )}
    </section>
  );
}
