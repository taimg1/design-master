import { useState } from 'react';
import { Button } from '../components/Button';
import { DemoPageContent } from '../components/DemoPageContent';
import { GalleryFooterBar } from '../components/GalleryFooterBar';
import { PRIMARY_HEADER_LINKS } from '../data/siteData';
import { H1FloatingBar } from '../variants/H1FloatingBar';

export function H1Page() {
  const [activeId, setActiveId] = useState('catalog');
  const [forcedCompact, setForcedCompact] = useState<boolean | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeLabel = PRIMARY_HEADER_LINKS.find((l) => l.id === activeId)?.label ?? 'Каталог';

  return (
    <div className="page-container px-12 tablet:px-24">
      <H1FloatingBar
        activeId={activeId}
        onSelect={setActiveId}
        forcedCompact={forcedCompact}
        onResetCompact={() => setForcedCompact(false)}
        mobileDrawerOpen={drawerOpen}
        onMobileDrawerChange={setDrawerOpen}
      />

      <DemoPageContent
        variantCode="H1"
        variantTitle="Плаваючий скляний хедер"
        activeSectionLabel={activeLabel}
        heroNote="Прокрутіть сторінку або натисніть кнопку праворуч: на десктопі смуга 72 px (радіус 24) плавно стискається до 56 px, ширини 880 px і радіуса 16 за 240 ms (ease-out); на мобільному хедер одразу компактний із шухлядою."
        demoControls={
          <>
            <span className="hidden tablet:inline-flex items-center gap-12">
              <Button
                variant="secondary"
                onClick={() => setForcedCompact((prev) => (prev === true ? false : true))}
              >
                {forcedCompact === true ? 'Показати звичайний (72 px)' : 'Перевірити компактний (56 px)'}
              </Button>
              {forcedCompact !== null && (
                <Button variant="ghost" onClick={() => setForcedCompact(null)}>
                  За прокруткою
                </Button>
              )}
            </span>
            <span className="inline-flex tablet:hidden">
              <Button variant="secondary" onClick={() => setDrawerOpen(true)}>
                Відкрити мобільне меню
              </Button>
            </span>
          </>
        }
      />

      <GalleryFooterBar currentVariant="H1" />
    </div>
  );
}
