export type City = { id: string; name: string; locative: string; cars: number };

export const CITIES: City[] = [
  { id: 'lviv', name: 'Львів', locative: 'у Львові', cars: 64 },
  { id: 'ivano-frankivsk', name: 'Івано-Франківськ', locative: 'в Івано-Франківську', cars: 38 },
  { id: 'ternopil', name: 'Тернопіль', locative: 'у Тернополі', cars: 22 },
  { id: 'uzhhorod', name: 'Ужгород', locative: 'в Ужгороді', cars: 19 },
  { id: 'lutsk', name: 'Луцьк', locative: 'у Луцьку', cars: 17 },
  { id: 'rivne', name: 'Рівне', locative: 'у Рівному', cars: 14 },
  { id: 'chernivtsi', name: 'Чернівці', locative: 'у Чернівцях', cars: 12 },
];

export const cityById = (id: string) => CITIES.find(c => c.id === id) ?? CITIES[0];
export const TOTAL_CARS = CITIES.reduce((sum, c) => sum + c.cars, 0);
