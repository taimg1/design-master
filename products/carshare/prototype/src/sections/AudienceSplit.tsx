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

/** A real-looking trip breakdown, so renters see the full price before searching. */
function SampleTrip() {
  return (
    <div className="flex flex-col gap-12 rounded-md bg-surface-alt p-24">
      <p className="text-sm text-text-muted">Приклад: Львів → Буковель на вихідні</p>
      <dl className="flex flex-col gap-8 text-sm">
        {SAMPLE_TRIP.map(row => (
          <div key={row.label} className="flex justify-between gap-16">
            <dt>{row.label}</dt>
            <dd className="whitespace-nowrap font-mono">{row.value}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-16 border-t border-border pt-12 text-base font-semibold">
          <dt>До сплати</dt>
          <dd className="whitespace-nowrap font-mono">2 640 грн</dd>
        </div>
      </dl>
    </div>
  );
}

function Facts({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-12">
      {items.map(item => (
        <li key={item} className="flex gap-12">
          <Icon as={Check} size={20} className="shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Owners' earnings estimate: price per day × days rented × (1 − commission). */
function EarningsEstimate() {
  const id = useId();
  const [carClass, setCarClass] = useState(CAR_CLASSES[0].id);
  const [days, setDays] = useState(8);
  const price = CAR_CLASSES.find(c => c.id === carClass)!.price;
  const monthly = Math.round((price * days * (1 - COMMISSION)) / 10) * 10;

  return (
    <div className="flex flex-col gap-16 border-t border-text-inverse pt-24">
      <label className="relative flex flex-col gap-8">
        <span className="text-sm">Ваше авто</span>
        <select
          data-component="select"
          value={carClass}
          onChange={e => setCarClass(e.target.value)}
          className="w-full min-w-0 cursor-pointer appearance-none rounded-full border border-text-inverse bg-surface-inverse py-12 pr-40 pl-16 text-base text-text-inverse focus-visible:outline-text-inverse"
        >
          {CAR_CLASSES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        {/* The same trailing chevron as every other select on the page. */}
        <Icon as={ChevronDown} size={16} className="pointer-events-none absolute right-16 bottom-16" />
      </label>
      <label className="flex flex-col gap-8" htmlFor={`${id}-days`}>
        <span className="flex justify-between gap-12 text-sm">
          <span>Скільки днів на місяць здаєте</span>
          <span className="font-mono">{pluralDays(days)}</span>
        </span>
        <input
          id={`${id}-days`}
          type="range"
          min={2}
          max={20}
          value={days}
          onChange={e => setDays(Number(e.target.value))}
          className="w-full cursor-pointer rounded-sm py-16 accent-surface focus-visible:outline-text-inverse"
        />
      </label>
      <p aria-live="polite" className="flex flex-col gap-4">
        <span className="font-mono text-2xl font-medium" data-component="stat">≈ {formatNumber(monthly)} грн</span>
        <span className="text-sm">
          {formatNumber(price)} грн / доба × {pluralDays(days)}, після комісії сервісу 15%
        </span>
      </p>
    </div>
  );
}

export function AudienceSplit() {
  return (
    <section id="owners" data-section="audience-split" className="px-24 py-64 tablet:px-40 tablet:py-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <h2 className="max-w-text tracking-display text-2xl tablet:text-3xl">Беріть авто — або здавайте своє</h2>

        <div className="grid grid-cols-1 gap-24 desktop:grid-cols-12">
          <article data-component="card" className="flex flex-col justify-between gap-40 rounded-lg border border-border bg-surface p-24 tablet:p-40 desktop:col-span-7">
            <div className="flex flex-col gap-24">
              <p className="text-sm font-semibold text-accent">Орендарям</p>
              <h3 className="max-w-text text-xl tablet:text-2xl tablet:tracking-display">Авто на день, вихідні чи тиждень — у сусідів</h3>
              <Facts items={[
                'Від 700 грн за добу, страховка вже в ціні',
                '186 авто в семи містах — без офісів прокату й черг',
                'Безкоштовне скасування за 48 годин до поїздки',
              ]} />
              <SampleTrip />
            </div>
            <div className="flex flex-col items-start gap-12">
              <ButtonLink href="#top">Знайти авто</ButtonLink>
              <p className="text-sm text-text-muted">Водійський стаж від 2 років, вік від 21.</p>
            </div>
          </article>

          <article data-component="card" className="flex flex-col justify-between gap-40 rounded-lg bg-surface-inverse p-24 text-text-inverse tablet:p-40 desktop:col-span-5">
            <div className="flex flex-col gap-24">
              <p className="text-sm font-semibold">Власникам</p>
              <h3 className="max-w-text text-xl tablet:text-2xl tablet:tracking-display">Заробляйте, поки авто стоїть</h3>
              <Facts items={[
                'Ви самі ставите ціну й вільні дні',
                'Кожна поїздка застрахована до 500 000 грн',
                'Виплати на картку щопонеділка',
              ]} />
              <EarningsEstimate />
            </div>
            <div className="flex flex-col items-start gap-12">
              <ButtonLink href="#list-car" variant="inverse">Здати авто</ButtonLink>
              <p className="text-sm">Оголошення — за 15 хвилин, без оплати за розміщення.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
