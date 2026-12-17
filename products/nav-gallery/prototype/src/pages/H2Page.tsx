import { useState } from 'react';
import { Button } from '../components/Button';
import { DemoPageContent } from '../components/DemoPageContent';
import { GalleryFooterBar } from '../components/GalleryFooterBar';
import { H2MegaMenuBar } from '../variants/H2MegaMenuBar';
import type { MegaMenuKey } from '../variants/H2MegaMenuBar';

const LABELS: Record<string, string> = {
  catalog: 'Каталог',
  collections: 'Колекції',
  journal: 'Журнал',
  showrooms: 'Шоуруми',
};

export function H2Page() {
  const [activeId, setActiveId] = useState('catalog');
  const [openMenu, setOpenMenu] = useState<MegaMenuKey | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="page-container px-12 tablet:px-24">
      <H2MegaMenuBar
        activeId={activeId}
        onSelect={setActiveId}
        openMenu={openMenu}
        onOpenMenuChange={setOpenMenu}
        mobileDrawerOpen={drawerOpen}
        onMobileDrawerChange={setDrawerOpen}
      />

      <DemoPageContent
        variantCode="H2"
        variantTitle="Хедер із мегаменю"
        activeSectionLabel={LABELS[activeId] ?? 'Каталог'}
        heroNote="Натисніть «Каталог» або «Колекції» в хедері: на десктопі під смугою з відступом 8 px відкривається відокремлена скляна панель (surface-glass-strong, blur 20) із розмитою завісою; на планшеті й мобільному меню відкривається скляною шухлядою."
        demoControls={
          <>
            <span className="hidden desktop:inline-flex items-center gap-12">
              <Button
                variant="secondary"
                onClick={() => setOpenMenu((m) => (m === 'catalog' ? null : 'catalog'))}
              >
                Мегаменю «Каталог»
              </Button>
              <Button
                variant="ghost"
                onClick={() => setOpenMenu((m) => (m === 'collections' ? null : 'collections'))}
              >
                Мегаменю «Колекції»
              </Button>
            </span>
            <span className="inline-flex desktop:hidden">
              <Button variant="secondary" onClick={() => setDrawerOpen(true)}>
                Відкрити меню
              </Button>
            </span>
          </>
        }
      />

      <GalleryFooterBar currentVariant="H2" />
    </div>
  );
}
