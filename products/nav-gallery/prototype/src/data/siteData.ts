export interface GalleryVariant {
  id: 'H1' | 'H2' | 'H3' | 'S1' | 'S2' | 'S3';
  kind: 'header' | 'side-nav';
  href: string;
  title: string;
  shortTitle: string;
  summary: string;
  references: string[];
  surfaceNote: string;
}

export const GALLERY_VARIANTS: GalleryVariant[] = [
  {
    id: 'H1',
    kind: 'header',
    href: './h1.html',
    title: 'Плаваючий скляний хедер зі стисканням',
    shortTitle: 'Плаваючий хедер',
    summary:
      'Повна смуга 72 px (радіус 24) із пошуком ⌘K і сповіщеннями, що при прокрутці плавно стискається до 56 px і 880 px завширшки.',
    references: ['Hovira Energy', 'Sylva CRM', 'Linear', 'Raycast', 'Apple Vision Pro'],
    surfaceNote: 'surface-glass-strong (blur 20, saturate 1.5)',
  },
  {
    id: 'H2',
    kind: 'header',
    href: './h2.html',
    title: 'Хедер із відокремленим мегаменю',
    shortTitle: 'Хедер із мегаменю',
    summary:
      'Скляний хедер відкриває окрему скляну панель мегаменю з відступом 8 px і розмитою завісою над сторінкою.',
    references: ['Nothing', "Arc'teryx", 'Apple Vision Pro', 'On', 'Linear'],
    surfaceNote: 'surface-glass-strong + glass-curtain (blur 20)',
  },
  {
    id: 'H3',
    kind: 'header',
    href: './h3.html',
    title: 'Центрована компактна капсула',
    shortTitle: 'Центрована капсула',
    summary:
      'Лаконічна плаваюча пілюля по центру з маркою та 4 розділами й відокремлена лаймова капсула головної дії праворуч.',
    references: ['Dia', 'Raycast', 'Sylva CRM'],
    surfaceNote: 'surface-glass-strong (radius full, blur 20)',
  },
  {
    id: 'S1',
    kind: 'side-nav',
    href: './s1.html',
    title: 'Рейка іконок, що розгортається в панель',
    shortTitle: 'Рейка ↔ панель',
    summary:
      'Один компонент у двох ширинах (64 ↔ 264 px за 240 ms): лаймове коло й спливні підказки в рейці, групи й лічильники в панелі.',
    references: ['Sylva CRM', 'Hovira Energy', 'Perplexity', 'Material 3'],
    surfaceNote: 'surface-glass (панель, blur 32) + surface-glass-strong (підказки)',
  },
  {
    id: 'S2',
    kind: 'side-nav',
    href: './s2.html',
    title: 'Бічна панель із згортальними розділами',
    shortTitle: 'Панель із розділами',
    summary:
      'Структурована бічна навігація для довідки й довгих каталогів: швидкий фільтр, акордеони груп і тихі нижні посилання.',
    references: ['Sylva CRM', 'Linear Docs', 'Perplexity'],
    surfaceNote: 'surface-glass (панель, blur 32) над тлом',
  },
  {
    id: 'S3',
    kind: 'side-nav',
    href: './s3.html',
    title: 'Мобільна скляна шухляда',
    shortTitle: 'Мобільна шухляда',
    summary:
      'Виїжджає зліва за 280 ms поверх затемнення scrim 56 %, рядки 48 px під палець, пастка фокуса й закриття клавішею Escape.',
    references: ['Sylva CRM', 'Perplexity', 'Raycast', 'Material 3'],
    surfaceNote: 'surface-glass-strong (blur 20) + scrim 56 %',
  },
];

export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
  current?: boolean;
  disabled?: boolean;
  count?: number;
  hasNews?: boolean;
  icon?:
    | 'house'
    | 'grid'
    | 'layers'
    | 'newspaper'
    | 'heart'
    | 'bag'
    | 'lock'
    | 'settings'
    | 'help'
    | 'book'
    | 'sparkles'
    | 'map-pin'
    | 'users';
}

export const PRIMARY_HEADER_LINKS: NavLinkItem[] = [
  { id: 'catalog', label: 'Каталог', href: '#catalog', current: true },
  { id: 'collections', label: 'Колекції', href: '#collections' },
  { id: 'journal', label: 'Журнал', href: '#journal' },
  { id: 'about', label: 'Про нас', href: '#showrooms' },
  { id: 'archive', label: 'Архів', href: '#archive', disabled: true },
];

export const PILL_HEADER_LINKS: NavLinkItem[] = [
  { id: 'journal', label: 'Журнал', href: '#journal', current: true },
  { id: 'catalog', label: 'Каталог', href: '#catalog' },
  { id: 'collections', label: 'Колекції', href: '#collections' },
  { id: 'archive', label: 'Архів', href: '#archive', disabled: true },
];

export interface MegaCategory {
  id: 'catalog' | 'collections';
  label: string;
  rail: { id: string; label: string; badge?: string; disabled?: boolean }[];
  columns: {
    heading: string;
    links: { id: string; label: string; note: string; count?: number; disabled?: boolean }[];
  }[];
  feature: {
    eyebrow: string;
    title: string;
    description: string;
    ctaLabel: string;
    tone: 'teal' | 'amber';
  };
}

export const MEGA_MENU_DATA: Record<'catalog' | 'collections', MegaCategory> = {
  catalog: {
    id: 'catalog',
    label: 'Каталог',
    rail: [
      { id: 'all', label: 'Усі речі', badge: '69' },
      { id: 'spring', label: 'Весняні новинки', badge: '14' },
      { id: 'gifts', label: 'Подарунки для дому' },
      { id: 'care', label: 'Набори для догляду' },
      { id: 'custom', label: 'Індивідуальний пошив', disabled: true },
    ],
    columns: [
      {
        heading: 'Текстиль і їдальня',
        links: [
          { id: 'linen-bed', label: 'Лляна постіль', note: 'Прання в камені, 6 відтінків', count: 18 },
          { id: 'tablecloth', label: 'Скатертини та раннери', note: 'Щільний полтавський льон', count: 14 },
          { id: 'napkins', label: 'Серветки й рушники', note: 'Набори по 4 та 6 штук', count: 10 },
          { id: 'throws', label: 'Вовняні пледи', note: 'Карпатська пряжа, ручне ткацтво', count: 6 },
        ],
      },
      {
        heading: 'Кераміка й світло',
        links: [
          { id: 'tableware', label: 'Столовий посуд', note: 'Камʼяна глина, матова глазур', count: 12 },
          { id: 'vases', label: 'Вази й глеки', note: 'Малі серії гончарів Львова', count: 6 },
          { id: 'lamps', label: 'Настільні лампи', note: 'Тепле світло 2700 К, латунь', count: 5 },
          { id: 'candles', label: 'Свічники та віск', note: 'Бджолиний віск без ароматизаторів', count: 4 },
        ],
      },
    ],
    feature: {
      eyebrow: 'Весняна серія',
      title: 'Тихий льон і матова глина',
      description: 'Чотирнадцять речей для ранкового столу, виготовлених у майстернях Львова та Полтави.',
      ctaLabel: 'Переглянути серію',
      tone: 'teal',
    },
  },
  collections: {
    id: 'collections',
    label: 'Колекції',
    rail: [
      { id: 'ganok', label: 'Ґанок · Весна 2026', badge: 'Нова' },
      { id: 'quiet-light', label: 'Тихе світло' },
      { id: 'podil', label: 'Київський Поділ' },
      { id: 'archive-25', label: 'Осінь 2025 (архів)', disabled: true },
    ],
    columns: [
      {
        heading: 'За простором',
        links: [
          { id: 'bedroom', label: 'Спальня', note: 'Постіль, пледи, мʼяке нічне світло' },
          { id: 'dining', label: 'Їдальня', note: 'Скатертини, керамічні тарілки, карафи' },
          { id: 'living', label: 'Вітальня', note: 'Вази, подушки, свічники з латуні' },
        ],
      },
      {
        heading: 'За матеріалом',
        links: [
          { id: 'flax', label: 'Нефарбований льон', note: 'Природна фактура без відбілювачів' },
          { id: 'stoneware', label: 'Шамотна кераміка', note: 'Випал 1240 °C, стійка до подряпин' },
          { id: 'brass', label: 'Шліфована латунь', note: 'Жива патина з часом' },
        ],
      },
    ],
    feature: {
      eyebrow: 'Колекція Ґанок',
      title: 'Речі для повільних вихідних',
      description: 'Теплий бурштиновий посуд і нефарбований льон, що стає мʼякшим після кожного прання.',
      ctaLabel: 'Відкрити колекцію',
      tone: 'amber',
    },
  },
};

export const SIDE_RAIL_GROUPS: { id: string; label: string; items: NavLinkItem[] }[] = [
  {
    id: 'overview',
    label: 'Огляд',
    items: [
      { id: 'home', label: 'Головна', href: '#top', icon: 'house' },
      { id: 'catalog', label: 'Каталог', href: '#catalog', icon: 'grid', current: true },
      { id: 'collections', label: 'Колекції', href: '#collections', icon: 'layers', count: 12 },
      { id: 'journal', label: 'Журнал', href: '#journal', icon: 'newspaper', count: 3, hasNews: true },
    ],
  },
  {
    id: 'yours',
    label: 'Ваше',
    items: [
      { id: 'saved', label: 'Збережене', href: '#saved', icon: 'heart', count: 4 },
      { id: 'bag', label: 'Кошик', href: '#bag', icon: 'bag' },
      { id: 'orders-archive', label: 'Архів замовлень', href: '#archive', icon: 'lock', disabled: true },
    ],
  },
];

export const SIDE_RAIL_FOOTER: NavLinkItem[] = [
  { id: 'settings', label: 'Налаштування', href: '#settings', icon: 'settings' },
  { id: 'help', label: 'Допомога', href: '#help', icon: 'help' },
];

export interface DocArticle {
  id: string;
  sectionLabel: string;
  title: string;
  lead: string;
  points: { heading: string; text: string }[];
  note: string;
}

export interface SectionedGroup {
  id: string;
  label: string;
  icon: 'book' | 'sparkles' | 'map-pin' | 'users';
  defaultOpen: boolean;
  items: { id: string; label: string; disabled?: boolean }[];
}

export const SECTIONED_GROUPS: SectionedGroup[] = [
  {
    id: 'getting-started',
    label: 'Початок роботи',
    icon: 'book',
    defaultOpen: true,
    items: [
      { id: 'how-to-order', label: 'Як замовити' },
      { id: 'delivery-payment', label: 'Доставка й оплата' },
      { id: 'returns', label: 'Обмін і повернення' },
    ],
  },
  {
    id: 'care',
    label: 'Догляд за речами',
    icon: 'sparkles',
    defaultOpen: true,
    items: [
      { id: 'care-linen', label: 'Льон і текстиль' },
      { id: 'care-ceramics', label: 'Кераміка ручної роботи' },
      { id: 'care-lighting', label: 'Світло й латунь' },
      { id: 'care-wood', label: 'Дерево (готується)', disabled: true },
    ],
  },
  {
    id: 'showrooms',
    label: 'Шоуруми й візити',
    icon: 'map-pin',
    defaultOpen: false,
    items: [
      { id: 'kyiv-podil', label: 'Київ, Поділ' },
      { id: 'lviv-center', label: 'Львів, вул. Вірменська' },
      { id: 'international', label: 'Європейська доставка' },
    ],
  },
  {
    id: 'partners',
    label: 'Партнерам',
    icon: 'users',
    defaultOpen: false,
    items: [
      { id: 'architects', label: 'Архітекторам і студіям' },
      { id: 'corporate', label: 'Корпоративні подарунки' },
    ],
  },
];

export const DOC_ARTICLES: Record<string, DocArticle> = {
  'how-to-order': {
    id: 'how-to-order',
    sectionLabel: 'Початок роботи',
    title: 'Як оформити замовлення',
    lead: 'Усі речі з каталогу виготовляються малими партіями; наявні позиції відправляємо в день оплати або наступного ранку.',
    points: [
      {
        heading: 'Вибір фактури та розміру',
        text: 'На сторінці кожної речі вказано щільність тканини, діаметр кераміки та реальні строки відправки.',
      },
      {
        heading: 'Зразки тканин додому',
        text: 'Перед замовленням постільної білизни можна отримати конверт із 6 клаптиками льону Новою поштою.',
      },
    ],
    note: 'Якщо потрібна порада щодо поєднання кольорів, напишіть у чат шоуруму з 10:00 до 19:00.',
  },
  'delivery-payment': {
    id: 'delivery-payment',
    sectionLabel: 'Початок роботи',
    title: 'Доставка й оплата',
    lead: 'Відправляємо замовлення по Україні за один–два дні та надійно пакуємо кераміку в гофрокартон без зайвого пластику.',
    points: [
      {
        heading: 'Нова пошта по Україні',
        text: 'До відділення або курʼєром за 1–2 робочі дні. Для замовлень від 3 500 ₴ доставка безкоштовна.',
      },
      {
        heading: 'Самовивіз із шоурумів',
        text: 'Можна забрати замовлення в Києві на Подолі або у Львові на Вірменській у день підтвердження.',
      },
      {
        heading: 'Оплата без передоплати або карткою',
        text: 'Працюють Apple Pay, Google Pay, безготівковий рахунок для студій та післяплата при отриманні.',
      },
    ],
    note: 'Кожна керамічна посилка застрахована на повну вартість — у разі пошкодження надсилаємо заміну за наш рахунок.',
  },
  returns: {
    id: 'returns',
    sectionLabel: 'Початок роботи',
    title: 'Обмін і повернення',
    lead: 'Речі у первинному стані можна обміняти чи повернути протягом 14 днів після отримання.',
    points: [
      {
        heading: 'Просте повернення',
        text: 'Достатньо назвати номер замовлення — ми сформуємо накладну на зворотну відправку.',
      },
      {
        heading: 'Повернення коштів',
        text: 'Переказуємо на картку протягом 2 робочих днів після огляду речі на складі у Львові.',
      },
    ],
    note: 'Постільна білизна після прання обміну не підлягає, тож радимо спершу прикласти тканину при денному світлі.',
  },
  'care-linen': {
    id: 'care-linen',
    sectionLabel: 'Догляд за речами',
    title: 'Догляд за льоном і текстилем',
    lead: 'Наш льон уже пройшов помʼякшення в камені, тому не сідає й стає приємнішим на дотик після кожного прання.',
    points: [
      {
        heading: 'Прання при 30–40 °C',
        text: 'Обирайте делікатний режим без оптичних відбілювачів і кондиціонерів, які забивають волокно.',
      },
      {
        heading: 'Природне сушіння',
        text: 'Струсіть вологу скатертину й сушіть у тіні — льон виглядає найспокійніше без прасування.',
      },
    ],
    note: 'Свіжі плями від вина чи кави промийте прохолодною водою з господарським милом до основного прання.',
  },
  'care-ceramics': {
    id: 'care-ceramics',
    sectionLabel: 'Догляд за речами',
    title: 'Кераміка ручної роботи',
    lead: 'Столовий посуд випалюється при 1240 °C з камʼяної глини, тому витримує щоденне користування.',
    points: [
      {
        heading: 'Посудомийна машина',
        text: 'Тарілки й чашки з глазурованим дном підходять для щоденного миття; не ставте їх впритул.',
      },
      {
        heading: 'Без різкого перепаду температур',
        text: 'Не заливайте окріп у посуд одразу з холодильника, щоб глазур залишалася без сіточки кракелюру.',
      },
    ],
    note: 'Сліди від металевих приборів на матовій глазурі легко знімаються пастою з харчової соди.',
  },
  'care-lighting': {
    id: 'care-lighting',
    sectionLabel: 'Догляд за речами',
    title: 'Світло й латунь',
    lead: 'Абажури з нефарбованого льону та основа з нелакованої латуні старіють шляхетно й не потребують агресивної хімії.',
    points: [
      {
        heading: 'Сухе очищення абажура',
        text: 'Знімайте пил мʼякою щіткою або липким валиком для одягу раз на кілька тижнів.',
      },
      {
        heading: 'Лампи теплого спектра',
        text: 'У комплекті йде світлодіодна лампа 2700 К з індексом передачі кольору CRI 95+.',
      },
    ],
    note: 'Якщо хочете повернути латуні первинний блиск, протріть її краплею лимонного соку й сухою серветкою.',
  },
  'kyiv-podil': {
    id: 'kyiv-podil',
    sectionLabel: 'Шоуруми й візити',
    title: 'Шоурум у Києві на Подолі',
    lead: 'Світла кімната на вул. Воздвиженській, 24, де можна відчути тканину на дотик і побачити світло ламп у сутінках.',
    points: [
      { heading: 'Години роботи', text: 'Щоденно з 11:00 до 20:00, без попереднього запису.' },
      { heading: 'Добір під інтерʼєр', text: 'Приносьте зразки фарби чи підлоги — допоможемо підібрати відтінок льону.' },
    ],
    note: 'Поруч є зручна зупинка для авто, щоб комфортно забрати габаритне замовлення.',
  },
  'lviv-center': {
    id: 'lviv-center',
    sectionLabel: 'Шоуруми й візити',
    title: 'Шоурум і майстерня у Львові',
    lead: 'Наш перший простір у дворику на вул. Вірменській, 18, поруч із керамічною майстернею.',
    points: [
      { heading: 'Години роботи', text: 'Вівторок – неділя, з 10:30 до 19:30.' },
      { heading: 'Малі гончарні серії', text: 'Частина ваз і глеків доступна лише в шоурумі в одиничних примірниках.' },
    ],
    note: 'Щосуботи о 12:00 пригощаємо фільтр-кавою в наших чашках із нової партії.',
  },
  international: {
    id: 'international',
    sectionLabel: 'Шоуруми й візити',
    title: 'Європейська доставка',
    lead: 'Надсилаємо текстиль і кераміку в Польщу, Німеччину, Чехію, Нідерланди та інші країни ЄС.',
    points: [
      { heading: 'Термін у дорозі', text: '7–12 робочих днів із відстеженням посилки від Львова до дверей.' },
      { heading: 'Подвійне пакування', text: 'Для міжнародних перевезень кераміку кладемо у подвійний короб з паперовим наповнювачем.' },
    ],
    note: 'Точну вартість доставки розраховуємо автоматично за вагою під час оформлення.',
  },
  architects: {
    id: 'architects',
    sectionLabel: 'Партнерам',
    title: 'Архітекторам і дизайн-студіям',
    lead: 'Працюємо з житловими інтерʼєрами, бутик-готелями та кавʼярнями по всій Україні.',
    points: [
      { heading: 'Комплектація під проєкт', text: 'Пошиємо скатертини й штори за нестандартними розмірами та надамо 3D-моделі ламп.' },
      { heading: 'Зразки для презентації', text: 'Надсилаємо бокс із повним набором тканин і викрасів глазурі протягом двох днів.' },
    ],
    note: 'Партнерська знижка діє вже з першого проєктного замовлення.',
  },
  corporate: {
    id: 'corporate',
    sectionLabel: 'Партнерам',
    title: 'Корпоративні подарунки',
    lead: 'Спокійні, тактильні набори з льону, керамічних чашок та воскових свічок без навʼязливого брендування.',
    points: [
      { heading: 'Тираж від 15 наборів', text: 'Узгоджуємо палітру, пакування та листівку ручного друку за 3–4 тижні.' },
      { heading: 'Індивідуальна розсилка', text: 'Можемо відправити подарунки напряму на адреси ваших колег або партнерів.' },
    ],
    note: 'Виставляємо рахунок із повним пакетом документів для юридичних осіб.',
  },
};

export const DEMO_TILES = [
  {
    id: 'linen',
    title: 'Льон',
    count: '42 речі',
    caption: 'Постіль, скатертини й серветки природного відтінку',
    tone: 'teal' as const,
  },
  {
    id: 'ceramics',
    title: 'Кераміка',
    count: '18 речей',
    caption: 'Камʼяна глина, матова глазур, ручне формування',
    tone: 'amber' as const,
  },
  {
    id: 'lighting',
    title: 'Світло',
    count: '9 речей',
    caption: 'Теплі лампи 2700 К з латуні та нефарбованого льону',
    tone: 'moss' as const,
  },
];

export const JOURNAL_STORIES = [
  {
    id: 'story-1',
    tag: 'Матеріали · 6 хв читання',
    title: 'Як полтавський льон змінює акустику й світло в кімнаті',
    excerpt:
      'Щільна тканина гасить відлуння у квартирах із високими стелями та мʼяко розсіює ранкове сонце без глухого затемнення.',
  },
  {
    id: 'story-2',
    tag: 'Майстерня · Львів',
    title: 'Чому наші тарілки випалюються двічі при 1240 °C',
    excerpt:
      'Другий випал спікає глину до щільності каменю: край лишається тонким, а посуд спокійно витримує роки щоденного столу.',
  },
  {
    id: 'story-3',
    tag: 'Світло · Довідник',
    title: 'Три сценарії вечірнього освітлення для тихої вітальні',
    excerpt:
      'Поєднання низької настільної лампи, теплої свічки та відбитого світла від стіни знімає втому очей швидше за верхню люстру.',
  },
];
