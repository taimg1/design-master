import { CITIES } from '../data/cities';

const GROUPS = [
  { title: 'Орендарям', links: ['Як це працює', 'Страхування', 'Депозит', 'Питання й відповіді'] },
  { title: 'Власникам', links: ['Здати авто', 'Скільки можна заробити', 'Вимоги до авто', 'Виплати'] },
  { title: 'Поруч', links: ['Про нас', 'Вакансії', 'Блог', 'Для преси'] },
];

// Phones: each link is a full-width row of the column, at least 44 px each way.
const linkClass = 'flex rounded-sm py-12 tablet:inline-flex text-sm underline-offset-4 hover:underline active:text-text-muted tablet:py-4';

export function Footer() {
  return (
    <footer data-section="footer" className="bg-surface-alt px-24 pt-64 pb-32 tablet:px-40">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <div className="grid grid-cols-2 gap-x-24 gap-y-40 desktop:grid-cols-12">
          <nav aria-label="Міста" className="col-span-2 flex flex-col gap-8 desktop:col-span-4">
            <h2 className="text-sm font-semibold">Міста</h2>
            <ul className="grid grid-cols-2 gap-x-24">
              {CITIES.map(c => (
                <li key={c.id}><a href={`#city-${c.id}`} data-component="link" className={linkClass}>Авто {c.locative}</a></li>
              ))}
            </ul>
          </nav>
          {GROUPS.map(g => (
            <nav key={g.title} aria-label={g.title} className="flex flex-col gap-8 desktop:col-span-2">
              <h2 className="text-sm font-semibold">{g.title}</h2>
              <ul>
                {g.links.map(l => <li key={l}><a href="#" data-component="link" className={linkClass}>{l}</a></li>)}
              </ul>
            </nav>
          ))}
          <div id="contacts" className="col-span-2 flex flex-col gap-8 tablet:col-span-1 desktop:col-span-2">
            <h2 className="text-sm font-semibold">Підтримка 24/7</h2>
            <ul>
              <li><a href="tel:0800335217" data-component="link" className={`${linkClass} font-mono`}>0 800 33 52 17</a></li>
              <li><a href="#telegram" data-component="link" className={linkClass}>Telegram</a></li>
              <li><a href="#viber" data-component="link" className={linkClass}>Viber</a></li>
              <li><a href="mailto:help@poruch.example" data-component="link" className={linkClass}>help@poruch.example</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-16 border-t border-border pt-24 text-sm text-text-muted tablet:flex-row tablet:items-center tablet:justify-between">
          <p>© 2026 Поруч. Демонстраційний прототип, не реальний сервіс.</p>
          <ul className="flex flex-wrap gap-x-24">
            <li><a href="#terms" data-component="link" className={linkClass}>Умови користування</a></li>
            <li><a href="#privacy" data-component="link" className={linkClass}>Конфіденційність</a></li>
            <li><a href="#insurance-terms" data-component="link" className={linkClass}>Правила страхування</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
