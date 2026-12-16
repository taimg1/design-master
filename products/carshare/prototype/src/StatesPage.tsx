import type { ReactNode } from 'react';
import { Accordion } from './components/Accordion';
import { ArrowLink, Button, type ButtonVariant } from './components/Button';
import { CarCard, CarCardSkeleton } from './components/CarCard';
import { cx } from './components/cx';
import { SearchBar } from './components/SearchBar';
import { CARS } from './data/cars';
import { AudienceSplit, EarningsEstimate } from './sections/AudienceSplit';
import { CatalogEmpty, KindTabs, SortSelect } from './sections/CatalogGrid';
import { FAQ } from './sections/Faq';
import { HowItWorks } from './sections/HowItWorks';
import { Locations } from './sections/Locations';
import { Nav } from './sections/Nav';
import { Testimonials } from './sections/Testimonials';
import { Hero } from './sections/Hero';

// Every interactive component of the landing in each of its states, forced with data-force (see force-states.css),
// so the states can be reviewed side by side without interaction.

const WEEKEND = { from: new Date(2026, 11, 19), to: new Date(2026, 11, 21) };
const noop = () => {};
const COUNTS = { all: 6, hatch: 3, wagon: 2, suv: 1 };

function Sheet({ section, title, note, children, tone = 'light' }: {
  section: string; title: string; note?: string; children: ReactNode; tone?: 'light' | 'tray';
}) {
  return (
    <section data-section={section} className="border-t border-border px-16 py-80 tablet:px-40">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex max-w-text flex-col gap-8">
          <h2 className="tracking-display text-2xl">{title}</h2>
          {note && <p className="text-text-muted">{note}</p>}
        </header>
        <div className={cx(tone === 'tray' && 'rounded-lg bg-surface-alt p-16 tablet:p-24')}>{children}</div>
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
  { id: 'inverse', label: 'inverse (dark tray)', dark: true },
];
const BUTTON_STATES = ['default', 'hover', 'focus-visible', 'active', 'disabled', 'loading'] as const;

/** Replays the page motion: the hero entrance and the section reveals below it. */
function replay() {
  const html = document.documentElement;
  html.classList.remove('motion');
  document.querySelectorAll('[data-reveal]').forEach(el => el.removeAttribute('data-revealed'));
  requestAnimationFrame(() => requestAnimationFrame(() => {
    html.classList.add('motion');
    window.scrollTo({ top: document.getElementById('motion-demo')?.offsetTop ?? 0 });
    requestAnimationFrame(() => document.querySelectorAll('#motion-demo [data-reveal]').forEach(el => el.setAttribute('data-revealed', '')));
  }));
}

export function StatesPage() {
  return (
    <main>
      <Nav
        inFlow
        forceState="top"
        label="Навігація: вгорі сторінки"
        force={{ logo: 'focus-visible', owners: 'hover', how: 'current', cta: 'hover', menu: 'hover' }}
        caption={<>
          <h1 className="tracking-display text-3xl">Стани компонентів</h1>
          <p className="max-w-text pt-8 text-text-muted">Кожен інтерактивний компонент лендінгу в усіх станах, desktop і mobile. Спершу — навігація: вгорі сторінки, плаваюча після прокрутки, з відкритою панеллю «Авто», меню на телефоні.</p>
          <p className="pt-24 font-mono text-xs text-text-muted">top · logo focus-visible · «Як це працює» current · «Власникам» hover · CTA hover · «Меню» hover</p>
        </>}
      />
      <Nav
        inFlow
        forceState="floating"
        label="Навігація: плаваюча"
        force={{ faq: 'focus-visible', signin: 'hover', cars: 'hover', cta: 'focus-visible', menu: 'focus-visible' }}
        caption={<p className="pt-24 font-mono text-xs text-text-muted">floating · «Авто» hover · «Питання» focus-visible · «Увійти» hover · CTA focus-visible · «Меню» focus-visible</p>}
      />
      <Nav
        inFlow
        forceState="open"
        label="Навігація: панель «Авто»"
        caption={<p className="pt-24 font-mono text-xs text-text-muted">open (desktop): «Авто» expanded, panel = rail + three columns + photo card</p>}
      />
      <Nav staticMenu label="Навігація: меню відкрите" force={{ cars: 'current' }} caption={<p className="font-mono text-xs text-text-muted">phone menu open · «Авто» current</p>} />

      <Sheet section="search" title="Пошук" note="Порожній, заповнений, помилка (дата минула), немає дати повернення, пошук триває, відкритий вибір дат." tone="tray">
        <div className="grid grid-cols-1 gap-40">
          <State label="empty">
            <SearchBar label="Пошук: порожній" idPrefix="s-empty" initial={{ city: 'lviv', range: { from: null, to: null } }} onSearch={noop} />
          </State>
          <State label="filled · city hover">
            <SearchBar label="Пошук: заповнений" idPrefix="s-filled" initial={{ city: 'ivano-frankivsk', range: WEEKEND }} onSearch={noop} force={{ select: 'hover' }} />
          </State>
          <State label="error: pick-up date in the past · submit focus-visible" className="tablet:gap-56">
            <SearchBar
              label="Пошук: дата минула" idPrefix="s-error"
              initial={{ city: 'lviv', range: { from: new Date(2026, 11, 10), to: new Date(2026, 11, 12) } }}
              onSearch={noop}
              forceError={{ field: 'from', message: 'Ця дата вже минула — оберіть сьогодні або пізніше' }}
              force={{ submit: 'focus-visible' }}
            />
          </State>
          <State label="error: no return date · return focus-visible" className="tablet:gap-56">
            <SearchBar
              label="Пошук: немає дати повернення" idPrefix="s-error-2"
              initial={{ city: 'uzhhorod', range: { from: new Date(2026, 11, 19), to: null } }}
              onSearch={noop}
              forceError={{ field: 'to', message: 'Оберіть дату повернення' }}
              force={{ to: 'focus-visible' }}
            />
          </State>
          <State label="submitting (loading) · pick-up hover">
            <SearchBar label="Пошук: триває" idPrefix="s-loading" initial={{ city: 'lviv', range: WEEKEND }} onSearch={noop} submitting force={{ from: 'hover' }} />
          </State>
          <State label="date picker open">
            <SearchBar label="Пошук: вибір дат відкритий" idPrefix="s-open" initial={{ city: 'lviv', range: WEEKEND }} onSearch={noop} staticOpen />
          </State>
        </div>
      </Sheet>

      <Sheet section="form" title="Кнопки, посилання, вибір" note="Кожен варіант кнопки в усіх станах; посилання зі стрілкою; сортування; вкладки класів авто; калькулятор власника.">
        <div className="flex flex-col gap-24">
          {VARIANTS.map(v => (
            <div key={v.id} className={cx('flex flex-col gap-12 rounded-lg p-24', v.dark ? 'bg-surface-inverse text-text-inverse' : 'border border-border bg-bg')}>
              <p className={cx('font-mono text-xs', v.dark ? 'text-text-inverse-muted' : 'text-text-muted')}>{v.label}</p>
              <div className="flex flex-wrap items-center gap-16">
                {BUTTON_STATES.map(s => (
                  <div key={s} className="flex flex-col items-start gap-8">
                    <Button
                      variant={v.id}
                      data-force={['hover', 'focus-visible', 'active'].includes(s) ? s : undefined}
                      disabled={s === 'disabled'}
                      loading={s === 'loading'}
                    >
                      {s === 'loading' ? 'Шукаємо…' : v.id === 'ghost' ? 'Змінити дати' : v.id === 'secondary' ? 'Здати авто' : 'Знайти авто'}
                    </Button>
                    <span className={cx('font-mono text-xs', v.dark ? 'text-text-inverse-muted' : 'text-text-muted')}>{s}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 gap-24 desktop:grid-cols-2">
            <div className="flex flex-col gap-12 rounded-lg border border-border bg-bg p-24">
              <p className="font-mono text-xs text-text-muted">arrow link: default · hover · focus-visible · active</p>
              <div className="flex flex-wrap gap-x-24">
                {(['', 'hover', 'focus-visible', 'active'] as const).map(s => (
                  <ArrowLink key={s} href="#faq" data-force={s || undefined}>Усі 186 авто</ArrowLink>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-12 rounded-lg border border-border bg-bg p-24">
              <p className="font-mono text-xs text-text-muted">sort select: default · hover · focus-visible · disabled</p>
              <div className="flex flex-wrap gap-12">
                {(['', 'hover', 'focus-visible', 'disabled'] as const).map(st => (
                  <SortSelect key={st} value="price-asc" onChange={noop} label={`Сортування: ${st || 'default'}`}
                    force={st && st !== 'disabled' ? st : undefined} disabled={st === 'disabled'} />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-12 rounded-lg border border-border bg-bg p-24">
              <p className="font-mono text-xs text-text-muted">class tabs: «Усі» selected · «Седани» hover · «Універсали» focus-visible · «Позашляховики» active</p>
              <KindTabs value="all" onChange={noop} counts={COUNTS} force={{ hatch: 'hover', wagon: 'focus-visible', suv: 'active' }} />
              <p className="pt-12 font-mono text-xs text-text-muted">disabled while results load</p>
              <KindTabs value="all" onChange={noop} counts={COUNTS} disabled />
            </div>
            <div className="flex flex-col gap-12 rounded-lg border border-border bg-bg p-24">
              <p className="font-mono text-xs text-text-muted">owner estimate: select focus-visible · range hover</p>
              <EarningsEstimate force={{ select: 'focus-visible', range: 'hover' }} />
            </div>
          </div>
        </div>
      </Sheet>

      <Sheet section="catalog-grid" title="Картка авто" note="Звичайна, hover (фото 1,03 і підкреслення), фокус з клавіатури, зайнята на ці дати, завантаження.">
        <div className="grid grid-cols-1 gap-x-24 gap-y-56 tablet:grid-cols-2 desktop:grid-cols-3">
          <State label="default"><CarCard car={CARS[0]} days={2} /></State>
          <State label="hover"><CarCard car={CARS[1]} days={2} forceState="hover" /></State>
          <State label="focus-visible"><CarCard car={CARS[2]} days={2} forceState="focus-visible" /></State>
          <State label="unavailable"><CarCard car={CARS[3]} days={2} state="unavailable" /></State>
          <State label="loading skeleton"><CarCardSkeleton /></State>
        </div>
      </Sheet>

      <Sheet section="catalog-grid" title="Порожній каталог" note="Пошук у Рівному на вихідні: усі авто зайняті.">
        <CatalogEmpty cityId="rivne" from={WEEKEND.from} to={WEEKEND.to} onShowNeighbour={noop} onChangeDates={noop} />
      </Sheet>

      <Sheet section="faq" title="Питання" note="Відкрите, закрите, hover, фокус з клавіатури, натиснуте.">
        <div className="max-w-text">
          <Accordion items={FAQ.slice(0, 5)} initiallyOpen={[0]} force={{ 2: 'hover', 3: 'focus-visible', 4: 'active' }} />
          <p className="pt-12 font-mono text-xs text-text-muted">1 open · 2 closed · 3 hover · 4 focus-visible · 5 active</p>
        </div>
      </Sheet>

      <HowItWorks initiallyOpen={1} force={{ 0: 'hover', 2: 'focus-visible', 3: 'active' }} note="how-it-works · step 2 open · 1 hover · 3 focus-visible · 4 active" />

      <Locations onPick={noop} forceActive="ivano-frankivsk" force={{ 'ivano-frankivsk': 'hover', ternopil: 'focus-visible' }} note="locations · Івано-Франківськ hover (photo follows) · Тернопіль focus-visible" />

      <Testimonials initial={1} force={{ 0: 'hover', 2: 'focus-visible' }} note="testimonials · story 2 selected · 1 hover · 3 focus-visible" />

      <Sheet section="content" title="Рух" note="Поява hero (після Byredo): спершу текст, потім фото осідає в рамці, потім підіймається пошук. Нижче — поява секцій (600 / 900 мс, крок 150 мс). Без руху при prefers-reduced-motion і під автоматизацією, тож знімки стабільні.">
        <Button variant="ghost" onClick={replay}>Програти появу</Button>
      </Sheet>
      <div id="motion-demo">
        <Hero initial={{ city: 'lviv', range: WEEKEND }} onSearch={noop} submitting={false} />
        <AudienceSplit />
      </div>
    </main>
  );
}
