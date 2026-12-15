import { ArrowRight, Search } from 'lucide-react';
import type { ReactNode } from 'react';
import { Accordion } from './components/Accordion';
import { Button, ButtonLink, type ButtonVariant } from './components/Button';
import { CarCard, CarCardSkeleton } from './components/CarCard';
import { cx } from './components/cx';
import { Icon } from './components/Icon';
import { SearchBar } from './components/SearchBar';
import { CARS } from './data/cars';
import { CatalogGrid, SortSelect } from './sections/CatalogGrid';
import { FAQ } from './sections/Faq';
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
      className={cx('px-24 py-64 tablet:px-40', tone === 'dark' ? 'bg-surface-inverse text-text-inverse' : 'border-t border-border')}
    >
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex max-w-text flex-col gap-8">
          <h2 className="tracking-display text-2xl">{title}</h2>
          {note && <p className={tone === 'dark' ? 'text-text-inverse' : 'text-text-muted'}>{note}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

function State({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <figure className={cx('flex min-w-0 flex-col gap-12', className)}>
      <figcaption className="font-mono text-xs">{label}</figcaption>
      {children}
    </figure>
  );
}

const VARIANTS: Array<{ id: ButtonVariant; label: string; dark?: boolean }> = [
  { id: 'primary', label: 'primary' },
  { id: 'secondary', label: 'secondary' },
  { id: 'ghost', label: 'ghost' },
  { id: 'on-photo', label: 'on-photo', dark: true },
  { id: 'inverse', label: 'inverse', dark: true },
];
const BUTTON_STATES = ['default', 'hover', 'focus-visible', 'active', 'disabled', 'loading'] as const;

export function StatesPage() {
  return (
    <main>
      <Nav
        inlineBar
        forceCompact={false}
        label="Навігація: над фото"
        force={{ logo: 'focus-visible', cars: 'current', owners: 'hover', cta: 'hover', menu: 'hover' }}
        caption={<>
          <h1 className="tracking-display text-2xl">Стани компонентів</h1>
          <p className="max-w-text pt-8">Кожен інтерактивний компонент лендінгу в усіх станах. Першою — навігація: над фото, компактна після hero, меню нижче desktop.</p>
          <p className="pt-24 font-mono text-xs">over-photo · logo focus-visible · «Авто» current · «Власникам» hover · CTA hover · «Меню» hover</p>
        </>}
      />
      <Nav
        inlineBar
        forceCompact
        label="Навігація: компактна"
        force={{ how: 'current', faq: 'focus-visible', signin: 'hover', cta: 'focus-visible', menu: 'focus-visible' }}
        caption={<p className="font-mono text-xs">compact · «Як це працює» current · «Питання» focus-visible · «Увійти» hover · CTA focus-visible · «Меню» focus-visible</p>}
      />
      <Nav
        staticMenu
        label="Навігація: меню відкрите"
        force={{ cars: 'current' }}
        caption={<p className="font-mono text-xs">menu open below desktop · «Авто» current</p>}
      />

      <Sheet section="search" title="Пошук" note="Порожній, заповнений, помилка (дата минула), пошук триває, відкритий вибір дат." tone="dark">
        <div className="grid grid-cols-1 gap-40">
          <State label="empty">
            <SearchBar label="Пошук авто: порожній" idPrefix="s-empty" initial={{ city: 'lviv', range: { from: null, to: null } }} onSearch={noop} />
          </State>
          <State label="filled · city select hover">
            <SearchBar label="Пошук авто: заповнений" idPrefix="s-filled" initial={{ city: 'ivano-frankivsk', range: WEEKEND }} onSearch={noop} force={{ select: 'hover' }} />
          </State>
          <State label="error: dates in the past · submit focus-visible">
            <SearchBar
              label="Пошук авто: помилка, дата минула" idPrefix="s-error"
              initial={{ city: 'lviv', range: { from: new Date(2026, 11, 10), to: new Date(2026, 11, 12) } }}
              onSearch={noop}
              forceError="Ця дата вже минула — оберіть сьогодні або пізніше"
              force={{ submit: 'focus-visible' }}
            />
          </State>
          <State label="error: return date missing · dates focus-visible" className="pt-24">
            <SearchBar
              label="Пошук авто: помилка, немає дати повернення" idPrefix="s-error-2"
              initial={{ city: 'uzhhorod', range: { from: new Date(2026, 11, 19), to: null } }}
              onSearch={noop}
              forceError="Оберіть дату повернення"
              force={{ dates: 'focus-visible' }}
            />
          </State>
          <State label="submitting (loading)" className="pt-24">
            <SearchBar label="Пошук авто: пошук триває" idPrefix="s-loading" initial={{ city: 'lviv', range: WEEKEND }} onSearch={noop} submitting />
          </State>
          <State label="date picker open · dates hover">
            <SearchBar label="Пошук авто: вибір дат відкритий" idPrefix="s-open" initial={{ city: 'lviv', range: WEEKEND }} onSearch={noop} staticOpen force={{ dates: 'hover' }} />
          </State>
        </div>
      </Sheet>

      <Sheet section="form" title="Кнопки й поля" note="Кожен варіант кнопки в усіх станах; select і посилання.">
        <div className="flex flex-col gap-24">
          {VARIANTS.map(v => (
            <div key={v.id} className={cx('flex flex-col gap-12 rounded-md p-24', v.dark ? 'bg-surface-inverse text-text-inverse' : 'bg-surface-alt')}>
              <p className="font-mono text-xs">{v.label}</p>
              <div className="flex flex-wrap items-center gap-16">
                {BUTTON_STATES.map(s => (
                  <div key={s} className="flex flex-col items-start gap-8">
                    <Button
                      variant={v.id}
                      data-force={['hover', 'focus-visible', 'active'].includes(s) ? s : undefined}
                      disabled={s === 'disabled'}
                      loading={s === 'loading'}
                    >
                      {v.id === 'primary' && <Icon as={Search} size={18} />}
                      {s === 'loading' ? 'Шукаємо…' : v.id === 'ghost' ? 'Змінити дати' : 'Знайти авто'}
                    </Button>
                    <span className="font-mono text-xs">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 gap-24 tablet:grid-cols-2">
            <div className="flex flex-col gap-12 rounded-md bg-surface-alt p-24">
              <p className="font-mono text-xs">sort select: default · hover · focus-visible · disabled</p>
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
            <div className="flex flex-col gap-12 rounded-md bg-surface-alt p-24">
              <p className="font-mono text-xs">text link: default · hover · focus-visible · active</p>
              <div className="flex flex-wrap gap-24">
                {(['', 'hover', 'focus-visible', 'active'] as const).map(s => (
                  <a
                    key={s}
                    href="#faq"
                    data-component="link"
                    data-force={s || undefined}
                    className="inline-flex items-center gap-8 rounded-sm py-12 font-semibold underline underline-offset-4 hover:text-accent-hover active:text-text-muted"
                  >
                    Усі авто на карті <Icon as={ArrowRight} size={18} />
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-16">
            <ButtonLink href="#cars" variant="secondary" data-force="hover">Показати всі 186 авто · hover</ButtonLink>
          </div>
        </div>
      </Sheet>

      <Sheet section="catalog-grid" title="Картка авто" note="Звичайна, hover, фокус з клавіатури, зайнята на ці дати, завантаження.">
        <div className="grid grid-cols-1 gap-24 tablet:grid-cols-2 desktop:grid-cols-3">
          <State label="default"><CarCard car={CARS[0]} days={2} /></State>
          <State label="hover"><CarCard car={CARS[1]} days={2} forceState="hover" /></State>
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
          <p className="pt-12 font-mono text-xs">1 open · 2 closed · 3 hover · 4 focus-visible · 5 active</p>
        </div>
      </Sheet>
    </main>
  );
}
