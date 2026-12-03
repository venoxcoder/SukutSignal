/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CrisisContact {
  id: string;
  number: string;
  nameUz: string;
  nameRu: string;
  descUz: string;
  descRu: string;
  badgeUz: string;
  badgeRu: string;
  available: string;
}

export const CRISIS_CONTACTS: CrisisContact[] = [
  {
    id: '103',
    number: '103',
    nameUz: "Tez tibbiy yordam",
    nameRu: "Скорая медицинская помощь",
    descUz: "Hayot va sog'liq uchun to'g'ridan-to'g'ri xavf yoki og'ir holatlarda shoshilinch chaqiruv.",
    descRu: "Экстренный вызов при непосредственной угрозе жизни и здоровью.",
    badgeUz: "Shoshilinch",
    badgeRu: "Экстренно",
    available: "24/7"
  },
  {
    id: '1146',
    number: '1146',
    nameUz: "Zo'ravonlikdan jabrlanganlar uchun ishonch telefoni",
    nameRu: "Горячая линия помощи пострадавшим от насилия",
    descUz: "Maxfiy va bepul psixologik, huquqiy va ijtimoiy yordam.",
    descRu: "Конфиденциальная бесплатная психологическая и правовая помощь.",
    badgeUz: "Maxfiy / Bepul",
    badgeRu: "Анонимно / Бесплатно",
    available: "24/7"
  },
  {
    id: '116123',
    number: '116123',
    nameUz: "Milliy psixologik ko'mak ishonch tarmog'i",
    nameRu: "Национальная линия психологической поддержки",
    descUz: "Qiyin hayotiy vaziyatga tushib qolgan insonlar uchun anonim suhbat.",
    descRu: "Анонимные консультации для людей в трудной жизненной ситуации.",
    badgeUz: "Psixologik ko'mak",
    badgeRu: "Психологическая помощь",
    available: "24/7"
  },
  {
    id: '1102',
    number: '1102',
    nameUz: "Ichki ishlar vazirligi ishonch telefoni",
    nameRu: "Телефон доверия МВД",
    descUz: "Shaxsiy xavfsizlikka tahdid yuz berganda tezkor xabar berish.",
    descRu: "Сообщение об угрозе личной безопасности и правонарушениях.",
    badgeUz: "Xavfsizlik",
    badgeRu: "Безопасность",
    available: "24/7"
  },
  {
    id: 'youth_line',
    number: '+998 71 200 00 00',
    nameUz: "Yoshlar va talabalar uchun psixologik markaz",
    nameRu: "Центр психологической поддержки молодежи",
    descUz: "O'qishdagi zo'riqish, imtihon stressi va hissiy qiyinchiliklar bo'yicha konsultatsiya.",
    descRu: "Консультации по учебному стрессу, экзаменам и эмоциональным кризисам.",
    badgeUz: "Yoshlar markazi",
    badgeRu: "Молодежный центр",
    available: "09:00 - 18:00"
  }
];

export const GROUNDING_STEPS = [
  {
    count: 5,
    titleUz: "5 ta ko'rayotgan narsangiz",
    titleRu: "5 вещей, которые вы видите",
    descUz: "Atrofingizga qarang va ko'zingiz tushgan 5 xil narsani (masalan: qalam, deraza, soat, daraxt, stul) toping.",
    descRu: "Посмотрите вокруг и найдите 5 предметов (ручка, окно, часы, дерево, лампа).",
    examplesUz: ["Derazadan tushayotgan nur", "Stoldagi qog'oz", "Soatning mili", "Devor rangi", "Kiyimdagi tugma"],
    examplesRu: ["Свет из окна", "Листок бумаги", "Стрелка часов", "Цвет стены", "Пуговица на одежде"]
  },
  {
    count: 4,
    titleUz: "4 ta his qilayotgan jismoniy sezgingiz",
    titleRu: "4 физических ощущения",
    descUz: "Tanangiz nimaga tegayotganini payqang (masalan: oyoq ostidagi pol, kiyimingiz matosi, sovuq havo oqimi, stul suyanadigan joyi).",
    descRu: "Обратите внимание на тактильные ощущения (пол под ногами, ткань рубашки, прохлада воздуха, спинка стула).",
    examplesUz: ["Oyoq ostidagi pol mustahkamligi", "Kiyim matosining yumshoqligi", "Qo'ldagi telefon salqinligi", "Nafas olinganda havo salqinligi"],
    examplesRu: ["Опора пола под ногами", "Мягкость ткани одежды", "Прохлада поверхности стола", "Вдох прохладного воздуха"]
  },
  {
    count: 3,
    titleUz: "3 ta eshitayotgan tovushingiz",
    titleRu: "3 звука, которые вы слышите",
    descUz: "Quloq soling. Uzoqdan yoki yaqindan kelayotgan 3 ta mayda tovushni ajrating (shamol nafasi, soat chertishi, kompyuter shovqini).",
    descRu: "Прислушайтесь к окружающим звукам (шум за окном, тиканье часов, гул кулера, чьи-то шаги).",
    examplesUz: ["Ko'chadagi mashina ovozi", "Soatning chert-chert ovozi", "Xonadagi ventilyator shovqini"],
    examplesRu: ["Шум проезжающей машины", "Тиканье часов", "Фоновый шум вентилятора"]
  },
  {
    count: 2,
    titleUz: "2 ta hidlayotgan hiddingiz",
    titleRu: "2 запаха вокруг вас",
    descUz: "Burun orqali nafas oling. Qanday hidlarni sezyapsiz? (choy hidi, qog'oz hidi, toza havo, atir hidi).",
    descRu: "Вдохните воздух. Какие запахи можно уловить? (чай, свежий воздух, крем, дерево).",
    examplesUz: ["Choy yoki qahva xushbo'yligi", "Toza havo nafasi"],
    examplesRu: ["Аромат чая или кофе", "Свежий воздух из форточки"]
  },
  {
    count: 1,
    titleUz: "1 ta his qilayotgan ta'mingiz",
    titleRu: "1 вкус, который вы ощущаете",
    descUz: "Og'zingizdagi ta'mga e'tibor qarating (oxirgi ichgan suvingiz, choy ta'mi yoki bir qultum toza suv iching).",
    descRu: "Сосредоточьтесь на вкусе во рту (глоток чистой воды, послевкусие мяты или чая).",
    examplesUz: ["Bir qultum toza sovuq suv ta'mi"],
    examplesRu: ["Вкус глотка чистой прохладной воды"]
  }
];
