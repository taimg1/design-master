import { Button } from '../components/Button';
import { GalleryFooterBar } from '../components/GalleryFooterBar';
import { GalleryTopBar } from '../components/GalleryTopBar';
import { Icon } from '../components/Icons';
import { SearchPill } from '../components/SearchPill';
import { MEGA_MENU_DATA } from '../data/siteData';

export function StatesPage() {
  const mega = MEGA_MENU_DATA.catalog;

  return (
    <div className="page-container px-12 tablet:px-24">
      <GalleryTopBar current="STATES" />

      <main id="main-content" className="flex flex-col gap-48 pt-32 pb-48">
        <section data-section="content" className="flex max-w-[760px] flex-col gap-12">
          <p className="text-2xs font-medium uppercase tracking-caps text-text">
            L1 · Матриця станів · nav-gallery / glass-dark
          </p>
          <h1 className="text-2xl tablet:text-3xl font-medium tracking-display text-text">
            Усі інтерактивні компоненти в кожному стані
          </h1>
          <p className="max-w-[62ch] text-base text-text">
            Стани default, hover, focus-visible, active/current і disabled показані поруч над скляним тлом, щоб перевіряти контраст, фокус-кільце й оптичну узгодженість без взаємодії.
          </p>
        </section>

        {/* 1. Nav links across all 4 surfaces */}
        <section data-section="content" className="flex flex-col gap-16">
          <div className="flex flex-col gap-4">
            <p className="text-2xs font-medium uppercase tracking-caps text-text">nav-link</p>
            <h2 className="text-xl font-medium text-text">Пункти навігації на склі над тлом</h2>
          </div>

          <div className="glass-stage flex flex-col gap-16 rounded-xl border border-border-glass p-16 tablet:p-24">
            <div className="hidden desktop:grid grid-cols-[160px_repeat(5,1fr)] gap-16 px-20 text-sm text-text">
              <span />
              <span>звичайний</span>
              <span>наведення</span>
              <span>фокус</span>
              <span>поточний</span>
              <span>недоступний</span>
            </div>

            {/* Header pill link */}
            <div className="glass-strong grid grid-cols-2 desktop:grid-cols-[160px_repeat(5,1fr)] items-center gap-16 rounded-xl p-16 tablet:px-20">
              <span className="col-span-2 desktop:col-span-1 text-sm font-medium text-text">
                Посилання хедера
              </span>
              <span>
                <a href="#top" data-component="nav-link" className="nav-pill-link">
                  Журнал
                </a>
              </span>
              <span>
                <a href="#top" data-component="nav-link" data-force="hover" className="nav-pill-link">
                  Журнал
                </a>
              </span>
              <span>
                <a href="#top" data-component="nav-link" data-force="focus-visible" className="nav-pill-link">
                  Журнал
                </a>
              </span>
              <span>
                <a href="#top" data-component="nav-link" aria-current="page" className="nav-pill-link">
                  Журнал
                  <span className="cur-dot" aria-hidden="true" />
                </a>
              </span>
              <span>
                <span role="link" aria-disabled="true" data-component="nav-link" className="nav-pill-link">
                  Журнал
                </span>
              </span>
            </div>

            {/* Rail icon item */}
            <div className="glass-strong grid grid-cols-2 desktop:grid-cols-[160px_repeat(5,1fr)] items-center gap-16 rounded-xl p-16 tablet:px-20">
              <span className="col-span-2 desktop:col-span-1 text-sm font-medium text-text">
                Пункт рейки (64 px)
              </span>
              <span>
                <a href="#top" aria-label="Журнал" data-component="nav-link" className="rail-item">
                  <Icon name="newspaper" size={18} />
                </a>
              </span>
              <span>
                <a href="#top" aria-label="Журнал" data-component="nav-link" data-force="hover" className="rail-item">
                  <Icon name="newspaper" size={18} />
                  <span role="tooltip" className="rail-tip glass-strong">
                    Журнал
                  </span>
                </a>
              </span>
              <span>
                <a href="#top" aria-label="Журнал" data-component="nav-link" data-force="focus-visible" className="rail-item">
                  <Icon name="newspaper" size={18} />
                </a>
              </span>
              <span>
                <a href="#top" aria-label="Журнал" data-component="nav-link" aria-current="page" className="rail-item">
                  <Icon name="newspaper" size={18} />
                </a>
              </span>
              <span>
                <span role="link" aria-disabled="true" aria-label="Журнал" data-component="nav-link" className="rail-item">
                  <Icon name="newspaper" size={18} />
                </span>
              </span>
            </div>

            {/* Panel row */}
            <div className="glass-panel grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-[160px_repeat(5,1fr)] items-center gap-16 rounded-xl p-16 tablet:px-20">
              <span className="tablet:col-span-2 desktop:col-span-1 text-sm font-medium text-text">
                Рядок панелі (40 px)
              </span>
              <a href="#top" data-component="nav-link" className="side-row">
                <Icon name="newspaper" size={18} />
                <span>Журнал</span>
              </a>
              <a href="#top" data-component="nav-link" data-force="hover" className="side-row">
                <Icon name="newspaper" size={18} />
                <span>Журнал</span>
              </a>
              <a href="#top" data-component="nav-link" data-force="focus-visible" className="side-row">
                <Icon name="newspaper" size={18} />
                <span>Журнал</span>
              </a>
              <a href="#top" data-component="nav-link" aria-current="page" className="side-row">
                <Icon name="newspaper" size={18} />
                <span className="inline-flex items-center gap-8">
                  Журнал
                  <span className="cur-dot" aria-hidden="true" />
                </span>
              </a>
              <span role="link" aria-disabled="true" data-component="nav-link" className="side-row">
                <Icon name="newspaper" size={18} />
                <span>Журнал</span>
              </span>
            </div>

            {/* Mobile drawer row 48px */}
            <div className="glass-strong grid grid-cols-1 tablet:grid-cols-2 desktop:grid-cols-[160px_repeat(5,1fr)] items-center gap-16 rounded-xl p-16 tablet:px-20">
              <span className="tablet:col-span-2 desktop:col-span-1 text-sm font-medium text-text">
                Рядок шухляди (48 px)
              </span>
              <a href="#top" data-component="nav-link" className="drawer-row">
                <Icon name="layers" size={18} />
                <span>Колекції</span>
              </a>
              <a href="#top" data-component="nav-link" data-force="hover" className="drawer-row">
                <Icon name="layers" size={18} />
                <span>Колекції</span>
              </a>
              <a href="#top" data-component="nav-link" data-force="focus-visible" className="drawer-row">
                <Icon name="layers" size={18} />
                <span>Колекції</span>
              </a>
              <a href="#top" data-component="nav-link" aria-current="page" className="drawer-row">
                <Icon name="layers" size={18} />
                <span className="inline-flex items-center gap-8">
                  Колекції
                  <span className="cur-dot" aria-hidden="true" />
                </span>
              </a>
              <span role="link" aria-disabled="true" data-component="nav-link" className="drawer-row">
                <Icon name="layers" size={18} />
                <span>Колекції</span>
              </span>
            </div>
          </div>
        </section>

        {/* 2. Buttons matrix */}
        <section data-section="content" className="flex flex-col gap-16">
          <div className="flex flex-col gap-4">
            <p className="text-2xs font-medium uppercase tracking-caps text-text">button</p>
            <h2 className="text-xl font-medium text-text">Кнопки в усіх станах</h2>
          </div>

          <div className="flex flex-col gap-20 rounded-xl border border-border bg-surface p-20 tablet:p-24">
            <div className="grid grid-cols-2 desktop:grid-cols-[140px_repeat(5,1fr)] items-center gap-12">
              <span className="hidden desktop:block" />
              <span className="hidden desktop:block text-xs text-text-muted">звичайна</span>
              <span className="hidden desktop:block text-xs text-text-muted">наведення</span>
              <span className="hidden desktop:block text-xs text-text-muted">фокус</span>
              <span className="hidden desktop:block text-xs text-text-muted">натиснута</span>
              <span className="hidden desktop:block text-xs text-text-muted">недоступна</span>

              <span className="col-span-2 desktop:col-span-1 text-xs text-text-muted">Головна (лайм)</span>
              <Button variant="primary">Почати</Button>
              <Button variant="primary" forceState="hover">Почати</Button>
              <Button variant="primary" forceState="focus-visible">Почати</Button>
              <Button variant="primary" forceState="active">Почати</Button>
              <Button variant="primary" disabled>Почати</Button>

              <span className="col-span-2 desktop:col-span-1 text-xs text-text-muted">Друга (скло)</span>
              <Button variant="secondary">Колекції</Button>
              <Button variant="secondary" forceState="hover">Колекції</Button>
              <Button variant="secondary" forceState="focus-visible">Колекції</Button>
              <Button variant="secondary" forceState="active">Колекції</Button>
              <Button variant="secondary" disabled>Колекції</Button>

              <span className="col-span-2 desktop:col-span-1 text-xs text-text-muted">Прозора</span>
              <Button variant="ghost">Скасувати</Button>
              <Button variant="ghost" forceState="hover">Скасувати</Button>
              <Button variant="ghost" forceState="focus-visible">Скасувати</Button>
              <Button variant="ghost" forceState="active">Скасувати</Button>
              <Button variant="ghost" disabled>Скасувати</Button>

              <span className="col-span-2 desktop:col-span-1 text-xs text-text-muted">Іконка</span>
              <span>
                <Button variant="icon" aria-label="Пошук">
                  <Icon name="search" size={18} />
                </Button>
              </span>
              <span>
                <Button variant="icon" forceState="hover" aria-label="Пошук при наведенні">
                  <Icon name="search" size={18} />
                </Button>
              </span>
              <span>
                <Button variant="icon" forceState="focus-visible" aria-label="Пошук у фокусі">
                  <Icon name="search" size={18} />
                </Button>
              </span>
              <span>
                <Button variant="icon" badge={3} aria-label="Сповіщення, 3 нові">
                  <Icon name="bell" size={18} />
                </Button>
              </span>
              <span>
                <Button variant="icon" disabled aria-label="Недоступна іконка">
                  <Icon name="search" size={18} />
                </Button>
              </span>
            </div>
          </div>
        </section>

        {/* 3. Search bar & Accordion states */}
        <section data-section="content" className="grid grid-cols-1 gap-24 desktop:grid-cols-2">
          <div className="flex flex-col gap-16 rounded-xl border border-border bg-surface p-24">
            <div className="flex flex-col gap-4">
              <p className="text-2xs font-medium uppercase tracking-caps text-text-muted">search-bar</p>
              <h2 className="text-lg font-medium text-text">Поле пошуку у склі</h2>
            </div>
            <div className="flex flex-col gap-12">
              <SearchPill placeholder="Звичайний стан" shortcut="⌘K" ariaLabel="Пошук звичайний" />
              <SearchPill placeholder="Наведення" shortcut="⌘K" forceState="hover" ariaLabel="Пошук наведення" />
              <SearchPill placeholder="Фокус з клавіатури" shortcut="⌘K" forceState="focus-visible" ariaLabel="Пошук у фокусі" />
              <SearchPill value="Лляна постіль" onChange={() => {}} ariaLabel="Пошук заповнений" />
              <SearchPill value="Неіснуючий артикул" error="У каталозі немає такого запиту" ariaLabel="Пошук помилка" />
              <SearchPill placeholder="Недоступне поле" shortcut="⌘K" disabled ariaLabel="Пошук недоступний" />
            </div>
          </div>

          <div className="flex flex-col gap-16 rounded-xl border border-border bg-surface p-24">
            <div className="flex flex-col gap-4">
              <p className="text-2xs font-medium uppercase tracking-caps text-text-muted">accordion</p>
              <h2 className="text-lg font-medium text-text">Заголовки груп (S2)</h2>
            </div>
            <div className="glass-stage flex flex-col gap-12 rounded-xl border border-border-glass p-16">
              <div className="glass-panel flex flex-col gap-8 rounded-xl p-12">
                <button
                  type="button"
                  data-component="accordion"
                  aria-expanded="true"
                  className="flex h-48 tablet:h-40 items-center justify-between rounded-md px-12 text-sm font-semibold text-text"
                >
                  <span>Відкрита група</span>
                  <Icon name="chevron-down" size={16} className="text-text-muted" />
                </button>
                <button
                  type="button"
                  data-component="accordion"
                  aria-expanded="false"
                  className="flex h-48 tablet:h-40 items-center justify-between rounded-md px-12 text-sm font-semibold text-text"
                >
                  <span>Згорнута група</span>
                  <Icon name="chevron-down" size={16} className="-rotate-90 text-text-muted" />
                </button>
                <button
                  type="button"
                  data-component="accordion"
                  data-force="hover"
                  aria-expanded="true"
                  className="flex h-48 tablet:h-40 items-center justify-between rounded-md bg-surface-hover px-12 text-sm font-semibold text-text"
                >
                  <span>Наведення на групу</span>
                  <Icon name="chevron-down" size={16} className="text-text-muted" />
                </button>
                <button
                  type="button"
                  data-component="accordion"
                  data-force="focus-visible"
                  aria-expanded="true"
                  className="flex h-48 tablet:h-40 items-center justify-between rounded-md px-12 text-sm font-semibold text-text"
                >
                  <span>Фокус з клавіатури</span>
                  <Icon name="chevron-down" size={16} className="text-text-muted" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Open Mega Menu snapshot (surface-glass-strong over content) */}
        <section data-section="content" className="flex flex-col gap-16">
          <div className="flex flex-col gap-4">
            <p className="text-2xs font-medium uppercase tracking-caps text-text">menu · H2</p>
            <h2 className="text-xl font-medium text-text">Відкрите мегаменю на сильному склі</h2>
          </div>

          <div className="glass-stage rounded-xl border border-border-glass p-16 tablet:p-24">
            <div
              data-component="menu"
              className="glass-strong grid grid-cols-1 gap-24 rounded-xl p-20 desktop:grid-cols-[248px_1fr_1fr_264px]"
            >
              <div className="flex flex-col gap-4 desktop:border-r desktop:border-border desktop:pr-16">
                <p className="px-12 pb-4 text-2xs font-medium uppercase tracking-caps text-text-muted">
                  {mega.label}
                </p>
                {mega.rail.slice(0, 3).map((entry, idx) => (
                  <span
                    key={entry.id}
                    data-component="nav-link"
                    aria-current={idx === 0 ? 'page' : undefined}
                    className="side-row justify-between"
                  >
                    <span className="inline-flex items-center gap-8">
                      <span>{entry.label}</span>
                      {idx === 0 && <span className="cur-dot" aria-hidden="true" />}
                    </span>
                    {entry.badge && (
                      <span className="inline-flex h-20 min-w-20 items-center justify-center rounded-full bg-surface-active px-8 text-2xs font-semibold text-text">
                        {entry.badge}
                      </span>
                    )}
                  </span>
                ))}
                <span role="link" aria-disabled="true" data-component="nav-link" className="side-row">
                  Індивідуальний пошив
                </span>
              </div>

              {mega.columns.map((col) => (
                <div key={col.heading} className="flex flex-col gap-8">
                  <p className="px-12 text-2xs font-medium uppercase tracking-caps text-text-muted">
                    {col.heading}
                  </p>
                  <div className="flex flex-col gap-4">
                    {col.links.slice(0, 3).map((link) => (
                      <a
                        key={link.id}
                        href="./h2.html"
                        data-component="nav-link"
                        className="flex flex-col gap-4 rounded-md px-12 py-8 hover:bg-surface-hover"
                      >
                        <span className="text-sm font-medium text-text">{link.label}</span>
                        <span className="text-xs text-text-muted">{link.note}</span>
                      </a>
                    ))}
                  </div>
                </div>
              ))}

              <div className="bg-backdrop-teal flex flex-col justify-between gap-16 rounded-lg border border-border-glass p-20 text-text">
                <div className="flex flex-col gap-8">
                  <p className="text-2xs font-medium uppercase tracking-caps text-text">
                    {mega.feature.eyebrow}
                  </p>
                  <h3 className="text-lg font-medium text-text">{mega.feature.title}</h3>
                  <p className="text-sm text-text">{mega.feature.description}</p>
                </div>
                <div>
                  <Button href="./h2.html" variant="secondary">
                    {mega.feature.ctaLabel}
                    <Icon name="arrow-right" size={16} />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <GalleryFooterBar currentVariant="STATES" />
      </main>
    </div>
  );
}
