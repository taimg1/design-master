import { useState } from 'react';
import { Button } from '../components/Button';
import { DemoPageContent } from '../components/DemoPageContent';
import { GalleryFooterBar } from '../components/GalleryFooterBar';
import { Icon } from '../components/Icons';
import { SIDE_RAIL_FOOTER, SIDE_RAIL_GROUPS } from '../data/siteData';
import { S1IconRailPanel } from '../variants/S1IconRailPanel';

const ALL_S1_ITEMS = [...SIDE_RAIL_GROUPS.flatMap((g) => g.items), ...SIDE_RAIL_FOOTER];

export function S1Page() {
  const [activeId, setActiveId] = useState('catalog');
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const activeLabel = ALL_S1_ITEMS.find((i) => i.id === activeId)?.label ?? 'Каталог';

  return (
    <div className="page-container px-12 tablet:px-24">
      <div className="flex flex-col items-start gap-24 tablet:flex-row tablet:pt-24">
        <S1IconRailPanel
          activeId={activeId}
          onSelect={setActiveId}
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((c) => !c)}
          mobileDrawerOpen={drawerOpen}
          onMobileDrawerChange={setDrawerOpen}
        />

        <div className="flex min-w-0 flex-1 flex-col">
          <DemoPageContent
            variantCode="S1"
            variantTitle="Рейка іконок, що розгортається в панель"
            activeSectionLabel={activeLabel}
            topOffsetClass="pt-0"
            heroNote="Один компонент у двох ширинах: розгорнута панель 264 px (surface-glass над тлом, групи, лічильники, лаймова крапка) і згорнута рейка 64 px (лаймове коло поточного пункту, спливні підказки surface-glass-strong). На вузьких екранах відкривається як шухляда."
            demoControls={
              <>
                <span className="hidden tablet:inline-flex">
                  <Button variant="secondary" onClick={() => setCollapsed((c) => !c)}>
                    <Icon name="panel-left" size={16} />
                    {collapsed ? 'Розгорнути до панелі (264 px)' : 'Згорнути до рейки (64 px)'}
                  </Button>
                </span>
                <span className="inline-flex tablet:hidden">
                  <Button variant="secondary" onClick={() => setDrawerOpen(true)}>
                    <Icon name="menu" size={16} />
                    Відкрити мобільне меню
                  </Button>
                </span>
              </>
            }
          />
          <GalleryFooterBar currentVariant="S1" />
        </div>
      </div>
    </div>
  );
}
