import { GALLERY_VARIANTS } from '../data/siteData';
import type { GalleryVariant } from '../data/siteData';
import { Icon } from './Icons';

interface GalleryFooterBarProps {
  currentVariant?: GalleryVariant['id'] | 'INDEX' | 'STATES';
}

export function GalleryFooterBar({ currentVariant }: GalleryFooterBarProps) {
  const activeMeta = GALLERY_VARIANTS.find((v) => v.id === currentVariant);

  return (
    <section
      data-section="content"
      aria-label="Перемикач галереї навігації"
      className="pb-64 pt-24"
    >
      <div className="glass-panel flex flex-col gap-20 rounded-xl p-24">
        <div className="flex flex-col gap-8 tablet:flex-row tablet:items-center tablet:justify-between">
          <div className="flex flex-col gap-4">
            <p className="text-2xs font-medium uppercase tracking-caps text-text-muted">
              Галерея навігації · nav-gallery / glass-dark
            </p>
            {activeMeta ? (
              <p className="text-sm text-text-muted">
                Орієнтири {activeMeta.id}:{' '}
                <span className="text-text">{activeMeta.references.join(', ')}</span> · Шар:{' '}
                <span className="text-text">{activeMeta.surfaceNote}</span>
              </p>
            ) : (
              <p className="text-sm text-text-muted">
                Шість варіантів навігації для звичайних сайтів у стилі темного скла та матриця станів.
              </p>
            )}
          </div>
          <a
            href="./index.html"
            data-component="link"
            className="inline-flex min-h-[44px] tablet:min-h-0 items-center gap-8 text-sm font-medium text-text underline decoration-border-strong underline-offset-4 transition-colors duration-(--duration-hover) ease-out hover:text-accent"
          >
            <Icon name="arrow-left" size={16} />
            Повернутися до індексу
          </a>
        </div>

        <nav aria-label="Усі сторінки галереї" className="flex flex-wrap items-center gap-8 border-t border-border pt-16">
          <a
            href="./index.html"
            data-component="nav-link"
            aria-current={currentVariant === 'INDEX' ? 'page' : undefined}
            className="nav-pill-link"
          >
            Індекс
            {currentVariant === 'INDEX' && <span className="cur-dot" aria-hidden="true" />}
          </a>
          {GALLERY_VARIANTS.map((variant) => (
            <a
              key={variant.id}
              href={variant.href}
              data-component="nav-link"
              aria-current={currentVariant === variant.id ? 'page' : undefined}
              className="nav-pill-link"
            >
              {variant.id} · {variant.shortTitle}
              {currentVariant === variant.id && <span className="cur-dot" aria-hidden="true" />}
            </a>
          ))}
          <a
            href="./states.html"
            data-component="nav-link"
            aria-current={currentVariant === 'STATES' ? 'page' : undefined}
            className="nav-pill-link"
          >
            Стани
            {currentVariant === 'STATES' && <span className="cur-dot" aria-hidden="true" />}
          </a>
        </nav>
      </div>
    </section>
  );
}
