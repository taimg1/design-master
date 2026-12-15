import { Headset, ShieldCheck, Star } from 'lucide-react';
import heroWide from '../assets/photos/hero-lviv-polo.webp';
import heroNarrow from '../assets/photos/hero-lviv-polo-960.webp';
import { Icon } from '../components/Icon';
import { SearchBar, type SearchValue } from '../components/SearchBar';
import type { Range } from '../components/DateRangeCalendar';

const TRUST = [
  { icon: Star, text: '4,8 з 5 · 2 140 відгуків після поїздок' },
  { icon: ShieldCheck, text: 'Страховка до 500 000 грн на кожну поїздку' },
  { icon: Headset, text: 'Підтримка 24/7 українською' },
];

export function Hero({ initial, onSearch, submitting }: {
  initial: { city: string; range: Range };
  onSearch: (v: SearchValue) => void;
  submitting: boolean;
}) {
  return (
    <section id="top" data-section="hero" className="relative isolate flex min-h-svh flex-col text-text-inverse">
      <picture>
        <source media="(min-width: 768px)" srcSet={heroWide} />
        <img
          data-component="image"
          src={heroNarrow}
          alt="Червоний Volkswagen Polo на бруківці осінньої львівської вулиці"
          width={1920}
          height={1273}
          fetchPriority="high"
          className="absolute inset-0 -z-10 size-full object-cover object-left"
        />
      </picture>
      {/* Flat scrim in the inverse surface colour (no gradients in the tokens); opacity set by the measured headline contrast. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-surface-inverse opacity-70" />

      <div className="mx-auto flex w-full max-w-page flex-1 flex-col justify-end gap-24 px-24 pt-96 pb-40 tablet:px-40 tablet:pb-64">
        <h1 className="max-w-text text-2xl tablet:text-4xl">Авто від сусідів — на вихідні в Карпатах</h1>
        <p className="max-w-text text-base tablet:text-lg">
          Беріть машину в людей поруч — у Львові, Франківську, Ужгороді й ще чотирьох містах. Страховка на поїздку вже в ціні.
        </p>
        <SearchBar key={initial.city} initial={initial} onSearch={onSearch} submitting={submitting} />
      </div>

      <div className="border-t border-text-inverse">
        <ul className="mx-auto flex max-w-page flex-col gap-8 px-24 py-16 text-sm tablet:flex-row tablet:flex-wrap tablet:gap-40 tablet:px-40">
          {TRUST.map(t => (
            <li key={t.text} className="flex items-center gap-8">
              <Icon as={t.icon} size={16} />
              {t.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
