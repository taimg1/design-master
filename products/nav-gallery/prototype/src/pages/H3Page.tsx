import { useState } from 'react';
import { Button } from '../components/Button';
import { DemoPageContent } from '../components/DemoPageContent';
import { GalleryFooterBar } from '../components/GalleryFooterBar';
import { PILL_HEADER_LINKS } from '../data/siteData';
import { H3CentredPill } from '../variants/H3CentredPill';

export function H3Page() {
  const [activeId, setActiveId] = useState('journal');
  const activeLabel = PILL_HEADER_LINKS.find((l) => l.id === activeId)?.label ?? 'Журнал';

  return (
    <div className="page-container px-12 tablet:px-24">
      <H3CentredPill activeId={activeId} onSelect={setActiveId} />

      <DemoPageContent
        variantCode="H3"
        variantTitle="Центрована компактна капсула"
        activeSectionLabel={activeLabel}
        heroNote="Коротка плаваюча пілюля по центру (56 px, повний радіус, surface-glass-strong) для сайтів із 3–4 розділами; головна лаймова дія винесена у власну капсулу праворуч, ліворуч — вільне повітря. Висота не змінюється під час прокрутки."
        demoControls={
          <Button
            variant="secondary"
            onClick={() => setActiveId((id) => (id === 'journal' ? 'catalog' : 'journal'))}
          >
            Перемкнути поточний пункт
          </Button>
        }
      />

      <GalleryFooterBar currentVariant="H3" />
    </div>
  );
}
