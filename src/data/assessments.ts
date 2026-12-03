/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AssessmentTest } from '../types';

export const ASSESSMENT_TESTS: AssessmentTest[] = [
  {
    id: 'stress',
    titleUz: "Umumiy zo'riqish va stress darajasi",
    titleRu: "Общий уровень стресса и напряжения",
    descUz: "So'nggi 2 hafta davomida o'zingizda his qilgan ruhiy va jismoniy zo'riqish darajasini aniqlash.",
    descRu: "Определение уровня эмоционального и физического напряжения за последние 2 недели.",
    estimatedTimeUz: "3 daqiqa",
    estimatedTimeRu: "3 минуты",
    options: [
      { value: 0, labelUz: "Hech qachon", labelRu: "Никогда" },
      { value: 1, labelUz: "Ba'zida", labelRu: "Иногда" },
      { value: 2, labelUz: "Tez-tez", labelRu: "Часто" },
      { value: 3, labelUz: "Deyarli har doim", labelRu: "Почти всегда" }
    ],
    questions: [
      {
        id: 1,
        questionUz: "Kutilmagan hodisalar sababli o'zingizni asabiy yoki bezovta his qildingizmi?",
        questionRu: "Чувствовали ли вы раздражительность из-за неожиданных событий?"
      },
      {
        id: 2,
        questionUz: "Hayotingizdagi muhim masalalarni nazorat qila olmayotgandek tuyuldumi?",
        questionRu: "Казалось ли вам, что вы не можете контролировать важные вещи в жизни?"
      },
      {
        id: 3,
        questionUz: "Vazifalar va majburiyatlar haddan tashqari ko'payib ketganini his qildingizmi?",
        questionRu: "Ощущали ли вы перегруженность делами и обязанностями?"
      },
      {
        id: 4,
        questionUz: "Kechqurun uxlashga yotganda miyangizdagi fikrlarni to'xtatish qiyin bo'ldimi?",
        questionRu: "Трудно ли было остановить поток мыслей перед сном?"
      },
      {
        id: 5,
        questionUz: "Kundalik mayda qiyinchiliklar tufayli tez jahl yoki sabrsizlik paydo bo'ldimi?",
        questionRu: "Возникала ли вспыльчивость или раздражение по мелким поводам?"
      },
      {
        id: 6,
        questionUz: "Tana a'zolarida (yelka, bo'yin, bosh) zo'riqish yoki og'irlik sezyapsizmi?",
        questionRu: "Чувствуете ли вы физическое напряжение в плечах, шее или головную боль?"
      },
      {
        id: 7,
        questionUz: "O'zingizga yoqadigan mashg'ulotlardan ham quvonch his qilmaslik holati bo'ldimi?",
        questionRu: "Испытывали ли вы трудности с получением удовольствия от любимых занятий?"
      }
    ],
    getFeedback: (score: number) => {
      if (score <= 5) {
        return {
          levelUz: "Past darajadagi zo'riqish",
          levelRu: "Низкий уровень стресса",
          badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
          descriptionUz: "Sizning hissiy holatingiz nisbatan barqaror va muvozanatli. Stressga qarshi ichki resurslaringiz yetarli.",
          descriptionRu: "Ваше состояние относительно стабильно и сбалансировано. Внутренних ресурсов достаточно.",
          recommendationsUz: [
            "Muntazam dam olish va uyqu tartibiga rioya qilishda davom eting.",
            "O'z-o'ziga yordam bo'limidagi sekin nafas mashqlarini profilaktika uchun qo'llang.",
            "O'zingizga yoqimli mashg'ulotlar uchun kun davomida vaqt ajrating."
          ],
          recommendationsRu: [
            "Продолжайте соблюдать режим отдыха и сна.",
            "Используйте дыхательные упражнения для поддержания баланса.",
            "Выделяйте время для приятных восстанавливающих занятий."
          ],
          isHighRisk: false
        };
      } else if (score <= 13) {
        return {
          levelUz: "O'rtacha darajadagi zo'riqish",
          levelRu: "Умеренный уровень стресса",
          badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
          descriptionUz: "Sizda ma'lum darajada to'plangan charchoq va ruhiy zo'riqish belgilari mavjud. Bu tanangizning dam olishga chaqiruvchi signali bo'lishi mumkin.",
          descriptionRu: "Присутствуют признаки накопленной усталости и напряжения. Организму требуется качественное восстановление.",
          recommendationsUz: [
            "Kichik qadam rejasi yordamida kunlik yuklamani engillashtiring.",
            "5-4-3-2-1 hozirgi lahzaga qaytish texnikasini har kuni 1 marta bajaring.",
            "Zarur bo'lsa, platformada psixolog bilan anonim suhbat uchun murojaat qoldiring."
          ],
          recommendationsRu: [
            "Снизьте нагрузку с помощью плана микро-шагов.",
            "Практикуйте заземление 5-4-3-2-1 один раз в день.",
            "При необходимости оставьте анонимный запрос психологу для консультации."
          ],
          isHighRisk: false
        };
      } else {
        return {
          levelUz: "Yuqori darajadagi zo'riqish",
          levelRu: "Высокий уровень стресса",
          badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
          descriptionUz: "Sizda kuchli zo'riqish va ruhiy charchoq holati kuzatilmoqda. Yolg'iz qolmaslik va qo'llab-quvvatlash olish juda muhim.",
          descriptionRu: "Наблюдается выраженный стресс и эмоциональное истощение. Важно не оставаться наедине с этим состоянием.",
          recommendationsUz: [
            "Ushbu natijani psixologga maxfiy murojaatga biriktirib yordam so'rang.",
            "Shoshilinch holatda ishonchli insoningiz yoki ishonch telefoniga qo'ng'iroq qiling.",
            "Bugun o'zingizga majburiy bo'lmagan vazifalarni bekor qilib, to'liq dam oling."
          ],
          recommendationsRu: [
            "Прикрепите результат к запросу психологу и получите профессиональный совет.",
            "В острой ситуации позвоните на горячую линию психологической поддержки.",
            "Снимите с себя второстепенные задачи и позвольте себе отдых."
          ],
          isHighRisk: true
        };
      }
    }
  },
  {
    id: 'anxiety',
    titleUz: "Xavotir va bezovtalik tekshiruvi (GAD-7)",
    titleRu: "Скрининг тревоги и беспокойства (GAD-7)",
    descUz: "Bezovtalik, asabiylik va ichki tinchsizlik darajasini aniqlovchi xalqaro standart test.",
    descRu: "Международный стандарт для оценки уровня тревожности, беспокойства и внутреннего напряжения.",
    estimatedTimeUz: "2-3 daqiqa",
    estimatedTimeRu: "2-3 минуты",
    options: [
      { value: 0, labelUz: "Umuman yo'q", labelRu: "Вовсе нет" },
      { value: 1, labelUz: "Bir necha kun", labelRu: "Несколько дней" },
      { value: 2, labelUz: "Haftaning yarmidan ko'p", labelRu: "Более половины дней" },
      { value: 3, labelUz: "Deyarli har kuni", labelRu: "Почти каждый день" }
    ],
    questions: [
      {
        id: 1,
        questionUz: "Asabiylik, xavotir yoki haddan tashqari taranglik hissi?",
        questionRu: "Чувство нервозности, тревоги или сильного напряжения?"
      },
      {
        id: 2,
        questionUz: "Xavotirli fikrlarni to'xtata olmaslik yoki nazorat qila olmaslik?",
        questionRu: "Неспособность остановить или контролировать беспокойство?"
      },
      {
        id: 3,
        questionUz: "Har xil narsalar haqida haddan tashqari ko'p qayg'urish?",
        questionRu: "Чрезмерное беспокойство по самым разным поводам?"
      },
      {
        id: 4,
        questionUz: "Bo'shashish (dam olish) qiyinligi?",
        questionRu: "Трудности с расслаблением?"
      },
      {
        id: 5,
        questionUz: "Bir joyda tinch o'tira olmaslik darajasida bezovtalik?",
        questionRu: "Настолько сильное беспокойство, что трудно усидеть на месте?"
      },
      {
        id: 6,
        questionUz: "Tez xafa bo'lish yoki asabiylashish?",
        questionRu: "Легкая раздражительность или вспыльчивость?"
      },
      {
        id: 7,
        questionUz: "Go'yo qandaydir yomon hodisa yuz beradigandek qo'rquv hissi?",
        questionRu: "Страх, будто вот-вот случится что-то ужасное?"
      }
    ],
    getFeedback: (score: number) => {
      if (score <= 4) {
        return {
          levelUz: "Minimal xavotir",
          levelRu: "Минимальная тревога",
          badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
          descriptionUz: "Sizda bezovtalik darajasi me'yorda. Kundalik tashvishlar nazorat ostida.",
          descriptionRu: "Уровень тревожности в пределах нормы. Повседневные заботы под контролем.",
          recommendationsUz: [
            "Kun tartibi va toza havoda yurishni davom ettiring.",
            "Sokin nafas mashqlarini tanaffuslarda qo'llang."
          ],
          recommendationsRu: [
            "Поддерживайте режим дня и регулярные прогулки.",
            "Используйте дыхательные паузы в течение дня."
          ],
          isHighRisk: false
        };
      } else if (score <= 9) {
        return {
          levelUz: "Yengil xavotir",
          levelRu: "Легкая тревога",
          badgeColor: "bg-blue-100 text-blue-800 border-blue-200",
          descriptionUz: "Sizda davriy xavotirlanish belgilari bor. Ular ko'pincha vaqtinchalik vaziyatlar yoki charchoq bilan bog'liq bo'ladi.",
          descriptionRu: "Периодические эпизоды беспокойства, часто связанные с текущими задачами или усталостью.",
          recommendationsUz: [
            "Axborot maydonini cheklang (ijtimoiy tarmoqlardagi salbiy xabarlarni kamaytiring).",
            "Hozirgi lahzaga qaytish (5-4-3-2-1) mashqini har safar xavotir kelganda qo'llang."
          ],
          recommendationsRu: [
            "Ограничьте поток новостей и негативного контента.",
            "Применяйте технику заземления 5-4-3-2-1 при нарастании тревоги."
          ],
          isHighRisk: false
        };
      } else if (score <= 14) {
        return {
          levelUz: "O'rtacha xavotir",
          levelRu: "Умеренная тревога",
          badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
          descriptionUz: "Xavotirlanish kundalik faoliyatingizga, uyqu va diqqatga ta'sir ko'rsatishni boshlagan.",
          descriptionRu: "Тревога начинает влиять на качество сна, концентрацию и продуктивность.",
          recommendationsUz: [
            "Sekin nafas va kvadrat nafas mashqlarini muntazam 2-3 marta bajaring.",
            "Platforma orqali mutaxassisga maxfiy murojaat yuborish tavsiya etiladi."
          ],
          recommendationsRu: [
            "Практикуйте дыхание по квадрату 2-3 раза в день.",
            "Рекомендуется направить анонимный запрос психологу платформы."
          ],
          isHighRisk: false
        };
      } else {
        return {
          levelUz: "Kuchli xavotir darajasi",
          levelRu: "Выраженная тревога",
          badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
          descriptionUz: "Bezovtalik yuqori darajada. Bu holat o'zingizni erkin va xotirjam his qilishingizga xalaqit berishi mumkin. Yordam olish tabiiy va to'g'ri qadamdir.",
          descriptionRu: "Высокий уровень тревоги существенно истощает силы. Профессиональная поддержка поможет вернуть спокойствие.",
          recommendationsUz: [
            "Mutaxassis bilan bog'lanish uchun darhol murojaat shaklini to'ldiring.",
            "Agar vahima (panika) boshlansa, xavfsiz joyga o'tiring va sekin chuqur nafas oling.",
            "Yaqinlaringizdan biriga holatingiz haqida xabar bering."
          ],
          recommendationsRu: [
            "Заполните форму конфиденциального обращения к специалисту.",
            "При приступе паники сядьте в безопасное место и делайте медленный глубокий выдох.",
            "Поделитесь переживаниями с доверенным человеком."
          ],
          isHighRisk: true
        };
      }
    }
  },
  {
    id: 'mood',
    titleUz: "Hissiy holat va kayfiyat darajasi (PHQ-9)",
    titleRu: "Эмоциональное состояние и настроение (PHQ-9)",
    descUz: "Kayfiyatingiz, motivatsiya va ichki quvvat darajasini baholash uchun mo'ljallangan.",
    descRu: "Оценка общего эмоционального тонуса, уровня энергии и мотивации.",
    estimatedTimeUz: "3 daqiqa",
    estimatedTimeRu: "3 минуты",
    options: [
      { value: 0, labelUz: "Umuman yo'q", labelRu: "Вовсе нет" },
      { value: 1, labelUz: "Bir necha kun", labelRu: "Несколько дней" },
      { value: 2, labelUz: "Haftaning yarmidan ko'p", labelRu: "Более половины дней" },
      { value: 3, labelUz: "Deyarli har kuni", labelRu: "Почти каждый день" }
    ],
    questions: [
      {
        id: 1,
        questionUz: "Biror ishni qilishga qiziqish yoki mamnuniyatning kamligi?",
        questionRu: "Мало интереса или удовольствия от дел?"
      },
      {
        id: 2,
        questionUz: "Tushkunlik, ruhiy cho'kish yoki umidsizlik hissi?",
        questionRu: "Чувство подавленности, тоски или безнадежности?"
      },
      {
        id: 3,
        questionUz: "Uxlashga qiynalish, tez-tez uyg'onish yoki aksincha, haddan ortiq ko'p uxlash?",
        questionRu: "Трудности с засыпанием, прерывистый сон или излишняя сонливость?"
      },
      {
        id: 4,
        questionUz: "Charchoq hissi yoki kuch-quvvat yetishmasligi?",
        questionRu: "Чувство усталости или упадок сил?"
      },
      {
        id: 5,
        questionUz: "Ishtahaning pasayishi yoki aksincha, haddan ortiq ko'p yeb qo'yish?",
        questionRu: "Плохой аппетит или переедание?"
      },
      {
        id: 6,
        questionUz: "O'zingizdan qoniqmaslik yoki yaqinlaringizni uyaltirgandek his qilish?",
        questionRu: "Плохое мнение о себе, чувство вины или неудачи?"
      },
      {
        id: 7,
        questionUz: "Kitob o'qish yoki diqqatni jamlashga qiynalish?",
        questionRu: "Трудности с концентрацией внимания (чтение, работа)?"
      }
    ],
    getFeedback: (score: number) => {
      if (score <= 4) {
        return {
          levelUz: "Ijobiy va barqaror kayfiyat",
          levelRu: "Стабильное настроение",
          badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
          descriptionUz: "Sizning hissiy zaxirangiz yaxshi holatda. O'z qiziqishlaringiz va quvvatlantiruvchi mashg'ulotlaringizni qo'llab-quvvatlang.",
          descriptionRu: "Эмоциональный ресурс в хорошем состоянии. Сохраняйте привычный ритм заботы о себе.",
          recommendationsUz: [
            "Hissiyotlar kundaligiga minnatdorchilik qaydlarini yozib boring.",
            "Do'stlar va yaqinlar bilan jonli muloqotni saqlang."
          ],
          recommendationsRu: [
            "Ведите короткие заметки благодарности в дневнике настроения.",
            "Поддерживайте живой контакт с близкими."
          ],
          isHighRisk: false
        };
      } else if (score <= 9) {
        return {
          levelUz: "Yengil tushkunlik belgilari",
          levelRu: "Легкий спад настроения",
          badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
          descriptionUz: "Vaqtinchalik kuch yetishmasligi yoki tushkunlik belgilari bor. Kichik ijobiy harakatlar holatni yaxshilashga yordam beradi.",
          descriptionRu: "Присутствуют признаки временного спада энергии или апатии. Помогут маленькие ежедневные шаги.",
          recommendationsUz: [
            "Har kuni bitta kichik foydali ish rejasini tanlang va bajaring.",
            "Kunduzgi quyosh nuri ostida 15 daqiqa sayr qiling.",
            "O'zingizni ayblashdan to'xtang — charchoq tabiiy holat."
          ],
          recommendationsRu: [
            "Выполняйте хотя бы одно маленькое приятное действие в день.",
            "Гуляйте при дневном свете не менее 15 минут.",
            "Не корите себя за сниженную продуктивность — отдых необходим."
          ],
          isHighRisk: false
        };
      } else {
        return {
          levelUz: "Kuchli tushkunlik holati",
          levelRu: "Выраженный спад настроения",
          badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
          descriptionUz: "Sizda sezilarli darajada hissiy bosim va energiya yetishmasligi mavjud. Professional psixologik ko'mak sizga kuchingizni tiklash yo'lini topishda yordam beradi.",
          descriptionRu: "Заметный дефицит энергии и эмоциональное истощение. Консультация специалиста поможет найти выход.",
          recommendationsUz: [
            "Psixologga murojaat bo'limidan foydalanib yordam so'rang.",
            "Shoshilinch holatda ishonch telefoni mutaxassislari bilan suhbatlashing.",
            "Yodingizda bo'lsin: bu holat abadiy emas, yordam so'rash — kuchlilik belgisidir."
          ],
          recommendationsRu: [
            "Воспользуйтесь разделом обращения к психологу.",
            "При острой тяжести обратитесь на горячую линию поддержки.",
            "Помните: это состояние преодолимо, просьба о помощи — признак силы."
          ],
          isHighRisk: true
        };
      }
    }
  },
  {
    id: 'burnout',
    titleUz: "Hissiy charchoq va so'nish (Burnout)",
    titleRu: "Эмоциональное выгорание (Burnout)",
    descUz: "O'qish yoki ish faoliyatidagi surunkali charchoq, apatiya va ichki quvvatsizlikni tekshirish.",
    descRu: "Проверка на хроническую усталость, апатию и выгорание в учебе или работе.",
    estimatedTimeUz: "2 daqiqa",
    estimatedTimeRu: "2 минуты",
    options: [
      { value: 0, labelUz: "Hech qachon", labelRu: "Никогда" },
      { value: 1, labelUz: "Kamdan-kam", labelRu: "Редко" },
      { value: 2, labelUz: "Haftada bir necha bor", labelRu: "Несколько раз в неделю" },
      { value: 3, labelUz: "Har kuni", labelRu: "Каждый день" }
    ],
    questions: [
      {
        id: 1,
        questionUz: "Ertalab uyg'onganingizda, oldinda yana bir ish/o'qish kuni borligini o'ylab charchoq sezasizmi?",
        questionRu: "Просыпаясь утром, чувствуете ли вы усталость при мысли о предстоящем дне?"
      },
      {
        id: 2,
        questionUz: "Odamlar bilan muloqot qilishdan toliqish yoki barcha bilan aloqani uzish istagi bormi?",
        questionRu: "Устаете ли вы от общения с людьми, хочется ли от всех отдалиться?"
      },
      {
        id: 3,
        questionUz: "Qilgan mehnatingiz yoki natijalaringiz o'zingizga ma'nosizdek tuyulyaptimi?",
        questionRu: "Кажутся ли ваши результаты и усилия бессмысленными?"
      },
      {
        id: 4,
        questionUz: "Kundalik ishlarga e'tibor qaratish va konsentratsiya juda qiyinlashganmi?",
        questionRu: "Стало ли трудно концентрироваться на привычных задачах?"
      },
      {
        id: 5,
        questionUz: "Dam olish kunlari ham charchoq ketmayotgandek tuyulyaptimi?",
        questionRu: "Кажется ли, что даже выходные не приносят отдыха?"
      }
    ],
    getFeedback: (score: number) => {
      if (score <= 4) {
        return {
          levelUz: "So'nish xavfi yo'q",
          levelRu: "Низкий риск выгорания",
          badgeColor: "bg-emerald-100 text-emerald-800 border-emerald-200",
          descriptionUz: "Sizning mehnat va dam olish balansingiz yaxshi saqlanmoqda.",
          descriptionRu: "Баланс работы/учебы и отдыха поддерживается хорошо.",
          recommendationsUz: ["Shaxsiy chegaralarni va sevimli mashg'ulotlarni saqlang."],
          recommendationsRu: ["Сохраняйте личные границы и регулярное хобби."],
          isHighRisk: false
        };
      } else if (score <= 9) {
        return {
          levelUz: "Boshlang'ich so'nish bosqichi",
          levelRu: "Начальная стадия выгорания",
          badgeColor: "bg-amber-100 text-amber-800 border-amber-200",
          descriptionUz: "Surunkali charchoq to'planmoqda. Tana va ong tanaffus talab qilmoqda.",
          descriptionRu: "Накапливается хроническое переутомление. Требуются качественные паузы.",
          recommendationsUz: [
            "Ish/o'qish va dam olish orasiga aniq chegara qo'ying.",
            "Kechki payt telefon va xabarlarni cheklang."
          ],
          recommendationsRu: [
            "Установите четкие границы между рабочим временем и отдыхом.",
            "Отключайте уведомления в вечернее время."
          ],
          isHighRisk: false
        };
      } else {
        return {
          levelUz: "Yuqori darajadagi hissiy so'nish",
          levelRu: "Выраженное эмоциональное выгорание",
          badgeColor: "bg-rose-100 text-rose-800 border-rose-200",
          descriptionUz: "Kuchli hissiy va jismoniy charchoq. Buni e'tiborsiz qoldirish salomatlikka zarar yetkazishi mumkin.",
          descriptionRu: "Глубокое истощение ресурсов. Важно пересмотреть нагрузку и получить поддержку.",
          recommendationsUz: [
            "Zudlik bilan to'liq dam olish va yuklamani kamaytirish zarur.",
            "Psixolog bilan tiklanish strategiyasini tuzish uchun murojaat qiling."
          ],
          recommendationsRu: [
            "Необходима качественная перезагрузка и снижение нагрузки.",
            "Обратитесь к психологу для составления плана восстановления."
          ],
          isHighRisk: true
        };
      }
    }
  }
];

export const INITIAL_MICRO_STEPS = [
  "10 daqiqa toza havoda sayr qilish",
  "Bir piyola iliq choy ichib, tanaffus qilish",
  "Chuqur sekin nafas mashqini 3 daqiqa bajarish",
  "Yaqin do'st yoki oila a'zosiga iliq so'z aytish",
  "Kechqurun uxlashdan 30 daqiqa oldin ekranni o'chirish"
];

export const INITIAL_MICRO_STEPS_RU = [
  "10 минут спокойной прогулки на свежем воздухе",
  "Выпить чашку теплого чая без спешки",
  "Сделать 3 минуты дыхательного упражнения",
  "Сказать доброе слово близкому человеку",
  "Выключить экраны за 30 минут до сна"
];
