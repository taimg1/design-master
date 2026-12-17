import { useState } from 'react';
import { GalleryFooterBar } from '../components/GalleryFooterBar';
import { DEMO_TILES, SIDE_RAIL_FOOTER, SIDE_RAIL_GROUPS } from '../data/siteData';
import { S3MobileDrawerDemo } from '../variants/S3MobileDrawerDemo';

const ALL_S3_ITEMS = [...SIDE_RAIL_GROUPS.flatMap((g) => g.items), ...SIDE_RAIL_FOOTER];

const TILE_TONE_CLASS = {
  teal: 'bg-backdrop-teal',
  amber: 'bg-backdrop-amber',
  moss: 'bg-backdrop-moss',
};

export function S3Page() {
  const [activeId, setActiveId] = useState('catalog');
  const activeLabel = ALL_S3_ITEMS.find((i) => i.id === activeId)?.label ?? 'Каталог';

  return (
    <div className="page-container px-12 tablet:px-24">
      <div className="flex flex-col gap-48 pt-24">
        <S3MobileDrawerDemo activeId={activeId} onSelect={setActiveId} />

        <main id="main-content" className="flex flex-col gap-32">
          <section data-section="content" id="catalog" className="flex flex-col gap-20">
            <div className="flex flex-col gap-8">
              <p className="text-2xs font-medium uppercase tracking-caps text-text">
                Демо-сторінка під шухлядою · активний розділ: {activeLabel}
              </p>
              <h2 className="text-xl font-medium text-text">
                Верес · Речі, з якими дім стає тихішим
              </h2>
              <p className="max-w-[62ch] text-base text-text">
                Закрийте шухляду (кнопкою хрестика, кліком по затемненню або клавішею Escape), щоб перевірити перехід 200 ms і повернення фокуса на кнопку меню.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-16 tablet:grid-cols-3">
              {DEMO_TILES.map((tile) => (
                <article
                  key={tile.id}
                  data-component="card"
                  className={`${TILE_TONE_CLASS[tile.tone]} flex min-h-[160px] flex-col justify-between gap-16 rounded-xl border border-border-glass p-20 text-text`}
                >
                  <div className="flex items-start justify-between gap-12">
                    <h3 className="text-lg font-medium text-text">{tile.title}</h3>
                    <span
                      data-component="badge"
                      className="glass-control inline-flex items-center rounded-full px-12 py-4 text-xs font-medium text-text"
                    >
                      {tile.count}
                    </span>
                  </div>
                  <p className="text-sm text-text">{tile.caption}</p>
                </article>
              ))}
            </div>
          </section>
        </main>

        <GalleryFooterBar currentVariant="S3" />
      </div>
    </div>
  );
}
