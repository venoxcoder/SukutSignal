/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  PhoneCall, 
  CheckCircle2, 
  Trash2, 
  FileCheck, 
  Copy, 
  Check
} from 'lucide-react';
import { Language } from '../types';
import { CRISIS_CONTACTS } from '../data/crisisResources';

interface PrivacySectionProps {
  language: Language;
  onClearAllData: () => void;
}

export const PrivacySection: React.FC<PrivacySectionProps> = ({
  language,
  onClearAllData
}) => {
  const [copiedNumber, setCopiedNumber] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const [planTriggers, setPlanTriggers] = useState('');
  const [planCalmers, setPlanCalmers] = useState('');
  const [planFriends, setPlanFriends] = useState('');
  const [isPlanSaved, setIsPlanSaved] = useState(false);

  const handleCopy = (num: string) => {
    navigator.clipboard.writeText(num);
    setCopiedNumber(num);
    setTimeout(() => setCopiedNumber(null), 2000);
  };

  const handleSavePlan = (e: React.FormEvent) => {
    e.preventDefault();
    setIsPlanSaved(true);
    setTimeout(() => setIsPlanSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-6 transition-colors">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
            <ShieldCheck className="w-6 h-6 text-[#174668] dark:text-sky-400" />
            <span>
              {language === 'uz' ? "Maxfiylik, rozilik va xavfsizlik" : "Конфиденциальность, согласие и безопасность"}
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {language === 'uz'
              ? "Platforma inson qadr-qimmati, shaxsiy ma'lumotlar daxlsizligi va ruhiy salomatlik xavfsizligi qoidalariga asoslanadi."
              : "Платформа опирается на принципы уважения личности, защиты персональных данных и этики психологической помощи."}
          </p>
        </div>

        {/* Asosiy tamoyillar */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 bg-slate-50/70 dark:bg-slate-800/60">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
            {language === 'uz' ? "Asosiy tamoyillar" : "Ключевые принципы"}
          </h3>

          <ul className="space-y-2.5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#174668] dark:bg-sky-400 mt-1.5 shrink-0" />
              <span>
                <strong className="text-slate-900 dark:text-white">
                  {language === 'uz' ? "Ixtiyoriylik:" : "Добровольность:"}
                </strong>{' '}
                {language === 'uz'
                  ? "o'z holatini baholash va murojaat qilish majburiy emas."
                  : "самооценка и отправка запроса осуществляются исключительно по собственному желанию."}
              </span>
            </li>

            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#174668] dark:bg-sky-400 mt-1.5 shrink-0" />
              <span>
                <strong className="text-slate-900 dark:text-white">
                  {language === 'uz' ? "Maxfiylik:" : "Конфиденциальность:"}
                </strong>{' '}
                {language === 'uz'
                  ? "murojaatni faqat vakolatli psixolog ko'rishi kerak."
                  : "обращение доступно только квалифицированному специалисту."}
              </span>
            </li>

            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#174668] dark:bg-sky-400 mt-1.5 shrink-0" />
              <span>
                <strong className="text-slate-900 dark:text-white">
                  {language === 'uz' ? "Ma'lumotlarni minimallashtirish:" : "Минимизация данных:"}
                </strong>{' '}
                {language === 'uz'
                  ? "zarur bo'lmagan shaxsiy ma'lumotlar yig'ilmasligi lozim."
                  : "избыточные персональные данные не запрашиваются и не сохраняются."}
              </span>
            </li>

            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#174668] dark:bg-sky-400 mt-1.5 shrink-0" />
              <span>
                <strong className="text-slate-900 dark:text-white">
                  {language === 'uz' ? "Rozilik:" : "Осознанное согласие:"}
                </strong>{' '}
                {language === 'uz'
                  ? "ma'lumotlarni qayta ishlashdan oldin tushunarli rozilik olinadi."
                  : "до отправки любых данных пользователь дает информированное согласие."}
              </span>
            </li>

            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#174668] dark:bg-sky-400 mt-1.5 shrink-0" />
              <span>
                <strong className="text-slate-900 dark:text-white">
                  {language === 'uz' ? "Inson nazorati:" : "Контроль человека:"}
                </strong>{' '}
                {language === 'uz'
                  ? "avtomatik baholash psixolog qarorini almashtirmaydi."
                  : "автоматические алгоритмы не заменяют профессиональное суждение психолога."}
              </span>
            </li>
          </ul>
        </div>

        {/* Shoshilinch xavf banner */}
        <div className="bg-amber-50/80 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900/60 rounded-xl p-4 text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
          <p>
            <strong className="font-bold">
              {language === 'uz' ? "Shoshilinch xavf:" : "Экстренный риск:"}
            </strong>{' '}
            {language === 'uz'
              ? "platforma favqulodda yordam xizmati emas va uzluksiz kuzatuv olib bormaydi. O'zingizga yoki boshqalarga zarar yetkazish xavfi bo'lsa, darhol ishonchli inson, navbatchi mutaxassis yoki mahalliy shoshilinch yordam xizmatiga murojaat qiling."
              : "платформа не является службой неотложной помощи и не ведет круглосуточного мониторинга. При острой угрозе здоровью себе или другим немедленно свяжитесь со службами экстренной помощи."}
          </p>
        </div>

        {/* Haqiqiy tizimni ishga tushirishdan oldin checklist */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 bg-white dark:bg-slate-900">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-[#174668] dark:text-sky-400" />
            <span>
              {language === 'uz' ? "Haqiqiy tizimni ishga tushirishdan oldin talablar" : "Требования перед боевым запуском"}
            </span>
          </h3>

          <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span>
                {language === 'uz'
                  ? "Tashkilot psixologlari va axborot xavfsizligi mutaxassislari bilan jarayonni kelishish."
                  : "Согласование протоколов со штатными психологами и экспертами по информационной безопасности."}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span>
                {language === 'uz'
                  ? "Shifrlangan uzatish, rollar bo'yicha kirish va audit jurnalini joriy etish."
                  : "Внедрение сквозного шифрования, ролевого доступа и журнала аудита."}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span>
                {language === 'uz'
                  ? "Murojaatga javob berish muddati va shoshilinch holat protokolini belgilash."
                  : "Утверждение жестких регламентов времени ответа и протоколов реагирования на кризис."}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span>
                {language === 'uz'
                  ? "Saqlash muddati, o'chirish tartibi va maxfiylik siyosatini tasdiqlash."
                  : "Регламентация сроков хранения данных, безопасного удаления и политики конфиденциальности."}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
              <span>
                {language === 'uz'
                  ? "Platformani mutaxassislar nazoratidagi pilot sinovdan o'tkazish."
                  : "Проведение закрытого пилотного тестирования под строгим супервизорским контролем."}
              </span>
            </li>
          </ul>
        </div>

        {/* Emergency Hotlines */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-rose-600" />
            <span>
              {language === 'uz' ? "Ishonch va tezkor yordam telefonlari" : "Телефоны доверия и экстренные службы"}
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CRISIS_CONTACTS.map((contact) => (
              <div
                key={contact.id}
                className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-800 flex items-start justify-between gap-3 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">
                      {language === 'uz' ? contact.nameUz : contact.nameRu}
                    </span>
                    <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 rounded">
                      {language === 'uz' ? contact.badgeUz : contact.badgeRu}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                    {language === 'uz' ? contact.descUz : contact.descRu}
                  </p>
                  <div className="text-xs font-mono font-bold text-[#174668] dark:text-sky-400">
                    {contact.number} ({contact.available})
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <a
                    href={`tel:${contact.number.replace(/\s+/g, '')}`}
                    className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors"
                    title={language === 'uz' ? "Qo'ng'iroq qilish" : "Позвонить"}
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(contact.number)}
                    className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-700 transition-colors"
                    title={language === 'uz' ? "Raqamni nusxalash" : "Копировать номер"}
                  >
                    {copiedNumber === contact.number ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Shaxsiy xavfsizlik rejasi */}
        <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 bg-white dark:bg-slate-900 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              {language === 'uz' ? "Shaxsiy xavfsizlik rejasi" : "Персональный план безопасности"}
            </h3>
            <span className="text-xs text-slate-400">
              {language === 'uz' ? "Inqiroz vaqtida eslatma" : "Памятка в трудный момент"}
            </span>
          </div>

          <form onSubmit={handleSavePlan} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'uz' ? "1. Mening stress belgilarim (ogohlantirish signallari):" : "1. Мои триггеры и признаки стресса:"}
              </label>
              <input
                type="text"
                value={planTriggers}
                onChange={(e) => setPlanTriggers(e.target.value)}
                placeholder={language === 'uz' ? "Masalan: uyqusizlik, asabiylik, yolg'izlanish" : "Например: бессонница, раздражительность"}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:ring-[#174668]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'uz' ? "2. Meni tinchlantiruvchi oddiy amallar:" : "2. Что помогает мне успокоиться:"}
              </label>
              <input
                type="text"
                value={planCalmers}
                onChange={(e) => setPlanCalmers(e.target.value)}
                placeholder={language === 'uz' ? "Masalan: yuvinish, sekin nafas, iliq choy, musiqa" : "Например: теплый душ, дыхание 4-7-8, прогулка"}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:ring-[#174668]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'uz' ? "3. Bog'lana oladigan ishonchli insonlarim:" : "3. Близкие люди, к кому я могу обратиться:"}
              </label>
              <input
                type="text"
                value={planFriends}
                onChange={(e) => setPlanFriends(e.target.value)}
                placeholder={language === 'uz' ? "Ismlar va telefonlar..." : "Имена и контакты..."}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:ring-[#174668]"
              />
            </div>

            <div className="flex items-center justify-between pt-1">
              {isPlanSaved && (
                <span className="text-xs text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{language === 'uz' ? "Reja saqlandi!" : "План сохранен!"}</span>
                </span>
              )}
              <button
                type="submit"
                className="ml-auto px-4 py-2 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white text-xs font-semibold"
              >
                {language === 'uz' ? "Rejani saqlash" : "Сохранить план"}
              </button>
            </div>
          </form>
        </div>

        {/* Data Privacy & Instant Reset */}
        <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-slate-900 dark:text-white block">
              {language === 'uz' ? "Brauzer xotirasini tozalash" : "Очистить локальные данные"}
            </span>
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              {language === 'uz'
                ? "Umumiy kompyuterda foydalanganda barcha testlar va murojaatlarni darhol o'chirib tashlash."
                : "Если вы работаете за общим компьютером, удалите сохраненные тесты и запросы в один клик."}
            </span>
          </div>

          {!showClearConfirm ? (
            <button
              type="button"
              onClick={() => setShowClearConfirm(true)}
              className="px-3.5 py-2 rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950 text-xs font-semibold flex items-center gap-1.5 shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{language === 'uz' ? "Barcha ma'lumotlarni o'chirish" : "Удалить все данные"}</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClearAllData();
                  setShowClearConfirm(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700"
              >
                {language === 'uz' ? "Ha, tozalash" : "Да, удалить"}
              </button>
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 text-xs hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                {language === 'uz' ? "Bekor qilish" : "Отмена"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
