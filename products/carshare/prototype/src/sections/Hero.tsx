import heroWide from '../assets/photos/hero-lviv-polo.webp';
import heroPortrait from '../assets/photos/hero-lviv-polo-portrait.webp';
import type { Range } from '../components/DateRangeCalendar';
import { SearchBar, type SearchValue } from '../components/SearchBar';
import { stagger } from '../lib/motion';

const PROOF = [
  { title: 'Страховка до 500 000 грн', text: 'КАСКО на кожну поїздку вже в ціні доби' },
  { title: 'Перевірені власники й водії', text: 'Документи й авто перевіряємо до першої поїздки' },
  { title: 'Підтримка 24/7 українською', text: 'Дзвінок, Telegram або евакуатор по Україні' },
];

/**
 * Rivian (hero, showcase): a large light-weight headline with a short paragraph in one row, over a real street photo
 * in a 16 px frame; the search pill sits on the bottom of the frame (Wander). Cowboy: three proof points in a strip.
 * Byredo: the entrance — type first, the photo settles into the frame, then the search rises like Byredo's card.
 * Phones: a separate portrait crop (0.62), and the search card comes before the photo, so the action is on the first screen.
 */
export function Hero({ initial, onSearch, submitting }: {
  initial: { city: string; range: Range };
  onSearch: (v: SearchValue) => void;
  submitting: boolean;
}) {
  return (
    <section id="top" data-section="hero" className="px-16 pt-96 tablet:px-40 tablet:pt-128">
      <div className="mx-auto flex max-w-page flex-col">
        <div className="flex flex-col gap-12 pb-24 tablet:grid tablet:grid-cols-12 tablet:items-end tablet:gap-32 tablet:pb-40">
          <h1 className="intro-type text-3xl tracking-display tablet:col-span-8 tablet:text-4xl">
            Авто сусіда — за&nbsp;кілька хвилин від дому
          </h1>
          <p className="intro-type text-base text-text-muted tablet:col-span-4 tablet:text-lg" style={stagger(1)}>
            Машини від власників у семи містах заходу України. Страховка вже в ціні.
          </p>
        </div>

        <div className="flex flex-col gap-16 tablet:relative tablet:gap-0">
          <div data-component="image" className="intro-photo order-2 aspect-62/100 overflow-hidden rounded-md bg-surface-alt tablet:order-none tablet:aspect-12/5 tablet:rounded-lg">
            <picture>
              <source media="(min-width: 768px)" srcSet={heroWide} width={1920} height={1273} />
              <img
                src={heroPortrait}
                alt="Червоний Volkswagen Polo на бруківці осінньої львівської вулиці"
                width={780}
                height={1256}
                fetchPriority="high"
                className="size-full object-cover tablet:object-bottom"
              />
            </picture>
          </div>
          <div className="intro-card order-1 tablet:absolute tablet:inset-x-24 tablet:bottom-24">
            <SearchBar key={initial.city} initial={initial} onSearch={onSearch} submitting={submitting} />
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-12 border-b border-border py-24 tablet:grid-cols-3 tablet:gap-24">
          {PROOF.map((p, i) => (
            <li key={p.title} className="intro-type flex flex-col text-sm" style={stagger(3 + i)}>
              <span className="font-medium">{p.title}</span>
              <span className="text-text-muted">{p.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
