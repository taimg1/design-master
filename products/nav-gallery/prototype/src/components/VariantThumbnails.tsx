import { useState } from 'react';
import { Icon } from './Icons';
import type { GalleryVariant } from '../data/siteData';

const THUMB_TOGGLE_CLASS =
  'glass-control inline-flex min-h-[44px] tablet:min-h-[32px] items-center gap-8 rounded-full px-12 text-xs font-medium text-text transition-colors duration-(--duration-hover) ease-out hover:bg-surface-active cursor-pointer';

function H1Thumb() {
  const [compact, setCompact] = useState(false);

  return (
    <div className="glass-stage relative flex h-[232px] flex-col justify-between overflow-hidden rounded-lg border border-border p-12">
      <div aria-hidden="true" className="flex justify-center">
        <div
          className={`glass-strong flex items-center justify-between gap-8 transition-[width,height,border-radius,padding] duration-(--duration-header) ease-out ${
            compact
              ? 'h-40 w-[82%] rounded-md px-8'
              : 'h-48 w-full rounded-lg px-12'
          }`}
        >
          <span className="inline-flex items-center gap-8 text-xs font-semibold text-text">
            <span className="inline-flex h-20 w-20 items-center justify-center rounded-sm bg-accent text-2xs font-semibold text-on-accent">
              В
            </span>
            <span>Верес</span>
          </span>
          <span className="inline-flex items-center gap-4 text-2xs text-text-muted">
            <span className="inline-flex items-center gap-4 rounded-full bg-surface-active px-8 py-4 text-text">
              Каталог
              <span className="cur-dot" />
            </span>
            <span className="hidden tablet:inline px-4">Журнал</span>
          </span>
          <span className="inline-flex items-center gap-4">
            {!compact && (
              <span className="glass-control inline-flex h-24 w-24 items-center justify-center rounded-full text-text-muted">
                <Icon name="search" size={16} />
              </span>
            )}
            <span className="inline-flex h-24 items-center rounded-full bg-accent px-8 text-2xs font-medium text-on-accent">
              Почати
            </span>
          </span>
        </div>
      </div>

      <div aria-hidden="true" className="grid grid-cols-3 gap-8">
        <div className="h-[52px] rounded-md bg-backdrop-teal border border-border" />
        <div className="h-[52px] rounded-md bg-backdrop-amber border border-border" />
        <div className="h-[52px] rounded-md bg-backdrop-moss border border-border" />
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          data-component="button"
          aria-pressed={compact}
          onClick={() => setCompact((c) => !c)}
          className={THUMB_TOGGLE_CLASS}
        >
          {compact ? 'Стан: компактний (56 px)' : 'Стан: звичайний (72 px)'}
        </button>
      </div>
    </div>
  );
}

function H2Thumb() {
  const [open, setOpen] = useState(true);

  return (
    <div className="glass-stage relative flex h-[232px] flex-col justify-between gap-8 overflow-hidden rounded-lg border border-border p-12">
      <div aria-hidden="true" className="flex flex-1 flex-col gap-8">
        <div className="glass-strong flex h-40 items-center justify-between gap-8 rounded-lg px-12">
          <span className="inline-flex h-20 w-20 items-center justify-center rounded-sm bg-accent text-2xs font-semibold text-on-accent">
            В
          </span>
          <span
            className={`inline-flex h-24 items-center gap-4 rounded-full px-12 text-xs font-medium transition-colors duration-(--duration-hover) ease-out ${
              open ? 'bg-surface-active text-text' : 'text-text-muted'
            }`}
          >
            Каталог
            <Icon
              name="chevron-down"
              size={16}
              className={`transition-transform duration-(--duration-header) ease-out ${
                open ? 'rotate-180' : ''
              }`}
            />
          </span>
          <span className="inline-flex h-24 items-center rounded-full bg-accent px-8 text-2xs font-medium text-on-accent">
            Підібрати
          </span>
        </div>

        <div
          data-open={open ? 'true' : 'false'}
          className="mega-panel glass-strong grid flex-1 grid-cols-[1fr_1fr_76px] gap-8 rounded-lg p-12"
        >
          <div className="flex flex-col gap-4 border-r border-border pr-8">
            <span className="text-2xs uppercase tracking-caps text-text-muted">Текстиль</span>
            <span className="text-xs text-text">Постіль</span>
            <span className="text-xs text-text-muted">Скатертини</span>
          </div>
          <div className="flex flex-col gap-4">
            <span className="text-2xs uppercase tracking-caps text-text-muted">Кераміка</span>
            <span className="text-xs text-text">Посуд</span>
            <span className="text-xs text-text-muted">Світло</span>
          </div>
          <div className="flex flex-col justify-end rounded-sm bg-backdrop-teal border border-border-glass p-8">
            <span className="text-2xs font-medium text-text">Весна</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          data-component="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={THUMB_TOGGLE_CLASS}
        >
          {open ? 'Мегаменю: відкрито' : 'Мегаменю: закрито'}
        </button>
      </div>
    </div>
  );
}

function H3Thumb() {
  const [active, setActive] = useState<'journal' | 'catalog'>('journal');

  return (
    <div className="glass-stage relative flex h-[232px] flex-col justify-between gap-8 overflow-hidden rounded-lg border border-border p-12">
      <div aria-hidden="true" className="flex items-center justify-between gap-8">
        <div className="glass-strong inline-flex h-40 items-center gap-4 rounded-full pl-8 pr-4">
          <span className="inline-flex h-24 w-24 items-center justify-center rounded-sm bg-accent text-2xs font-semibold text-on-accent">
            В
          </span>
          <span
            className={`inline-flex h-24 items-center gap-4 rounded-full px-8 text-xs font-medium ${
              active === 'journal' ? 'bg-surface-active text-text' : 'text-text-muted'
            }`}
          >
            Журнал
            {active === 'journal' && <span className="cur-dot" />}
          </span>
          <span
            className={`inline-flex h-24 items-center gap-4 rounded-full px-8 text-xs font-medium ${
              active === 'catalog' ? 'bg-surface-active text-text' : 'text-text-muted'
            }`}
          >
            Каталог
            {active === 'catalog' && <span className="cur-dot" />}
          </span>
        </div>

        <span className="shadow-glass-token inline-flex h-32 items-center rounded-full bg-accent px-12 text-xs font-medium text-on-accent">
          Почати
        </span>
      </div>

      <div aria-hidden="true" className="glass-panel flex flex-col gap-4 rounded-lg p-12">
        <span className="text-2xs uppercase tracking-caps text-text-muted">
          {active === 'journal' ? 'Журнал · 6 хв' : 'Каталог · 69 речей'}
        </span>
        <span className="text-sm font-medium text-text">
          {active === 'journal' ? 'Акустика полтавського льону' : 'Весняна серія: льон і глина'}
        </span>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          data-component="button"
          onClick={() => setActive((a) => (a === 'journal' ? 'catalog' : 'journal'))}
          className={THUMB_TOGGLE_CLASS}
        >
          {active === 'journal' ? 'Активний: Журнал' : 'Активний: Каталог'}
        </button>
      </div>
    </div>
  );
}

function S1Thumb() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="glass-stage relative flex h-[232px] flex-col justify-between gap-8 overflow-hidden rounded-lg border border-border p-12">
      <div aria-hidden="true" className="flex flex-1 gap-12 overflow-hidden">
        <div
          className={`flex shrink-0 flex-col justify-between rounded-lg transition-[width] duration-(--duration-collapse) ease-out ${
            collapsed
              ? 'glass-strong w-48 items-center px-4 py-8'
              : 'glass-panel w-[144px] p-8'
          }`}
        >
          <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'}`}>
            <span className="inline-flex h-24 w-24 items-center justify-center rounded-sm bg-accent text-2xs font-semibold text-on-accent">
              В
            </span>
            {!collapsed && (
              <span className="glass-control inline-flex h-24 w-24 items-center justify-center rounded-full text-text">
                <Icon name="panel-left" size={16} />
              </span>
            )}
          </div>

          <div className={`flex flex-col gap-4 ${collapsed ? 'items-center' : ''}`}>
            <span
              className={
                collapsed
                  ? 'inline-flex h-32 w-32 items-center justify-center rounded-full bg-accent text-on-accent'
                  : 'flex h-24 items-center gap-8 rounded-sm bg-surface-active px-8 text-xs text-text'
              }
            >
              <Icon name="grid" size={16} />
              {!collapsed && (
                <>
                  <span className="flex-1 truncate">Каталог</span>
                  <span className="cur-dot" />
                </>
              )}
            </span>
            <span
              className={
                collapsed
                  ? 'inline-flex h-32 w-32 items-center justify-center rounded-full text-text-muted'
                  : 'flex h-24 items-center gap-8 rounded-sm px-8 text-xs text-text-muted'
              }
            >
              <Icon name="layers" size={16} />
              {!collapsed && <span className="truncate">Колекції</span>}
            </span>
            <span
              className={
                collapsed
                  ? 'inline-flex h-32 w-32 items-center justify-center rounded-full text-text-muted'
                  : 'flex h-24 items-center gap-8 rounded-sm px-8 text-xs text-text-muted'
              }
            >
              <Icon name="newspaper" size={16} />
              {!collapsed && <span className="truncate">Журнал</span>}
            </span>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between rounded-lg border border-border bg-surface-control p-12">
          <span className="text-2xs uppercase tracking-caps text-text-muted">
            {collapsed ? 'Рейка 64 px' : 'Панель 264 px'}
          </span>
          <span className="text-sm font-medium text-text">Вміст перебудовується</span>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          data-component="button"
          aria-expanded={!collapsed}
          onClick={() => setCollapsed((c) => !c)}
          className={THUMB_TOGGLE_CLASS}
        >
          <Icon name="panel-left" size={16} />
          {collapsed ? 'Розгорнути (264 px)' : 'Згорнути в рейку (64 px)'}
        </button>
      </div>
    </div>
  );
}

function S2Thumb() {
  const [openCare, setOpenCare] = useState(true);

  return (
    <div className="glass-stage relative flex h-[232px] flex-col justify-between gap-8 overflow-hidden rounded-lg border border-border p-12">
      <div aria-hidden="true" className="flex flex-1 gap-12 overflow-hidden">
        <div className="glass-panel flex w-[160px] shrink-0 flex-col gap-4 rounded-lg p-8">
          <span className="px-8 text-2xs uppercase tracking-caps text-text-muted">Довідка</span>
          <span className="flex h-24 items-center justify-between rounded-sm bg-surface-active px-8 text-xs text-text">
            <span className="truncate">Доставка</span>
            <span className="cur-dot" />
          </span>

          <span className="flex h-24 items-center justify-between rounded-sm px-8 text-xs font-semibold text-text">
            <span>Догляд</span>
            <Icon
              name="chevron-down"
              size={16}
              className={`acc-chevron text-text-muted ${openCare ? '' : '-rotate-90'}`}
            />
          </span>

          <div data-open={openCare ? 'true' : 'false'} className="acc-panel">
            <div className="ml-12 flex flex-col gap-4 overflow-hidden border-l border-border pl-8 text-xs text-text-muted">
              <span>Льон</span>
              <span>Кераміка</span>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-8 p-8">
          <span className="text-2xs uppercase tracking-caps text-text">Стаття</span>
          <span className="text-sm font-medium text-text">Доставка й оплата</span>
          <span className="text-xs text-text">1–2 дні по Україні</span>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          data-component="accordion"
          aria-expanded={openCare}
          onClick={() => setOpenCare((o) => !o)}
          className={THUMB_TOGGLE_CLASS}
        >
          {openCare ? 'Група «Догляд»: відкрито' : 'Група «Догляд»: згорнуто'}
        </button>
      </div>
    </div>
  );
}

function S3Thumb() {
  const [open, setOpen] = useState(true);

  return (
    <div className="glass-stage relative flex h-[232px] flex-col justify-between gap-8 overflow-hidden rounded-lg border border-border p-12">
      <div aria-hidden="true" className="flex flex-1 items-stretch justify-center overflow-hidden">
        <div className="glass-stage relative flex w-[210px] flex-col overflow-hidden rounded-lg border border-border-glass">
          <div className="glass-strong m-8 flex h-32 items-center justify-between rounded-sm px-8">
            <span className="inline-flex h-20 w-20 items-center justify-center rounded-sm bg-accent text-2xs font-semibold text-on-accent">
              В
            </span>
            <span className="glass-control inline-flex h-24 w-24 items-center justify-center rounded-full text-text">
              <Icon name="menu" size={16} />
            </span>
          </div>

          <div className="flex flex-col gap-8 px-12 pt-4">
            <div className="h-32 rounded-sm bg-backdrop-amber border border-border" />
            <div className="h-32 rounded-sm bg-backdrop-teal border border-border" />
          </div>

          <div
            data-open={open ? 'true' : 'false'}
            className="drawer-scrim absolute inset-0 bg-scrim"
          />
          <div
            data-open={open ? 'true' : 'false'}
            className="drawer-sheet glass-strong absolute top-4 bottom-4 left-4 flex w-[140px] flex-col justify-between rounded-md p-8"
          >
            <div className="flex flex-col gap-4">
              <span className="flex items-center justify-between text-xs font-semibold text-text">
                <span>Верес</span>
                <Icon name="x" size={16} className="text-text-muted" />
              </span>
              <span className="flex h-24 items-center justify-between rounded-sm bg-surface-active px-8 text-xs text-text">
                <span>Каталог</span>
                <span className="cur-dot" />
              </span>
              <span className="flex h-24 items-center px-8 text-xs text-text-muted">Колекції</span>
            </div>
            <span className="text-2xs text-text-muted">48 px рядки</span>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="button"
          data-component="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className={THUMB_TOGGLE_CLASS}
        >
          {open ? 'Шухляда: відкрита' : 'Шухляда: закрита'}
        </button>
      </div>
    </div>
  );
}

export function VariantThumbnail({ id }: { id: GalleryVariant['id'] }) {
  switch (id) {
    case 'H1':
      return <H1Thumb />;
    case 'H2':
      return <H2Thumb />;
    case 'H3':
      return <H3Thumb />;
    case 'S1':
      return <S1Thumb />;
    case 'S2':
      return <S2Thumb />;
    case 'S3':
      return <S3Thumb />;
  }
}
