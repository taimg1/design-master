import { Button } from '../components/Button';
import { GalleryTopBar } from '../components/GalleryTopBar';
import { Icon } from '../components/Icons';
import { VariantThumbnail } from '../components/VariantThumbnails';
import { GALLERY_VARIANTS } from '../data/siteData';
import type { GalleryVariant } from '../data/siteData';

function VariantCard({ variant }: { variant: GalleryVariant }) {
  return (
    <article
      data-component="card"
      className="glass-panel flex flex-col justify-between gap-20 rounded-xl p-20"
    >
      <div className="flex flex-col gap-16">
        <VariantThumbnail id={variant.id} />

        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-8">
            <span
              data-component="badge"
              className="inline-flex h-24 items-center rounded-full bg-surface-active px-12 text-xs font-semibold text-text"
            >
              {variant.id}
            </span>
            <h3 className="text-lg font-medium text-text">{variant.title}</h3>
          </div>
          <p className="text-sm text-text-muted">{variant.summary}</p>
          <p className="text-xs text-text-muted">
            Орієнтири: <span className="text-text">{variant.references.join(', ')}</span>
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-12 border-t border-border pt-16">
        <span className="text-xs text-text-muted">{variant.surfaceNote}</span>
        <Button href={variant.href} variant="secondary">
          Відкрити {variant.id}
          <Icon name="arrow-right" size={16} />
        </Button>
      </div>
    </article>
  );
}

export function IndexPage() {
  const headers = GALLERY_VARIANTS.filter((v) => v.kind === 'header');
  const sideNavs = GALLERY_VARIANTS.filter((v) => v.kind === 'side-nav');

  return (
    <div className="page-container px-12 tablet:px-24">
      <GalleryTopBar current="INDEX" />

      <main id="main-content" className="flex flex-col gap-64 pt-32 pb-96">
        {/* Intro */}
        <section data-section="content" className="flex max-w-[760px] flex-col gap-16">
          <p className="text-2xs font-medium uppercase tracking-caps text-text">
            nav-gallery · glass-dark · схвалено 2026-12-17
          </p>
          <h1 className="text-2xl tablet:text-3xl font-medium tracking-display text-text">
            Галерея навігації у темному склі
          </h1>
          <p className="max-w-[62ch] text-base tablet:text-lg text-text">
            Шість робочих варіантів хедерів і бічної навігації для звичайних вебсайтів на прикладі «Верес». Кожна мініатюра жива — натискайте елементи просто тут або відкривайте повну сторінку варіанта.
          </p>
        </section>

        {/* Headers group (H1 - H3) */}
        <section data-section="content" id="headers" className="flex flex-col gap-24">
          <div className="flex flex-col gap-8">
            <p className="text-2xs font-medium uppercase tracking-caps text-text">
              Хедери · data-section=&quot;nav&quot;
            </p>
            <h2 className="text-xl font-medium text-text">Верхня навігація (H1–H3)</h2>
          </div>

          <div className="grid grid-cols-1 gap-24 desktop:grid-cols-3">
            {headers.map((variant) => (
              <VariantCard key={variant.id} variant={variant} />
            ))}
          </div>
        </section>

        {/* Side navigation group (S1 - S3) */}
        <section data-section="content" id="side-nav" className="flex flex-col gap-24">
          <div className="flex flex-col gap-8">
            <p className="text-2xs font-medium uppercase tracking-caps text-text">
              Бічна навігація · data-section=&quot;side-nav&quot;
            </p>
            <h2 className="text-xl font-medium text-text">Рейка, панель і шухляда (S1–S3)</h2>
          </div>

          <div className="grid grid-cols-1 gap-24 desktop:grid-cols-3">
            {sideNavs.map((variant) => (
              <VariantCard key={variant.id} variant={variant} />
            ))}
          </div>
        </section>

        {/* States matrix CTA + glass contrast discipline summary */}
        <section data-section="content">
          <div
            data-component="card"
            className="glass-panel flex flex-col gap-20 rounded-xl p-24 tablet:flex-row tablet:items-center tablet:justify-between"
          >
            <div className="flex max-w-[62ch] flex-col gap-8">
              <p className="text-2xs font-medium uppercase tracking-caps text-text-muted">
                Перевірка станів і контрасту
              </p>
              <h2 className="text-xl font-medium text-text">
                Матриця станів усіх компонентів
              </h2>
              <p className="text-sm text-text-muted">
                Усі посилання, пункти рейки, рядки панелі й шухляди, кнопки, пошук, акордеон і відкрите мегаменю у станах default, hover, focus-visible, active/current та disabled. Панельне скло (58 %, blur 32) лежить лише над тлом; усе над вмістом використовує сильне скло (82 %, blur 20).
              </p>
            </div>
            <div className="shrink-0">
              <Button href="./states.html" variant="primary">
                Відкрити матрицю станів
                <Icon name="arrow-right" size={16} />
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
