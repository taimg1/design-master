import { ArrowRight } from 'lucide-react';
import { useState, type ReactNode } from 'react';
import { Accordion } from './components/Accordion';
import { Button, ButtonLink, type ButtonVariant } from './components/Button';
import { CarCard, CarCardSkeleton } from './components/CarCard';
import { cx } from './components/cx';
import { Icon } from './components/Icon';
import { SearchBar } from './components/SearchBar';
import { CARS } from './data/cars';
import { CatalogGrid, CategoryTabs, SortSelect } from './sections/CatalogGrid';
import { FAQ } from './sections/Faq';
import { HowItWorks } from './sections/HowItWorks';
import { Nav } from './sections/Nav';

// Every interactive component of the landing in each of its states, forced with data-force (see force-states.css),
// so the states can be reviewed side by side without interaction.

const WEEKEND = { from: new Date(2026, 11, 19), to: new Date(2026, 11, 21) };
const noop = () => {};

function Sheet({ section, title, note, tone = 'light', children }: {
  section: string;
  title: string;
  note?: string;
  tone?: 'light' | 'dark';
  children: ReactNode;
}) {
  return (
    <section
      data-section={section}
      className={cx(
        'px-16 py-80 tablet:px-40',
        tone === 'dark' ? 'bg-surface-inverse text-text-inverse' : 'border-t border-border bg-bg text-text',
      )}
    >
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex max-w-text flex-col gap-8">
          <h2 className="font-heading text-2xl font-medium tracking-display">{title}</h2>
          {note && <p className={tone === 'dark' ? 'text-text-inverse-muted' : 'text-text-muted'}>{note}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

function State({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <figure className={cx('flex min-w-0 flex-col gap-12', className)}>
      <figcaption className="font-mono text-xs text-text-muted">{label}</figcaption>
      {children}
    </figure>
  );
}

const VARIANTS: Array<{ id: ButtonVariant; label: string; dark?: boolean }> = [
  { id: 'primary', label: 'primary' },
  { id: 'secondary', label: 'secondary' },
  { id: 'ghost', label: 'ghost' },
  { id: 'inverse', label: 'inverse', dark: true },
  { id: 'inverse-ghost', label: 'inverse-ghost', dark: true },
];
const BUTTON_STATES = ['default', 'hover', 'focus-visible', 'active', 'disabled', 'loading'] as const;

export function StatesPage() {
  const [revealKey, setRevealKey] = useState(0);

  return (
    <main>
      <Nav
        label="Навігація: базовий стан"
        force={{ logo: 'focus-visible', cars: 'current', owners: 'hover', signin: 'hover', cta: 'hover', menu: 'hover' }}
        caption={
          <div className="flex flex-col gap-8 pb-16">
            <p className="font-mono text-xs text-text-muted uppercase">carshare / etalon-light</p>
            <h1 className="font-heading text-3xl font-medium tracking-display text-text">Стани компонентів</h1>
            <p className="max-w-text text-base text-text-muted">
              Кожен інтерактивний компонент лендінгу в усіх станах поруч без взаємодії. Першою — навігація: базова панель, розкрита панель міст і мобільне меню.
            </p>
            <p className="pt-8 font-mono text-xs text-text-muted">
              default · logo focus-visible · «Авто» current · «Власникам» hover · «Увійти» hover · CTA hover · «Меню» hover
            </p>
          </div>
        }
      />

      <Nav
        staticMega
        label="Навігація: панель міст відкрита"
        force={{ cities: 'hover', faq: 'focus-visible' }}
        caption={
          <p className="pb-16 font-mono text-xs text-text-muted">
            cities panel open · Arc&apos;teryx mega menu (rail + 7 cities + promo photo) · «Питання» focus-visible
          </p>
        }
      />

      <Nav
        staticMenu
        label="Навігація: мобільне меню відкрите"
        force={{ cars: 'current' }}
        caption={<p className="font-mono text-xs text-text-muted">mobile menu open · «Авто» current</p>}
      />

      <Sheet
        section="search"
        title="Пошук"
        note="Порожній, заповнений, помилка (дата минула або немає дати повернення), пошук триває, відкритий вибір дат."
      >
        <div className="grid grid-cols-1 gap-40">
          <State label="empty">
            <SearchBar
              bordered
              label="Пошук авто: порожній"
              idPrefix="s-empty"
              initial={{ city: 'lviv', range: { from: null, to: null } }}
              onSearch={noop}
            />
          </State>
          <State label="filled · city select hover">
            <SearchBar
              bordered
              label="Пошук авто: заповнений"
              idPrefix="s-filled"
              initial={{ city: 'ivano-frankivsk', range: WEEKEND }}
              onSearch={noop}
              force={{ select: 'hover' }}
            />
          </State>
          <State label="error: dates in the past · submit focus-visible">
            <SearchBar
              bordered
              label="Пошук авто: помилка, дата минула"
              idPrefix="s-error"
              initial={{ city: 'lviv', range: { from: new Date(2026, 11, 10), to: new Date(2026, 11, 12) } }}
              onSearch={noop}
              forceError="Ця дата вже минула — оберіть сьогодні або пізніше"
              force={{ submit: 'focus-visible' }}
            />
          </State>
          <State label="error: return date missing · dates focus-visible">
            <SearchBar
              bordered
              label="Пошук авто: помилка, немає дати повернення"
              idPrefix="s-error-2"
              initial={{ city: 'uzhhorod', range: { from: new Date(2026, 11, 19), to: null } }}
              onSearch={noop}
              forceError="Оберіть дату повернення"
              force={{ dates: 'focus-visible' }}
            />
          </State>
          <State label="submitting (loading)">
            <SearchBar
              bordered
              label="Пошук авто: пошук триває"
              idPrefix="s-loading"
              initial={{ city: 'lviv', range: WEEKEND }}
              onSearch={noop}
              submitting
            />
          </State>
          <State label="date picker open · dates hover">
            <SearchBar
              bordered
              label="Пошук авто: вибір дат відкритий"
              idPrefix="s-open"
              initial={{ city: 'lviv', range: WEEKEND }}
              onSearch={noop}
              staticOpen
              force={{ dates: 'hover' }}
            />
          </State>
        </div>
      </Sheet>

      <Sheet section="form" title="Кнопки, фільтри й посилання" note="Усі варіанти кнопок у шести станах; таби категорій, сортування, посилання та поява елементів.">
        <div className="flex flex-col gap-24">
          {VARIANTS.map(v => (
            <div
              key={v.id}
              className={cx(
                'flex flex-col gap-16 rounded-lg p-24',
                v.dark ? 'bg-surface-inverse text-text-inverse' : 'border border-border bg-surface text-text',
              )}
            >
              <p className={cx('font-mono text-xs uppercase', v.dark ? 'text-text-inverse-muted' : 'text-text-muted')}>
                {v.label}
              </p>
              <div className="flex flex-wrap items-center gap-16">
                {BUTTON_STATES.map(s => (
                  <div key={s} className="flex flex-col items-start gap-8">
                    <Button
                      variant={v.id}
                      data-force={['hover', 'focus-visible', 'active'].includes(s) ? s : undefined}
                      disabled={s === 'disabled'}
                      loading={s === 'loading'}
                    >
                      {s === 'loading' ? 'Шукаємо…' : v.id === 'ghost' || v.id === 'inverse-ghost' ? 'Здати авто' : 'Знайти авто'}
                    </Button>
                    <span className={cx('font-mono text-xs', v.dark ? 'text-text-inverse-muted' : 'text-text-muted')}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 gap-24 desktop:grid-cols-2">
            <div className="flex flex-col gap-16 rounded-lg border border-border bg-surface p-24">
              <p className="font-mono text-xs text-text-muted uppercase">category tabs · selected / hover / focus-visible</p>
              <CategoryTabs value="all" onChange={noop} force={{ auto: 'hover', manual: 'focus-visible' }} />
              <p className="font-mono text-xs text-text-muted uppercase">sort select · default / hover / focus-visible / disabled</p>
              <div className="flex flex-wrap gap-12">
                {(['', 'hover', 'focus-visible', 'disabled'] as const).map(st => (
                  <SortSelect
                    key={st}
                    value="price-asc"
                    onChange={noop}
                    label={`Сортування: ${st || 'default'}`}
                    force={st && st !== 'disabled' ? st : undefined}
                    disabled={st === 'disabled'}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-16 rounded-lg border border-border bg-surface p-24">
              <div className="flex flex-col gap-12">
                <p className="font-mono text-xs text-text-muted uppercase">arrow link · default / hover / focus-visible / active</p>
                <div className="flex flex-wrap gap-24">
                  {(['', 'hover', 'focus-visible', 'active'] as const).map(s => (
                    <a
                      key={s}
                      href="#faq"
                      data-component="link"
                      data-force={s || undefined}
                      className="group inline-flex items-center gap-8 rounded-sm py-12 text-base font-medium text-text underline-offset-4 hover:underline active:text-text-muted"
                    >
                      <span>Усі 186 авто</span>
                      <Icon as={ArrowRight} size={18} className="transition-transform duration-(--duration-fast) ease-out group-hover:translate-x-4" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-12 border-t border-border pt-16">
                <p className="font-mono text-xs text-text-muted uppercase">button link (ghost) · default / hover / focus-visible</p>
                <div className="flex flex-wrap items-center gap-12">
                  <ButtonLink href="#cars" variant="ghost">Показати всі 186 авто</ButtonLink>
                  <ButtonLink href="#cars" variant="ghost" data-force="hover">Показати всі 186 авто</ButtonLink>
                  <ButtonLink href="#cars" variant="ghost" data-force="focus-visible">Показати всі 186 авто</ButtonLink>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-16 border-t border-border pt-16">
                <Button variant="ghost" size="sm" onClick={() => setRevealKey(k => k + 1)}>
                  Програти появу
                </Button>
                <p key={revealKey} className={cx('font-mono text-xs text-text-muted', revealKey > 0 && 'rv-play')}>
                  UI 200 мс ease-out · появи 600 / 900 мс · без руху при prefers-reduced-motion
                </p>
              </div>
            </div>
          </div>
        </div>
      </Sheet>

      <Sheet section="how-it-works" title="Кроки (акордеон)" note="Перший відкритий, решта закриті; hover на другому, focus-visible на третьому.">
        <div className="max-w-text">
          <HowItWorks compact initialStep={0} force={{ 1: 'hover', 2: 'focus-visible' }} />
          <p className="pt-12 font-mono text-xs text-text-muted">01 open · 02 closed + hover · 03 closed + focus-visible · 04 closed</p>
        </div>
      </Sheet>

      <Sheet section="catalog-grid" title="Картка авто" note="Звичайна, hover (масштаб фото 1.03 + підкреслення), фокус з клавіатури, зайнята на ці дати, скелетон завантаження.">
        <div className="grid grid-cols-1 gap-x-24 gap-y-40 tablet:grid-cols-2 desktop:grid-cols-3">
          <State label="default · fast reply badge"><CarCard car={CARS[0]} days={2} /></State>
          <State label="hover · zoom 1.03"><CarCard car={CARS[1]} days={2} forceState="hover" /></State>
          <State label="focus-visible"><CarCard car={CARS[2]} days={2} forceState="focus-visible" /></State>
          <State label="unavailable"><CarCard car={CARS[3]} days={2} state="unavailable" /></State>
          <State label="loading skeleton"><CarCardSkeleton /></State>
        </div>
      </Sheet>

      <CatalogGrid status="empty" cityId="rivne" from={WEEKEND.from} to={WEEKEND.to} onShowNeighbour={noop} onChangeDates={noop} />

      <Sheet section="faq" title="Питання" note="Відкрите, закрите, hover, фокус з клавіатури, натиснуте.">
        <div className="max-w-text">
          <Accordion
            items={FAQ.slice(0, 5)}
            initiallyOpen={[0]}
            force={{ 2: 'hover', 3: 'focus-visible', 4: 'active' }}
          />
          <p className="pt-12 font-mono text-xs text-text-muted">1 open · 2 closed · 3 hover · 4 focus-visible · 5 active</p>
        </div>
      </Sheet>
    </main>
  );
}
