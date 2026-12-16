import { Check, ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import { ButtonLink } from '../components/Button';
import { Icon } from '../components/Icon';
import { formatNumber, pluralDays } from '../lib/format';

const CAR_CLASSES = [
  { id: 'compact', label: 'Хетчбек або седан', price: 900 },
  { id: 'wagon', label: 'Універсал або мінівен', price: 1100 },
  { id: 'suv', label: 'Кросовер або позашляховик', price: 1800 },
];
const COMMISSION = 0.15;

const SAMPLE_TRIP = [
  { label: 'Škoda Octavia, 3 доби × 800 грн', value: '2 400 грн' },
  { label: 'Страховка КАСКО', value: 'у ціні' },
  { label: 'Сервісний збір', value: '240 грн' },
  { label: 'Депозит, блокується на картці', value: '3 000 грн' },
];

/** Transparent trip breakdown on warm ground so renters see the exact cost before searching. */
function SampleTrip() {
  return (
    <div className="flex flex-col gap-12 rounded-md border border-border bg-bg p-24">
      <p className="font-mono text-xs text-text-muted uppercase">Приклад · Львів → Буковель на вихідні</p>
      <dl className="flex flex-col gap-8 text-sm">
        {SAMPLE_TRIP.map(row => (
          <div key={row.label} className="flex items-baseline justify-between gap-16">
            <dt className="text-text-muted">{row.label}</dt>
            <dd className="font-mono text-text whitespace-nowrap">{row.value}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-16 border-t border-border pt-12 text-base font-medium text-text">
          <dt>До сплати</dt>
          <dd className="font-mono whitespace-nowrap">2 640 грн</dd>
        </div>
      </dl>
    </div>
  );
}

function Facts({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-12 text-base text-text">
      {items.map(item => (
        <li key={item} className="flex items-start gap-12">
          <Icon as={Check} size={18} className="mt-4 shrink-0 text-text-muted" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Interactive owners' earnings calculator on a crisp surface card. */
function EarningsEstimate() {
  const id = useId();
  const [carClass, setCarClass] = useState(CAR_CLASSES[0].id);
  const [days, setDays] = useState(8);
  const price = CAR_CLASSES.find(c => c.id === carClass)!.price;
  const monthly = Math.round((price * days * (1 - COMMISSION)) / 10) * 10;

  return (
    <div className="flex flex-col gap-16 rounded-md border border-border bg-surface p-24">
      <label className="relative flex flex-col gap-8">
        <span className="font-mono text-xs text-text-muted uppercase">Ваше авто</span>
        <select
          data-component="select"
          value={carClass}
          onChange={e => setCarClass(e.target.value)}
          className="w-full min-w-0 cursor-pointer appearance-none rounded-full border border-border-strong bg-surface py-12 pr-40 pl-16 text-base text-text transition-colors duration-(--duration-fast) ease-out hover:bg-surface-alt"
        >
          {CAR_CLASSES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <Icon as={ChevronDown} size={16} className="pointer-events-none absolute right-16 bottom-16 text-text-muted" />
      </label>

      <label className="flex flex-col gap-8" htmlFor={`${id}-days`}>
        <span className="flex justify-between gap-12 text-sm text-text-muted">
          <span>Скільки днів на місяць здаєте</span>
          <span className="font-mono font-medium text-text">{pluralDays(days)}</span>
        </span>
        <input
          id={`${id}-days`}
          type="range"
          min={2}
          max={20}
          value={days}
          onChange={e => setDays(Number(e.target.value))}
          className="poruch-range h-56 w-full cursor-pointer py-16"
        />
      </label>

      <p aria-live="polite" className="flex flex-col gap-4 border-t border-border pt-16">
        <span className="font-mono text-xl font-medium whitespace-nowrap text-text tablet:text-2xl" data-component="stat">
          ~ {formatNumber(monthly)} грн / міс
        </span>
        <span className="text-xs text-text-muted">
          {formatNumber(price)} грн / доба × {pluralDays(days)}, після комісії сервісу 15%
        </span>
      </p>
    </div>
  );
}

/**
 * Mercury-inspired parallel two-card split adapted to light ground (contrasting with the dark Trust tray above):
 * Renters (visually primary pure white surface + amber primary action) vs Owners (soft surface-alt + ink secondary action).
 */
export function AudienceSplit() {
  return (
    <section id="owners" data-section="audience-split" className="border-t border-border px-16 py-80 tablet:px-40 desktop:py-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <header className="flex max-w-text flex-col gap-12">
          <h2 className="font-heading text-2xl font-medium tracking-display text-text desktop:text-3xl">
            Беріть авто — або здавайте своє
          </h2>
          <p className="text-base text-text-muted desktop:text-lg">
            Прозорі умови для обох сторін: фіксована ціна поїздки для орендарів і регулярний дохід для власників.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-24 desktop:grid-cols-12">
          <article data-component="card" className="flex flex-col justify-between gap-32 rounded-lg border border-border bg-surface p-24 tablet:p-40 desktop:col-span-6">
            <div className="flex flex-col gap-24">
              <div className="flex flex-col gap-8">
                <p className="font-mono text-xs text-text-muted uppercase">01 · Орендарям</p>
                <h3 className="font-heading text-xl font-medium tracking-display text-text desktop:text-2xl">
                  Авто на день, вихідні чи тиждень — у сусідів
                </h3>
              </div>
              <Facts items={[
                'Від 700 грн за добу, страховка КАСКО вже в ціні',
                '186 авто в семи містах — без офісів прокату й черг',
                'Безкоштовне скасування за 48 годин до поїздки',
              ]} />
              <SampleTrip />
            </div>

            <div className="flex flex-col items-start gap-12">
              <ButtonLink href="#top" variant="primary">Знайти авто</ButtonLink>
              <p className="text-sm text-text-muted">Водійський стаж від 2 років, вік від 21.</p>
            </div>
          </article>

          <article data-component="card" className="flex flex-col justify-between gap-32 rounded-lg border border-border bg-surface-alt p-24 tablet:p-40 desktop:col-span-6">
            <div className="flex flex-col gap-24">
              <div className="flex flex-col gap-8">
                <p className="font-mono text-xs text-text-muted uppercase">02 · Власникам</p>
                <h3 className="font-heading text-xl font-medium tracking-display text-text desktop:text-2xl">
                  Заробляйте, поки авто стоїть
                </h3>
              </div>
              <Facts items={[
                'Ви самі ставите ціну й обираєте вільні дні',
                'Кожна поїздка застрахована до 500 000 грн',
                'Виплати на картку щопонеділка без затримок',
              ]} />
              <EarningsEstimate />
            </div>

            <div className="flex flex-col items-start gap-12">
              <ButtonLink href="#list-car" variant="secondary">Здати авто</ButtonLink>
              <p className="text-sm text-text-muted">Оголошення — за 15 хвилин, без оплати за розміщення.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
