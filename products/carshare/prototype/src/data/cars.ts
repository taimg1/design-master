import golf from '../assets/photos/car-golf-variant.webp';
import audi from '../assets/photos/car-audi-a3.webp';
import octavia from '../assets/photos/car-octavia.webp';
import passat from '../assets/photos/car-passat-variant.webp';
import touareg from '../assets/photos/car-touareg.webp';
import bmw from '../assets/photos/car-bmw-3.webp';

export type Car = {
  id: string;
  model: string;
  year: number;
  city: string;
  owner: string;
  ownerNote?: string;
  pricePerDay: number;
  rating: number;
  reviews: number;
  transmission: 'Автомат' | 'Механіка';
  fuel: string;
  seats: number;
  photo: string;
  alt: string;
  /** Car class for the catalog tabs. */
  kind: 'hatch' | 'wagon' | 'suv';
  /** Shown when the car is booked on the searched dates. */
  nextFree?: string;
};

// Photos: Unsplash, see CREDITS.md. Listings are demo data.
export const CARS: Car[] = [
  { id: 'octavia', kind: 'hatch', model: 'Škoda Octavia', year: 2012, city: 'Львів', owner: 'Тарас', ownerNote: 'відповідає за 10 хв', pricePerDay: 800, rating: 4.7, reviews: 66, transmission: 'Механіка', fuel: 'Газ / бензин', seats: 5, photo: octavia, alt: 'Срібна Škoda Octavia на вечірній вулиці Львова' },
  { id: 'golf', kind: 'wagon', model: 'VW Golf Variant', year: 2015, city: 'Калуш', owner: 'Ігор', ownerNote: 'відповідає за годину', pricePerDay: 950, rating: 4.9, reviews: 41, transmission: 'Механіка', fuel: 'Дизель', seats: 5, photo: golf, alt: 'Червоний Volkswagen Golf Variant на вулиці Калуша' },
  { id: 'audi', kind: 'hatch', model: 'Audi A3 Sportback', year: 2012, city: 'Івано-Франківськ', owner: 'Олена', ownerNote: 'відповідає за 10 хв', pricePerDay: 1100, rating: 4.9, reviews: 23, transmission: 'Автомат', fuel: 'Бензин', seats: 5, photo: audi, alt: 'Білий Audi A3 Sportback з івано-франківськими номерами' },
  { id: 'passat', kind: 'wagon', model: 'VW Passat Variant', year: 2016, city: 'Тернопіль', owner: 'Андрій', pricePerDay: 1300, rating: 4.8, reviews: 37, transmission: 'Автомат', fuel: 'Дизель', seats: 5, photo: passat, alt: 'Сріблястий Volkswagen Passat Variant на міській вулиці' },
  { id: 'bmw', kind: 'hatch', model: 'BMW 320d', year: 2014, city: 'Чернівці', owner: 'Марта', ownerNote: 'відповідає за годину', pricePerDay: 1600, rating: 4.8, reviews: 19, transmission: 'Автомат', fuel: 'Дизель', seats: 5, photo: bmw, alt: 'Коричневий седан BMW 3 біля старого будинку' },
  { id: 'touareg', kind: 'suv', model: 'VW Touareg', year: 2015, city: 'Луцьк', owner: 'Сергій', pricePerDay: 2400, rating: 5.0, reviews: 12, transmission: 'Автомат', fuel: 'Дизель, 4×4', seats: 5, photo: touareg, alt: 'Темно-сірий Volkswagen Touareg на перехресті' },
];
