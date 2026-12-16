import { ArrowRight } from 'lucide-react';
import { Accordion, type AccordionItem } from '../components/Accordion';
import { Icon } from '../components/Icon';

// Ordered by how often renters ask before booking.
export const FAQ: AccordionItem[] = [
  { q: 'Скільки становить депозит і коли його повернуть?', a: 'Від 3 000 до 10 000 грн залежно від авто — сума є в оголошенні. Ми не списуємо її, а блокуємо на картці в день поїздки й знімаємо блокування протягом 3 днів після повернення, якщо фото при поверненні збігаються з фото на початку.' },
  { q: 'Що покриває страховка?', a: 'КАСКО на кожну поїздку до 500 000 грн: пошкодження, викрадення, скло й відповідальність перед іншими водіями. Ваша франшиза — до 5 000 грн. Не покриваються керування напідпитку, передача керма іншій людині й таксі.' },
  { q: 'Чи є обмеження пробігу?', a: '300 км на добу включено в ціну. Кожен кілометр понад — 4 грн, якщо власник не вказав інше в оголошенні. Пробіг фіксуємо на фото до й після поїздки.' },
  { q: 'Чи можна виїхати за кордон?', a: 'Лише якщо власник дозволив це в оголошенні — шукайте позначку «Можна за кордон». Ми оформимо довіреність і «Зелену карту»: 450 грн за поїздку до 15 днів.' },
  { q: 'Яким має бути пальне при поверненні?', a: 'Таким самим, як на фото при отриманні. Якщо менше — власник виставить різницю за чеком АЗС плюс 100 грн за заправку.' },
  { q: 'Як скасувати бронювання?', a: 'Безкоштовно — до 48 годин до початку поїздки. Пізніше утримуємо вартість однієї доби, решту повертаємо на картку протягом 3 днів.' },
  { q: 'Які вимоги до водія?', a: 'Вік від 21 року, водійський стаж від 2 років, паспорт або ID-картка в Дії та посвідчення водія категорії B.' },
  { q: 'Що робити, якщо сталася аварія?', a: 'Зателефонуйте 0 800 33 52 17 — цілодобово й безкоштовно. Ми викличемо поліцію й евакуатор і допоможемо оформити страховий випадок; власнику повідомимо самі.' },
];

/**
 * Ramp-inspired spec-sheet FAQ section: left-aligned anchor column + full-width hairline accordion with boxed toggles.
 */
export function Faq() {
  return (
    <section id="faq" data-section="faq" className="border-t border-border px-16 py-80 tablet:px-40 desktop:py-128">
      <div className="mx-auto grid max-w-page grid-cols-1 gap-40 desktop:grid-cols-12 desktop:gap-56">
        <div className="flex flex-col items-start gap-16 desktop:col-span-4">
          <h2 className="font-heading text-2xl font-medium tracking-display text-text desktop:text-3xl">
            Питання перед поїздкою
          </h2>
          <p className="text-base text-text-muted">
            Не знайшли відповідь? Напишіть нам — відповідаємо в середньому за 4 хвилини.
          </p>
          <a
            href="#contacts"
            data-component="link"
            className="group inline-flex items-center gap-8 rounded-sm py-12 text-base font-medium text-text underline underline-offset-4"
          >
            <span>Написати в підтримку</span>
            <Icon as={ArrowRight} size={18} className="transition-transform duration-(--duration-fast) ease-out group-hover:translate-x-4" />
          </a>
        </div>

        <div className="desktop:col-span-8">
          <Accordion items={FAQ} />
        </div>
      </div>
    </section>
  );
}
