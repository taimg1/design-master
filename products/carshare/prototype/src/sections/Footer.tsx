import { CITIES } from '../data/cities';

const PRIMARY = ['Як це працює', 'Страхування й депозит', 'Здати авто', 'Питання й відповіді'];
const GROUPS = [
  { title: 'Орендарям', links: ['Вимоги до водія', 'Поїздки за кордон', 'Скасування', 'Подарункові сертифікати'] },
  { title: 'Власникам', links: ['Скільки можна заробити', 'Вимоги до авто', 'Виплати', 'Страховий випадок'] },
  { title: 'Поруч', links: ['Про нас', 'Вакансії', 'Блог', 'Для преси'] },
];

const link =
  'rounded-sm underline decoration-transparent underline-offset-4 transition duration-(--duration-fast) ease-out ' +
  'hover:decoration-current active:text-text-inverse-muted focus-visible:outline-text-inverse';

/**
 * Rivian (footer): three link tiers in three sizes — the cities as the largest footer type, then the main pages,
 * then small grouped columns; legal and region on a hairline row below. Wander: audience columns (renters, owners).
 * Dark with the muted light grey of Rivian's footer for the quiet tiers.
 */
export function Footer() {
  return (
    <footer data-section="footer" className="bg-surface-inverse px-16 pt-80 pb-40 text-text-inverse tablet:px-40">
      <div className="mx-auto flex max-w-page flex-col gap-56">
        <div className="grid grid-cols-2 gap-x-24 gap-y-40 desktop:grid-cols-12">
          <nav aria-label="Міста" className="col-span-2 desktop:col-span-3">
            <ul className="flex flex-col">
              {CITIES.map(c => (
                <li key={c.id}><a href={`#city-${c.id}`} data-component="link" className={`${link} inline-flex py-8 text-xl tracking-display`}>{c.name}</a></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Головне" className="col-span-2 desktop:col-span-3">
            <ul className="flex flex-col">
              {PRIMARY.map(l => <li key={l}><a href="#" data-component="link" className={`${link} inline-flex py-12 text-base`}>{l}</a></li>)}
            </ul>
          </nav>
          {GROUPS.map(g => (
            <nav key={g.title} aria-label={g.title} className="flex flex-col gap-8 desktop:col-span-2">
              <h2 className="text-sm font-medium">{g.title}</h2>
              <ul className="flex flex-col">
                {g.links.map(l => <li key={l}><a href="#" data-component="link" className={`${link} flex py-12 text-sm text-text-inverse-muted hover:text-text-inverse active:text-text-inverse tablet:inline-flex tablet:py-4`}>{l}</a></li>)}
              </ul>
            </nav>
          ))}
        </div>

        <div id="contacts" className="flex flex-col gap-24 border-t border-text-muted pt-24 tablet:flex-row tablet:items-start tablet:justify-between">
          <div className="flex flex-col gap-4">
            <p className="text-sm text-text-inverse-muted">Підтримка 24/7, безкоштовно по Україні</p>
            <a href="tel:0800335217" data-component="link" className={`${link} inline-flex self-start py-8 font-mono text-xl`}>0 800 33 52 17</a>
          </div>
          <ul className="-mx-8 flex flex-wrap gap-x-16 text-sm tablet:mx-0 tablet:gap-x-24">
            <li><a href="#telegram" data-component="link" className={`${link} inline-flex px-8 py-12 tablet:px-0`}>Telegram</a></li>
            <li><a href="#viber" data-component="link" className={`${link} inline-flex px-8 py-12 tablet:px-0`}>Viber</a></li>
            <li><a href="mailto:help@poruch.example" data-component="link" className={`${link} inline-flex px-8 py-12 tablet:px-0`}>help@poruch.example</a></li>
          </ul>
        </div>

        <div className="flex flex-col gap-8 text-xs text-text-inverse-muted tablet:flex-row tablet:items-center tablet:justify-between">
          <p>© 2026 Поруч · Україна, гривні · Демонстраційний прототип, не реальний сервіс.</p>
          <ul className="flex flex-wrap gap-x-24">
            <li><a href="#terms" data-component="link" className={`${link} inline-flex py-16 tablet:py-8`}>Умови користування</a></li>
            <li><a href="#privacy" data-component="link" className={`${link} inline-flex py-16 tablet:py-8`}>Конфіденційність</a></li>
            <li><a href="#insurance-terms" data-component="link" className={`${link} inline-flex py-16 tablet:py-8`}>Правила страхування</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
