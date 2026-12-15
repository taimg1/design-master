import { Headset, ShieldCheck, Star } from 'lucide-react';
import heroWide from '../assets/photos/hero-lviv-polo.webp';
import heroBand from '../assets/photos/hero-lviv-polo-band.webp';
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
    // Phones: the street photo is a band on top (the cars stay in view, nothing covers them) and the copy and search
    // sit below it on the inverse surface. Tablet and up: the photo fills the first screen under a flat scrim.
    <section id="top" data-section="hero" className="relative isolate flex flex-col bg-surface-inverse text-text-inverse tablet:min-h-svh tablet:bg-transparent">
      <picture>
        <source media="(min-width: 768px)" srcSet={heroWide} width={1920} height={1273} />
        <img
          data-component="image"
          src={heroBand}
          alt="Червоний Volkswagen Polo на бруківці осінньої львівської вулиці"
          width={780}
          height={439}
          fetchPriority="high"
          className="aspect-16/9 w-full object-cover tablet:absolute tablet:inset-0 tablet:-z-10 tablet:aspect-auto tablet:size-full tablet:object-left"
        />
      </picture>
      {/* Flat scrim in the inverse surface colour (no gradients in the tokens); opacity set by the measured contrast.
          Phones: only behind the nav bar at the top of the band. Tablet and up: over the whole photo. */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-80 bg-surface-inverse opacity-70 tablet:-z-10 tablet:h-auto tablet:inset-y-0" />

      <div className="mx-auto flex w-full max-w-page flex-1 flex-col justify-end gap-16 px-24 pt-24 pb-24 tablet:gap-24 tablet:px-40 tablet:pt-96 tablet:pb-64">
        <h1 className="max-w-text tracking-display text-2xl tablet:text-4xl">Авто від сусідів — на вихідні в Карпатах</h1>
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
