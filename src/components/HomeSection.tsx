/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ArrowRight, 
  Heart, 
  Mail, 
  Sparkles, 
  CheckCircle2, 
  Activity,
  Headphones,
  BookOpen
} from 'lucide-react';
import { Language, SectionType } from '../types';

interface HomeSectionProps {
  language: Language;
  onNavigate: (section: SectionType) => void;
  onQuickMoodCheck: (mood: string) => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  language,
  onNavigate,
  onQuickMoodCheck
}) => {
  const quickMoods = [
    { emoji: '🌿', nameUz: "Xotirjam", nameRu: "Спокойно" },
    { emoji: '⚡', nameUz: "Zo'riqishda", nameRu: "В стрессе" },
    { emoji: '🌧️', nameUz: "Tushkun", nameRu: "Грустно" },
    { emoji: '🌀', nameUz: "Xavotirli", nameRu: "Тревожно" },
    { emoji: '🔋', nameUz: "Charchagan", nameRu: "Усталость" },
    { emoji: '☀️', nameUz: "Yaxshi", nameRu: "Хорошо" }
  ];

  return (
    <div className="space-y-6">
      {/* Main Introduction Card */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 p-6 md:p-8 shadow-xs transition-colors">
        {/* Subtitle tag */}
        <div className="mb-3">
          <span className="text-xs font-semibold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 px-2.5 py-1 rounded-md">
            {language === 'uz' ? "Siz yolg'iz emassiz" : "Вы не одни"}
          </span>
        </div>

        {/* Title */}
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-900 dark:text-white tracking-tight mb-3">
          {language === 'uz'
            ? "Yordam so'rash — kuchlilik belgisi."
            : "Просить о помощи — признак силы."}
        </h2>

        {/* Subtext */}
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-3xl">
          {language === 'uz'
            ? "Ba'zan inson o'zidagi zo'riqish, xavotir yoki charchoqni boshqalarga bildirmasligi mumkin. SUKUT SIGNALI yordamga murojaat qilishni osonlashtirish va psixologik ko'mak yo'lini topishga yordam beradi."
            : "Порой человек скрывает внутреннее напряжение, тревогу или усталость от окружающих. SUKUT SIGNALI создан, чтобы облегчить путь к психологической поддержке и найти подходящую помощь."}
        </p>

        {/* 3 Pillar Cards (01, 02, 03) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Card 01 */}
          <button
            type="button"
            onClick={() => onNavigate('assessment')}
            className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-sky-50/60 dark:hover:bg-slate-800 hover:border-sky-300 dark:hover:border-sky-600 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-bold text-[#174668] dark:text-sky-400">01</span>
              <Heart className="w-4 h-4 text-slate-400 group-hover:text-[#174668] dark:group-hover:text-sky-400 transition-colors" />
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1 group-hover:text-[#174668] dark:group-hover:text-sky-400 transition-colors">
              {language === 'uz' ? "Holatingizni o'zingiz baholang" : "Оцените свое состояние"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              {language === 'uz'
                ? "Stress, xavotir va hissiy charchoq testlari orqali ichki holatni aniqlang."
                : "Тесты на стресс, тревогу и эмоциональное выгорание с мгновенной обратной связью."}
            </p>
          </button>

          {/* Card 02 */}
          <button
            type="button"
            onClick={() => onNavigate('request')}
            className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-sky-50/60 dark:hover:bg-slate-800 hover:border-sky-300 dark:hover:border-sky-600 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-bold text-[#174668] dark:text-sky-400">02</span>
              <Mail className="w-4 h-4 text-slate-400 group-hover:text-[#174668] dark:group-hover:text-sky-400 transition-colors" />
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1 group-hover:text-[#174668] dark:group-hover:text-sky-400 transition-colors">
              {language === 'uz' ? "Psixologga murojaat tayyorlang" : "Подготовьте обращение"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              {language === 'uz'
                ? "Shaxsiy ma'lumotlarsiz, to'liq anonim holda mutaxassisdan ko'mak so'rang."
                : "Задайте вопрос специалисту конфиденциально и без раскрытия персональных данных."}
            </p>
          </button>

          {/* Card 03 */}
          <button
            type="button"
            onClick={() => onNavigate('self_help')}
            className="text-left p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-sky-50/60 dark:hover:bg-slate-800 hover:border-sky-300 dark:hover:border-sky-600 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-lg font-bold text-[#174668] dark:text-sky-400">03</span>
              <Sparkles className="w-4 h-4 text-slate-400 group-hover:text-[#174668] dark:group-hover:text-sky-400 transition-colors" />
            </div>
            <h3 className="font-semibold text-slate-900 dark:text-white text-sm mb-1 group-hover:text-[#174668] dark:group-hover:text-sky-400 transition-colors">
              {language === 'uz' ? "O'z-o'ziga yordam vositalari" : "Инструменты самопомощи"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
              {language === 'uz'
                ? "Sekin nafas, 5-4-3-2-1 zaminlash va kichik qadam rejalaridan foydalaning."
                : "Дыхательные практики, техника заземления 5-4-3-2-1 и микро-шаги на каждый день."}
            </p>
          </button>
        </div>

        {/* Platformadan foydalanish Section */}
        <div className="bg-slate-50/80 dark:bg-slate-800/70 rounded-xl p-5 border border-slate-200/80 dark:border-slate-700 mb-6">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#174668] dark:text-sky-400" />
            <span>
              {language === 'uz' ? "Platformadan foydalanish tartibi" : "Как пользоваться платформой"}
            </span>
          </h3>

          <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#174668] dark:text-sky-400">1.</span>
              <span>
                {language === 'uz'
                  ? "O'z holatingizni baholash bo'limidagi savollarga javob bering."
                  : "Ответьте на вопросы в разделе самооценки состояния."}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#174668] dark:text-sky-400">2.</span>
              <span>
                {language === 'uz'
                  ? "Natijani tashxis emas, o'z holatingiz haqida mulohaza sifatida qabul qiling."
                  : "Воспринимайте результат не как диагноз, а как ориентир для размышлений."}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#174668] dark:text-sky-400">3.</span>
              <span>
                {language === 'uz'
                  ? "Zarur bo'lsa, psixolog bilan bog'lanish uchun maxfiy murojaat shaklini to'ldiring."
                  : "При необходимости заполните форму для анонимной связи с психологом."}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-[#174668] dark:text-sky-400">4.</span>
              <span>
                {language === 'uz'
                  ? "O'z-o'ziga yordam bo'limidagi xavfsiz mashqlardan va ovozli fondan foydalaning."
                  : "Практикуйте безопасные упражнения и слушайте звуковые медитации."}
              </span>
            </li>
          </ol>
        </div>

        {/* Informational Disclaimer Banner */}
        <div className="bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 rounded-xl p-4 text-xs text-amber-900 dark:text-amber-200 mb-6">
          <p className="leading-relaxed">
            {language === 'uz'
              ? "Ushbu namoyish versiyasi haqiqiy psixologik xizmatga ulanmagan. Murojaat yuborish tugmasi demo rejimida ishlaydi va xabar hech qayerga jo'natilmaydi. Barcha amallar faqat brauzeringiz ichida xavfsiz saqlanadi."
              : "Данная демонстрационная версия не подключена к реальной клинике. Обращения обрабатываются в локальном демо-режиме, данные не передаются наружу и хранятся только в вашем браузере."}
          </p>
        </div>

        {/* Main CTA Buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('assessment')}
            className="px-5 py-2.5 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white font-medium text-sm transition-colors shadow-xs flex items-center gap-2"
          >
            <span>{language === 'uz' ? "Holatimni baholash" : "Оценить состояние"}</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('request')}
            className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-slate-400 bg-white dark:bg-slate-850 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium text-sm transition-colors"
          >
            <span>{language === 'uz' ? "Psixologga murojaat" : "Обратиться к психологу"}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('soundscapes')}
            className="px-4 py-2.5 rounded-lg border border-sky-200 dark:border-sky-800 hover:bg-sky-50/70 dark:hover:bg-sky-950/40 text-sky-800 dark:text-sky-300 font-medium text-sm transition-colors flex items-center gap-1.5"
          >
            <Headphones className="w-4 h-4 text-sky-600 dark:text-sky-400" />
            <span>{language === 'uz' ? "Ovozli muhit" : "Звуковые медитации"}</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigate('articles')}
            className="px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium text-sm transition-colors flex items-center gap-1.5"
          >
            <BookOpen className="w-4 h-4 text-slate-500" />
            <span>{language === 'uz' ? "Kutubxona" : "Статьи"}</span>
          </button>
        </div>
      </div>

      {/* Quick Mood Barometer Widget */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 p-5 shadow-xs transition-colors">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#174668] dark:text-sky-400" />
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {language === 'uz' ? "Hozir o'zingizni qanday his qilyapsiz?" : "Как вы себя чувствуете прямо сейчас?"}
            </h3>
          </div>
          <span className="text-xs text-slate-400">
            {language === 'uz' ? "Bir teginishda belgilang" : "В один клик"}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
          {quickMoods.map((m, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onQuickMoodCheck(m.nameUz)}
              className="flex flex-col items-center justify-center p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 hover:bg-sky-50 dark:hover:bg-slate-800 hover:border-sky-300 dark:hover:border-sky-500 transition-all text-center group cursor-pointer"
            >
              <span className="text-2xl mb-1 group-hover:scale-110 transition-transform">{m.emoji}</span>
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300 group-hover:text-[#174668] dark:group-hover:text-sky-300">
                {language === 'uz' ? m.nameUz : m.nameRu}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
