import { ButtonLink } from '../components/Button';

/**
 * Four steps of a trip, set as hairline-topped columns with an oversized serif numeral (after Saltmarsh), and one
 * promise per step at the column foot (after Harlow & Birch): what the step takes in time or what it guarantees.
 * No photo, no icons, no circles: the rule and the numeral carry the order.
 */
const STEPS = [
  {
    title: 'Знайдіть авто поруч',
    text: 'Вкажіть місто й дати — побачите справжні фото машин, ціну за добу та відгуки водіїв після поїздок.',
    promise: 'Ціна вже зі страховкою',
  },
  {
    title: 'Домовтеся з власником',
    text: 'Напишіть у чаті, де й коли зручно забрати авто. Якщо власник не підтвердить бронь, гроші повернуться самі.',
    promise: 'Підтвердження до 2 годин',
  },
  {
    title: 'Заберіть авто з фотоперевіркою',
    text: 'Разом із власником зробіть кадри в застосунку: кузов, салон, пробіг і пальне. Фото зберігаються в поїздці.',
    promise: '12 фото, близько 10 хвилин',
  },
  {
    title: 'Поверніть і залиште відгук',
    text: 'Привезіть авто з тим самим рівнем пального й повторіть фото. Потім оцініть поїздку й власника.',
    promise: 'Депозит повернемо за 3 дні',
  },
];

export function HowItWorks() {
  return (
    <section id="how" data-section="how-it-works" className="px-24 py-64 tablet:px-40 tablet:py-96">
      <div className="mx-auto flex max-w-page flex-col gap-40 desktop:grid desktop:grid-cols-12 desktop:gap-x-32 desktop:gap-y-64">
        <div className="flex max-w-text flex-col gap-12 desktop:col-span-8">
          <h2 className="tracking-display text-2xl tablet:text-3xl">Як це працює</h2>
          <p className="text-text-muted tablet:text-lg">Чотири кроки від пошуку до повернення ключів. Без офісу прокату й черг — лише ви, власник і застосунок.</p>
        </div>

        <ol className="grid grid-cols-1 gap-x-32 gap-y-40 tablet:grid-cols-2 desktop:order-last desktop:col-span-12 desktop:grid-cols-4">
          {STEPS.map((step, i) => (
            <li key={step.title} data-component="step" className="flex flex-col justify-between gap-24 border-t border-border pt-24">
              <div className="flex flex-col gap-16">
              <span aria-hidden="true" className="font-heading text-2xl text-accent tablet:text-3xl">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="flex flex-col gap-8">
                <h3 className="text-xl">{step.title}</h3>
                <p className="text-text-muted">{step.text}</p>
              </div>
              </div>
              <p className="font-mono text-xs uppercase tracking-caps text-text-muted">{step.promise}</p>
            </li>
          ))}
        </ol>

        <div className="desktop:col-span-4 desktop:self-end desktop:justify-self-end">
          <ButtonLink href="#top">Знайти авто на вихідні</ButtonLink>
        </div>
      </div>
    </section>
  );
}
