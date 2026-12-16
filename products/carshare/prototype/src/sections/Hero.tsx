import heroWide from '../assets/photos/hero-lviv-polo.webp';
import heroPortrait from '../assets/photos/hero-lviv-polo-portrait.webp';
import type { Range } from '../components/DateRangeCalendar';
import { SearchBar, type SearchValue } from '../components/SearchBar';

const PROOF = [
  { title: 'КАСКО до 500 000 грн', text: 'У ціні кожної поїздки, без прихованих доплат' },
  { title: 'Перевірені власники', text: 'Паспорт у Дії, права й техпаспорт перевіряємо самі' },
  { title: 'Підтримка 24/7', text: 'Дзвінок, Telegram, Viber і евакуатор по Україні' },
];

/**
 * Etalon-light hero:
 * - Rivian headline + balanced 2-line subheadline (45-75 chars/line, shorter than H1) over a 16px-rounded street photo frame
 * - Separate portrait crop on mobile via <picture> sized so headline, photo and search CTA fit 390x844
 * - Wander segmented white search pill with single Rivian amber primary CTA
 * - Cowboy 3-point proof strip below the frame
 */
export function Hero({ initial, onSearch, submitting }: {
  initial: { city: string; range: Range };
  onSearch: (v: SearchValue) => void;
  submitting: boolean;
}) {
  return (
    <section id="top" data-section="hero" className="px-16 pt-4 tablet:px-40 tablet:pt-16 desktop:pt-24">
      <div className="mx-auto flex max-w-page flex-col">
        <div className="flex flex-col gap-8 pb-12 tablet:gap-16 tablet:pb-24 desktop:flex-row desktop:items-end desktop:justify-between desktop:gap-24 desktop:pb-32">
          <h1 className="shrink-0 font-heading text-3xl font-medium tracking-display text-text desktop:text-4xl">
            Авто сусіда — поруч із домом
          </h1>
          <p className="max-w-text text-base text-text-muted desktop:flex-1">
            Авто від власників у семи містах заходу України. КАСКО й підтримка 24/7 у ціні.
          </p>
        </div>

        <div className="flex flex-col gap-8 tablet:relative tablet:block">
          <div
            data-component="image"
            className="aspect-9/10 overflow-hidden rounded-md bg-surface-alt tablet:aspect-16/9 tablet:rounded-lg desktop:aspect-5/2"
          >
            <picture>
              <source media="(max-width: 767px)" srcSet={heroPortrait} width={780} height={1256} />
              <img
                src={heroWide}
                alt="Червоний Volkswagen Polo на осінній вулиці Львова"
                width={1920}
                height={1273}
                fetchPriority="high"
                className="hero-photo-pos size-full object-cover"
              />
            </picture>
          </div>

          <div className="tablet:absolute tablet:inset-x-24 tablet:bottom-24">
            <SearchBar key={initial.city} initial={initial} onSearch={onSearch} submitting={submitting} />
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-16 border-b border-border py-24 text-sm tablet:grid-cols-3 tablet:gap-24">
          {PROOF.map(item => (
            <li key={item.title} className="flex flex-col gap-4">
              <strong className="font-medium text-text">{item.title}</strong>
              <span className="text-text-muted">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
