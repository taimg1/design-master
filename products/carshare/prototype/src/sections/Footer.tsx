import { CITIES } from '../data/cities';

const GROUPS = [
  { title: 'Орендарям', links: ['Як це працює', 'Страхування', 'Депозит', 'Питання й відповіді'] },
  { title: 'Власникам', links: ['Здати авто', 'Скільки можна заробити', 'Вимоги до авто', 'Виплати'] },
  { title: 'Поруч', links: ['Про нас', 'Вакансії', 'Блог', 'Для преси'] },
];

// Phones: each link is at least 44px each way for comfortable touch targets.
const linkClass =
  'flex rounded-sm py-12 text-sm text-text-inverse transition-colors duration-(--duration-fast) ease-out hover:text-text-inverse-muted focus-visible:outline-text-inverse tablet:inline-flex tablet:py-4';

/**
 * Rivian dark ink closing footer + Wander three-band audience column rhythm.
 */
export function Footer() {
  return (
    <footer data-section="footer" className="bg-surface-inverse px-16 pt-80 pb-40 text-text-inverse tablet:px-40 desktop:pt-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        {/* Band 1: Brand mark & 24/7 direct support */}
        <div className="flex flex-col gap-24 border-b border-border-strong pb-40 desktop:flex-row desktop:items-end desktop:justify-between">
          <div className="flex max-w-text flex-col gap-12">
            <a
              href="#top"
              data-component="logo"
              aria-label="Поруч — на головну"
              className="self-start rounded-sm py-8 font-heading text-2xl font-medium tracking-display text-text-inverse focus-visible:outline-text-inverse tablet:py-0"
            >
              поруч
            </a>
            <p className="text-sm text-text-inverse-muted">
              Оренда авто напряму від перевірених власників у семи містах заходу України. Страховка КАСКО в ціні кожної поїздки.
            </p>
          </div>

          <div id="contacts" className="flex flex-col gap-8 desktop:items-end">
            <p className="font-mono text-xs text-text-inverse-muted uppercase">Підтримка 24/7</p>
            <div className="flex flex-wrap items-center gap-x-16 gap-y-4 tablet:gap-x-24">
              <a
                href="tel:0800335217"
                data-component="link"
                className="rounded-sm py-12 font-mono text-lg font-medium text-text-inverse transition-colors duration-(--duration-fast) ease-out hover:text-text-inverse-muted focus-visible:outline-text-inverse tablet:py-4"
              >
                0 800 33 52 17
              </a>
              <a href="#telegram" data-component="link" className={`${linkClass} px-8 tablet:px-0`}>Telegram</a>
              <a href="#viber" data-component="link" className={`${linkClass} px-8 tablet:px-0`}>Viber</a>
              <a href="mailto:help@poruch.example" data-component="link" className={linkClass}>help@poruch.example</a>
            </div>
          </div>
        </div>

        {/* Band 2: Audience columns & cities */}
        <div className="grid grid-cols-2 gap-x-24 gap-y-40 desktop:grid-cols-12">
          <nav aria-label="Міста" className="col-span-2 flex flex-col gap-12 desktop:col-span-6">
            <h2 className="font-mono text-xs font-medium text-text-inverse-muted uppercase">Міста</h2>
            <ul className="grid grid-cols-2 gap-x-24">
              {CITIES.map(c => (
                <li key={c.id}>
                  <a href={`#city-${c.id}`} data-component="link" className={linkClass}>
                    Авто {c.locative}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {GROUPS.map(g => (
            <nav key={g.title} aria-label={g.title} className="flex flex-col gap-12 desktop:col-span-2">
              <h2 className="font-mono text-xs font-medium text-text-inverse-muted uppercase">{g.title}</h2>
              <ul>
                {g.links.map(l => (
                  <li key={l}>
                    <a href="#" data-component="link" className={linkClass}>{l}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Band 3: Legal row */}
        <div className="flex flex-col gap-16 border-t border-border-strong pt-24 text-xs text-text-inverse-muted tablet:flex-row tablet:items-center tablet:justify-between">
          <p>© 2026 Поруч. Демонстраційний прототип, не реальний сервіс.</p>
          <ul className="flex flex-wrap gap-x-24">
            <li><a href="#terms" data-component="link" className="flex rounded-sm py-16 text-xs text-text-inverse-muted hover:text-text-inverse focus-visible:outline-text-inverse tablet:inline-flex tablet:py-4">Умови користування</a></li>
            <li><a href="#privacy" data-component="link" className="flex rounded-sm py-16 text-xs text-text-inverse-muted hover:text-text-inverse focus-visible:outline-text-inverse tablet:inline-flex tablet:py-4">Конфіденційність</a></li>
            <li><a href="#insurance-terms" data-component="link" className="flex rounded-sm py-16 text-xs text-text-inverse-muted hover:text-text-inverse focus-visible:outline-text-inverse tablet:inline-flex tablet:py-4">Правила страхування</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
