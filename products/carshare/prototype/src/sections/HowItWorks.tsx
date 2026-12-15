import road from '../assets/photos/road-carpathians.webp';
import { ButtonLink } from '../components/Button';

const STEPS = [
  { title: 'Знайдіть авто поруч', text: 'Вкажіть місто й дати — побачите справжні фото машин, ціну за добу вже зі страховкою та відгуки водіїв після поїздок.' },
  { title: 'Домовтеся з власником', text: 'Напишіть у чаті, де й коли зручно забрати авто. Власник підтверджує бронь до 2 годин, інакше гроші повертаються самі.' },
  { title: 'Заберіть авто з фотоперевіркою', text: 'Разом із власником зробіть 12 кадрів у застосунку: кузов, салон, пробіг і пальне. Фото зберігаються в поїздці.' },
  { title: 'Поверніть і залиште відгук', text: 'Привезіть авто з тим самим рівнем пального й повторіть фото. Депозит розблокуємо протягом 3 днів.' },
];

export function HowItWorks() {
  return (
    <section id="how" data-section="how-it-works" className="px-24 py-64 tablet:px-40 tablet:py-96">
      <div className="mx-auto grid max-w-page grid-cols-1 gap-40 desktop:grid-cols-12 desktop:gap-64">
        <div data-component="image" className="aspect-4/3 overflow-hidden rounded-lg bg-surface-alt desktop:col-span-5 desktop:aspect-3/4">
          <img
            src={road}
            alt="Дорога через хвойний ліс у тумані, Карпати"
            loading="lazy"
            width={900}
            height={1200}
            className="size-full object-cover object-bottom desktop:object-center"
          />
        </div>

        <div className="flex flex-col gap-40 desktop:col-span-7 desktop:justify-center">
          <div className="flex max-w-text flex-col gap-12">
            <h2 className="tracking-display text-2xl tablet:text-3xl">Як це працює</h2>
            <p className="text-text-muted tablet:text-lg">Чотири кроки від пошуку до повернення ключів. Без офісу прокату й черг — лише ви, власник і застосунок.</p>
          </div>

          <ol className="flex flex-col border-t border-border">
            {STEPS.map((step, i) => (
              <li key={step.title} data-component="step" className="flex gap-24 border-b border-border py-24">
                <span
                  aria-hidden="true"
                  className="flex size-40 shrink-0 items-center justify-center rounded-full border border-text font-mono text-sm font-medium"
                >
                  {i + 1}
                </span>
                <div className="flex flex-col gap-4">
                  <h3 className="text-xl">{step.title}</h3>
                  <p className="max-w-text text-text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div>
            <ButtonLink href="#top">Знайти авто на вихідні</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
