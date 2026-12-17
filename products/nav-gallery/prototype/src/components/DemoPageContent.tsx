import type { ReactNode } from 'react';
import { Button } from './Button';
import { Icon } from './Icons';
import { DEMO_TILES, JOURNAL_STORIES } from '../data/siteData';

interface DemoPageContentProps {
  variantCode: string;
  variantTitle: string;
  activeSectionLabel?: string;
  heroNote: string;
  demoControls?: ReactNode;
  topOffsetClass?: string;
}

const TILE_TONE_CLASS = {
  teal: 'bg-backdrop-teal',
  amber: 'bg-backdrop-amber',
  moss: 'bg-backdrop-moss',
};

export function DemoPageContent({
  variantCode,
  variantTitle,
  activeSectionLabel = 'Каталог',
  heroNote,
  demoControls,
  topOffsetClass = 'pt-16',
}: DemoPageContentProps) {
  return (
    <main id="main-content" className={`flex flex-col gap-48 ${topOffsetClass}`}>
      {/* Hero section over the bare backdrop — only text-text directly on backdrop (README contrast rule) */}
      <section data-section="content" id="top" className="flex flex-col gap-24 pt-16">
        <div className="flex flex-wrap items-center justify-between gap-12">
          <p className="text-2xs font-medium uppercase tracking-caps text-text">
            {variantCode} · {variantTitle} · активний розділ: {activeSectionLabel}
          </p>
          <a
            href="./index.html"
            data-component="link"
            className="inline-flex min-h-[44px] tablet:min-h-0 items-center gap-8 rounded-full px-12 py-8 text-sm font-medium text-text underline decoration-border-strong underline-offset-4 transition-colors duration-(--duration-hover) ease-out hover:bg-surface-hover"
          >
            <Icon name="arrow-left" size={16} />
            Уся галерея
          </a>
        </div>

        <div className="flex max-w-[760px] flex-col gap-20">
          <h1 className="text-2xl desktop:text-3xl font-medium tracking-display text-text">
            Речі, з якими дім стає тихішим
          </h1>
          <p className="max-w-[56ch] text-base desktop:text-lg text-text">
            Льон, камʼяна кераміка й тепле світло 2700 К із майстерень Львова та Полтави. Доставка по Україні за два дні.
          </p>
          <div className="flex flex-wrap items-center gap-12">
            <Button href="#catalog" variant="primary">
              Дивитися каталог
              <Icon name="arrow-right" size={16} />
            </Button>
            <Button href="#collections" variant="secondary">
              Колекції весни
            </Button>
          </div>
        </div>

        {/* Quiet variant control card using surface-glass over backdrop */}
        <div
          data-component="card"
          className="glass-panel flex flex-col gap-16 rounded-xl p-20 desktop:flex-row desktop:items-center desktop:justify-between"
        >
          <p className="max-w-[64ch] text-sm text-text-muted">{heroNote}</p>
          {demoControls && <div className="flex flex-wrap items-center gap-12">{demoControls}</div>}
        </div>
      </section>

      {/* Tactile category tiles that blur vividly underneath sticky glass headers */}
      <section data-section="content" id="catalog" className="flex flex-col gap-24">
        <div className="flex flex-col gap-8">
          <p className="text-2xs font-medium uppercase tracking-caps text-text">Каталог · Матеріали</p>
          <h2 className="text-xl font-medium text-text">Три фактури для щоденного простору</h2>
        </div>

        <div className="grid grid-cols-1 gap-16 desktop:grid-cols-3">
          {DEMO_TILES.map((tile) => (
            <article
              key={tile.id}
              data-component="card"
              className={`${TILE_TONE_CLASS[tile.tone]} flex min-h-[180px] flex-col justify-between gap-24 rounded-xl border border-border-glass p-24 text-text`}
            >
              <div className="flex flex-wrap items-start justify-between gap-8">
                <h3 className="text-lg font-medium text-text">{tile.title}</h3>
                <span
                  data-component="badge"
                  className="glass-control inline-flex shrink-0 items-center rounded-full px-12 py-4 text-xs font-medium text-text"
                >
                  {tile.count}
                </span>
              </div>
              <p className="text-sm text-text">{tile.caption}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Editorial journal section to provide natural scroll length for sticky header inspection */}
      <section data-section="content" id="journal" className="flex flex-col gap-24">
        <div className="flex flex-col gap-8">
          <p className="text-2xs font-medium uppercase tracking-caps text-text">Журнал Верес</p>
          <h2 className="text-xl font-medium text-text">Записки про простір, ремесло й світло</h2>
        </div>

        <div className="grid grid-cols-1 gap-16 desktop:grid-cols-3">
          {JOURNAL_STORIES.map((story) => (
            <article
              key={story.id}
              data-component="card"
              className="glass-panel flex min-w-0 flex-col justify-between gap-16 rounded-xl p-24"
            >
              <div className="flex flex-col gap-12">
                <p className="text-xs font-medium text-text-muted">{story.tag}</p>
                <h3 className="text-lg font-medium text-text">{story.title}</h3>
                <p className="text-sm text-text-muted">{story.excerpt}</p>
              </div>
              <a
                href="#collections"
                data-component="link"
                className="inline-flex min-h-[44px] tablet:min-h-0 items-center gap-8 text-sm font-medium text-text underline decoration-border-strong underline-offset-4 transition-colors duration-(--duration-hover) ease-out hover:text-accent"
              >
                Читати нотатку
                <Icon name="arrow-right" size={16} />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* Showrooms block */}
      <section data-section="content" id="showrooms" className="flex flex-col gap-24">
        <div className="grid grid-cols-1 gap-16 desktop:grid-cols-2" id="collections">
          <article data-component="card" className="glass-panel flex flex-col gap-12 rounded-xl p-24">
            <p className="text-2xs font-medium uppercase tracking-caps text-text-muted">Київ · Поділ</p>
            <h3 className="text-lg font-medium text-text">Вул. Воздвиженська, 24</h3>
            <p className="text-sm text-text-muted">
              Зразки усіх шести відтінків льону, кераміка малих випалів та підбір освітлення при сутінковому світлі. Щодня 11:00–20:00.
            </p>
          </article>
          <article data-component="card" className="glass-panel flex flex-col gap-12 rounded-xl p-24">
            <p className="text-2xs font-medium uppercase tracking-caps text-text-muted">Львів · Майстерня</p>
            <h3 className="text-lg font-medium text-text">Вул. Вірменська, 18</h3>
            <p className="text-sm text-text-muted">
              Шоурум у тихому дворику поруч із гончарною піччю: одиничні вази, глеки й кава щосуботи о 12:00. Вт–Нд 10:30–19:30.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
}
