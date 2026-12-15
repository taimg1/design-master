import lviv from '../assets/photos/city-lviv.webp';
import ivanoFrankivsk from '../assets/photos/city-ivano-frankivsk.webp';
import ternopil from '../assets/photos/city-ternopil.webp';
import uzhhorod from '../assets/photos/city-uzhhorod.webp';
import lutsk from '../assets/photos/city-lutsk.webp';
import rivne from '../assets/photos/city-rivne.webp';
import chernivtsi from '../assets/photos/city-chernivtsi.webp';

export type City = {
  id: string;
  name: string;
  locative: string;
  cars: number;
  freeThisWeekend: number;
  fromPrice: number;
  photo: string;
  alt: string;
};

// Ordered by the number of cars. Photos: Unsplash, see CREDITS.md.
export const CITIES: City[] = [
  { id: 'lviv', name: 'Львів', locative: 'у Львові', cars: 64, freeThisWeekend: 23, fromPrice: 700, photo: lviv, alt: 'Бруківка старого Львова з авто в кінці вулиці' },
  { id: 'ivano-frankivsk', name: 'Івано-Франківськ', locative: 'в Івано-Франківську', cars: 38, freeThisWeekend: 14, fromPrice: 750, photo: ivanoFrankivsk, alt: 'Дахи Івано-Франківська й вежі катедри' },
  { id: 'ternopil', name: 'Тернопіль', locative: 'у Тернополі', cars: 22, freeThisWeekend: 9, fromPrice: 700, photo: ternopil, alt: 'Набережна Тернопільського ставу восени' },
  { id: 'uzhhorod', name: 'Ужгород', locative: 'в Ужгороді', cars: 19, freeThisWeekend: 6, fromPrice: 800, photo: uzhhorod, alt: 'Бруківка й житлові будинки на розі вулиць в Ужгороді' },
  { id: 'lutsk', name: 'Луцьк', locative: 'у Луцьку', cars: 17, freeThisWeekend: 5, fromPrice: 750, photo: lutsk, alt: 'Вежа замку Любарта в Луцьку' },
  { id: 'rivne', name: 'Рівне', locative: 'у Рівному', cars: 14, freeThisWeekend: 0, fromPrice: 700, photo: rivne, alt: 'Кам’яниця з вітражними вікнами в Рівному' },
  { id: 'chernivtsi', name: 'Чернівці', locative: 'у Чернівцях', cars: 12, freeThisWeekend: 4, fromPrice: 850, photo: chernivtsi, alt: 'Будинок з годинником на перехресті в Чернівцях' },
];

export const cityById = (id: string) => CITIES.find(c => c.id === id) ?? CITIES[0];
export const TOTAL_CARS = CITIES.reduce((sum, c) => sum + c.cars, 0);
