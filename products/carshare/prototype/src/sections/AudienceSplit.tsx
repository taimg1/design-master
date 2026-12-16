import { Check, ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';
import { ButtonLink } from '../components/Button';
import { cx } from '../components/cx';
import { Icon } from '../components/Icon';
import { formatNumber, pluralDays } from '../lib/format';
import { stagger } from '../lib/motion';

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

function Facts({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-12">
      {items.map(item => (
        <li key={item} className="flex gap-12">
          <span className="flex h-24 shrink-0 items-center"><Icon as={Check} size={20} className="text-text-muted" /></span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Renters' panel: a real-looking trip breakdown, so the full price is visible before searching. */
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
        <div className="flex justify-between gap-16 border-t border-border pt-12 text-base font-medium">
          <dt>До сплати</dt>
          <dd className="whitespace-nowrap font-mono">2 640 грн</dd>
        </div>
      </dl>
    </div>
  );
}

/** Owners' panel: price per day × days rented × (1 − commission). */
export function EarningsEstimate({ force }: { force?: { select?: string; range?: string } } = {}) {
  const id = useId();
  const [carClass, setCarClass] = useState(CAR_CLASSES[0].id);
  const [days, setDays] = useState(8);
  const price = CAR_CLASSES.find(c => c.id === carClass)!.price;
  const monthly = Math.round((price * days * (1 - COMMISSION)) / 10) * 10;

  return (
    <div className="flex flex-col gap-16 rounded-md bg-surface p-24">
      <label className="relative flex flex-col gap-8">
        <span className="text-sm text-text-muted">Ваше авто</span>
        <select
          data-component="select"
          data-force={force?.select}
          value={carClass}
          onChange={e => setCarClass(e.target.value)}
          className="w-full min-w-0 cursor-pointer appearance-none rounded-full border border-border-strong bg-surface py-12 pr-40 pl-16 text-base text-text transition-colors duration-(--duration-fast) ease-out hover:bg-surface-alt"
        >
          {CAR_CLASSES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
        <Icon as={ChevronDown} size={16} className="pointer-events-none absolute right-16 bottom-16 text-text-muted" />
      </label>
      <label className="flex flex-col gap-4" htmlFor={`${id}-days`}>
        <span className="flex justify-between gap-12 text-sm">
          <span className="text-text-muted">Скільки днів на місяць здаєте</span>
          <span className="font-mono">{pluralDays(days)}</span>
        </span>
        <input
          id={`${id}-days`}
          data-component="input"
          data-force={force?.range}
          type="range"
          min={2}
          max={20}
          value={days}
          onChange={e => setDays(Number(e.target.value))}
          className="w-full cursor-pointer rounded-sm py-12 accent-surface-inverse"
        />
      </label>
      <p aria-live="polite" className="flex flex-col gap-4 border-t border-border pt-12">
        <span className="font-mono text-xl tablet:text-2xl" data-component="stat">≈ {formatNumber(monthly)} грн / міс</span>
        <span className="text-sm text-text-muted">{formatNumber(price)} грн / доба × {pluralDays(days)}, після комісії сервісу 15%</span>
      </p>
    </div>
  );
}

const card = 'rv flex flex-col justify-between gap-40 rounded-lg p-24 tablet:p-40';

/**
 * Mercury (audience-split): two parallel cards with identical structure and one action each, under a closing
 * headline. Renters are the page's main audience: their card is white with the amber action; owners get the grey
 * card and the ink action.
 */
export function AudienceSplit() {
  return (
    <section id="owners" data-section="audience-split" data-reveal className="px-16 pt-80 tablet:px-40 tablet:pt-96">
      <div className="mx-auto flex max-w-page flex-col gap-40">
        <h2 className="rv max-w-text tracking-display text-2xl tablet:text-3xl">Беріть авто — або здавайте своє</h2>

        <div className="grid grid-cols-1 gap-24 desktop:grid-cols-2">
          <article data-component="card" className={cx(card, 'border border-border bg-surface')} style={stagger(1)}>
            <div className="flex flex-col gap-24">
              <p className="font-mono text-xs text-text-muted">ОРЕНДАРЯМ</p>
              <h3 className="text-xl tracking-display tablet:text-2xl">Авто на день, вихідні чи тиждень — у сусідів</h3>
              <Facts items={[
                'Від 700 грн за добу, страховка вже в ціні',
                '186 авто в семи містах, без офісів і черг',
                'Безкоштовне скасування за 48 годин',
              ]} />
              <SampleTrip />
            </div>
            <div className="flex flex-col items-start gap-12">
              <ButtonLink href="#top">Знайти авто</ButtonLink>
              <p className="text-sm text-text-muted">Водійський стаж від 2 років, вік від 21.</p>
            </div>
          </article>

          <article data-component="card" className={cx(card, 'bg-surface-alt')} style={stagger(2)}>
            <div className="flex flex-col gap-24">
              <p className="font-mono text-xs text-text-muted">ВЛАСНИКАМ</p>
              <h3 className="text-xl tracking-display tablet:text-2xl">Заробляйте, поки авто стоїть під будинком</h3>
              <Facts items={[
                'Ви самі ставите ціну й вільні дні',
                'Кожна поїздка застрахована до 500 000 грн',
                'Виплати на картку щопонеділка',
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
