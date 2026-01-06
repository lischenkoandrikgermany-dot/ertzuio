import { ChannelInfo, VideoCategory, VideoItem } from './types';

// КАНАЛИ АРТИСТА (ДОЗВОЛЕНІ)
export const OFFICIAL_CHANNELS: ChannelInfo[] = [
  {
    name: 'Українські пісні (Barylo)',
    url: 'https://www.youtube.com/channel/UCXRzPkWX59hYAWgwgmpzc7w',
    handle: '@Barylo'
  },
  {
    name: 'Mavka Music',
    url: 'https://www.youtube.com/channel/UCA_3UxgDSooR8btEvbtFe1w',
    handle: '@Mavka'
  },
  {
    name: 'Ukr Music Highlights',
    url: 'https://www.youtube.com/channel/UCXN8Ibh2QGNwZSwFJH423aw',
    handle: '@UkrMusic'
  }
];

// SEO TEXTS
export const SEO_PHRASES = {
  main: "Тут ви знайдете найкращі хіти 2025 року. Наша мета — розвивати сучасну українську музику.",
  download: "Хочете скачати українські пісні 2025? Слухайте їх прямо тут без обмежень.",
  car: "Найдрайвовіші українські пісні в машину для вашої подорожі.",
  wedding: "Романтичні мелодії для незабутнього весілля.",
  modern: "Тільки сучасна українська музика, яка підкорює чарти."
};

// Генерація 20 відео для головної сторінки.
// ВЛАСНИК: Замініть ID 'placeholder_X' на реальні ID відео з ваших каналів.
export const VIDEO_DATABASE: VideoItem[] = [
  {
    id: 'f_tC5A9v55I', // Real ID example
    title: 'Прем\'єра 2025: Головний Хіт',
    category: [VideoCategory.NEW, VideoCategory.CAR],
    description: 'Гучна прем\'єра! Ця пісня розриває чарти.',
    keywords: ['хіти 2025', 'українська музика']
  },
  {
    id: 'dQw4w9WgXcQ', // Placeholder
    title: 'В машину: Нічний Драйв',
    category: [VideoCategory.CAR],
    description: 'Ідеальний бас для твоєї машини.',
    keywords: ['пісні в машину', 'бас']
  },
  {
    id: 'placeholder_3',
    title: 'Українська душа (Лірика)',
    category: [VideoCategory.LYRICAL],
    description: 'Ніжна пісня про кохання.',
    keywords: ['лірика', 'сучасні пісні']
  },
  {
    id: 'placeholder_4',
    title: 'Весільна святкова 2025',
    category: [VideoCategory.WEDDING],
    description: 'Найкращий вибір для весілля.',
    keywords: ['весілля', 'свято']
  },
  {
    id: 'placeholder_5',
    title: 'Танцювальний Хіт Літа',
    category: [VideoCategory.NEW, VideoCategory.CAR],
    description: 'Запалюй на повну!',
    keywords: ['танцювальна', 'клубна']
  },
  {
    id: 'placeholder_6',
    title: 'Дорога додому',
    category: [VideoCategory.CAR, VideoCategory.LYRICAL],
    description: 'Музика для далеких подорожей.',
    keywords: ['в дорогу', 'подорож']
  },
  {
    id: 'placeholder_7',
    title: 'Патріотичний марш',
    category: [VideoCategory.NEW],
    description: 'Сила українського духу.',
    keywords: ['патріотична', 'слава україні']
  },
  {
    id: 'placeholder_8',
    title: 'Романтичний вечір',
    category: [VideoCategory.LYRICAL],
    description: 'Для закоханих сердець.',
    keywords: ['романтика', 'любов']
  },
  {
    id: 'placeholder_9',
    title: 'Bass Boosted Ukraine',
    category: [VideoCategory.CAR],
    description: 'Потужний звук для авто.',
    keywords: ['бас', 'автозвук']
  },
  {
    id: 'placeholder_10',
    title: 'Народні мотиви (Remix)',
    category: [VideoCategory.NEW],
    description: 'Сучасна обробка класики.',
    keywords: ['ремікс', 'фолк']
  },
  {
    id: 'placeholder_11',
    title: 'Перший танець молодят',
    category: [VideoCategory.WEDDING, VideoCategory.LYRICAL],
    description: 'Незабутні емоції.',
    keywords: ['перший танець', 'весільні']
  },
  {
    id: 'placeholder_12',
    title: 'Енергія 2025',
    category: [VideoCategory.CAR, VideoCategory.NEW],
    description: 'Заряджайся енергією.',
    keywords: ['енергія', 'спорт']
  },
  {
    id: 'placeholder_13',
    title: 'Осіння меланхолія',
    category: [VideoCategory.LYRICAL],
    description: 'Спокійна музика для роздумів.',
    keywords: ['осінь', 'спокій']
  },
  {
    id: 'placeholder_14',
    title: 'Вечірка у Києві',
    category: [VideoCategory.NEW],
    description: 'Головний трек столиці.',
    keywords: ['київ', 'паті']
  },
  {
    id: 'placeholder_15',
    title: 'Швидкість 200 км/год',
    category: [VideoCategory.CAR],
    description: 'Тільки для досвідчених водіїв.',
    keywords: ['швидкість', 'драйв']
  },
  {
    id: 'placeholder_16',
    title: 'Мамина пісня',
    category: [VideoCategory.LYRICAL],
    description: 'Присвята найріднішим.',
    keywords: ['мама', 'сім\'я']
  },
  {
    id: 'placeholder_17',
    title: 'Карпатський драйв',
    category: [VideoCategory.CAR],
    description: 'Атмосфера гір.',
    keywords: ['карпати', 'гори']
  },
  {
    id: 'placeholder_18',
    title: 'Святковий настрій',
    category: [VideoCategory.WEDDING, VideoCategory.NEW],
    description: 'Для будь-якого свята.',
    keywords: ['свято', 'гулянка']
  },
  {
    id: 'placeholder_19',
    title: 'Нічні вогні',
    category: [VideoCategory.LYRICAL],
    description: 'Магія нічного міста.',
    keywords: ['ніч', 'місто']
  },
  {
    id: 'placeholder_20',
    title: 'Фінальний акорд 2025',
    category: [VideoCategory.NEW],
    description: 'Найкраще на завершення.',
    keywords: ['топ', 'фінал']
  }
];

export const NAV_LINKS = [
  { label: 'Головна', path: '/' },
  { label: 'Новинки 2025', path: '/new' },
  { label: 'В машину', path: '/playlists/car' },
  { label: 'Лірика', path: '/playlists/lyrical' },
  { label: 'Контакти', path: '/contacts' },
];