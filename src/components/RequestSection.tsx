/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Send, 
  RotateCcw, 
  AlertTriangle, 
  CheckCircle2, 
  MessageSquare,
  FileText
} from 'lucide-react';
import { Language, PsychologistRequest, AssessmentResultRecord } from '../types';

interface RequestSectionProps {
  language: Language;
  pendingAttachedAssessment: AssessmentResultRecord | null;
  onClearAttachedAssessment: () => void;
  onSubmitRequest: (request: PsychologistRequest) => void;
  onGoToMyRequests: () => void;
}

export const RequestSection: React.FC<RequestSectionProps> = ({
  language,
  pendingAttachedAssessment,
  onClearAttachedAssessment,
  onSubmitRequest,
  onGoToMyRequests
}) => {
  const [requestType, setRequestType] = useState('Individual suhbat so\'rash');
  const [contactMethod, setContactMethod] = useState('Platforma ichidagi xavfsiz xabar');
  const [contactDetail, setContactDetail] = useState('');
  const [message, setMessage] = useState('');
  const [urgency, setUrgency] = useState<'low' | 'medium' | 'high'>('medium');
  const [preferredTime, setPreferredTime] = useState('Kunduzi (12:00 - 18:00)');
  const [consentChecked, setConsentChecked] = useState(false);
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  useEffect(() => {
    if (pendingAttachedAssessment) {
      setMessage((prev) => {
        const text = language === 'uz'
          ? `[O'z holatini baholash natijasi: ${pendingAttachedAssessment.testTitleUz} — ${pendingAttachedAssessment.levelUz} (${pendingAttachedAssessment.score}/${pendingAttachedAssessment.maxScore})]\n\n`
          : `[Результат самодиагностики: ${pendingAttachedAssessment.testTitleRu} — ${pendingAttachedAssessment.levelRu} (${pendingAttachedAssessment.score}/${pendingAttachedAssessment.maxScore})]\n\n`;
        return prev.includes('[O\'z holatini') || prev.includes('[Результат') ? prev : text + prev;
      });
    }
  }, [pendingAttachedAssessment, language]);

  const requestTypeOptions = [
    { uz: "Individual suhbat so'rash", ru: "Индивидуальная консультация" },
    { uz: "Anonim yozishmali maslahat", ru: "Анонимная переписка со специалистом" },
    { uz: "O'qish yoki ishdagi zo'riqish bo'yicha ko'mak", ru: "Стресс в учебе или на работе" },
    { uz: "Yaqinlar bilan munosabatlardagi qiyinchilik", ru: "Трудности в отношениях с близкими" },
    { uz: "Ichki tushkunlik va yo'nalish yo'qotish", ru: "Апатия, потеря ориентиров" },
    { uz: "Resurslar va mashqlar bo'yicha tavsiyalar", ru: "Подбор практик и литературы" }
  ];

  const contactMethodOptions = [
    { uz: "Platforma ichidagi xavfsiz xabar (kod orqali)", ru: "Внутри платформы по коду (анонимно)" },
    { uz: "Telegram orqali (bot/anonim aloqa)", ru: "Через Telegram (анонимный бот)" },
    { uz: "Xavfsiz elektron pochta orqali", ru: "По электронной почте" },
    { uz: "Hech qanday aloqasiz (faqat bir martalik javob)", ru: "Без обратной связи (однократный ответ)" }
  ];

  const quickPrompts = [
    { uz: "Oxirgi paytlarda uyqum buzilgan va bezovtalik kuchaygan.", ru: "В последнее время нарушился сон и нарастает тревога." },
    { uz: "O'qishdagi yuklamani ko'tarish og'irlashmoqda.", ru: "Тяжело справляться с учебной и рабочей нагрузкой." },
    { uz: "Hech kim bilan gaplashishni xohlamayapman, ammo yolg'izlik ham qiynamoqda.", ru: "Трудно общаться с людьми, но одиночество давит." }
  ];

  const handleClear = () => {
    setMessage('');
    setContactDetail('');
    setConsentChecked(false);
    onClearAttachedAssessment();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!consentChecked) return;

    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const code = `SS-${new Date().getFullYear()}-${randomNum}`;

    const newRequest: PsychologistRequest = {
      id: code,
      typeUz: requestType,
      typeRu: requestTypeOptions.find((o) => o.uz === requestType)?.ru || requestType,
      contactMethodUz: contactMethod,
      contactMethodRu: contactMethodOptions.find((o) => o.uz === contactMethod)?.ru || contactMethod,
      contactDetail: contactDetail.trim() || undefined,
      message: message.trim() || (language === 'uz' ? "Umumiy ko'mak so'rovi" : "Общий запрос на консультацию"),
      preferredTime,
      urgency,
      createdAt: new Date().toLocaleDateString(language === 'uz' ? 'uz-UZ' : 'ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      }),
      status: 'in_review',
      attachedAssessment: pendingAttachedAssessment
        ? {
            testName: pendingAttachedAssessment.testTitleUz,
            scoreLevel: pendingAttachedAssessment.levelUz
          }
        : undefined,
      replies: [
        {
          id: 'REP-1',
          sender: 'psychologist',
          senderNameUz: 'Navbatchi psixolog (Xadicha R.)',
          senderNameRu: 'Дежурный психолог (Хадича Р.)',
          textUz: `Salom. Murojaatingizni diqqat bilan o'rganib chiqdim. Ichki holatingiz haqida yozish va yordam so'rash — bu katta va qat'iy qadam. Hozirgi paytda o'zingizga haddan ortiq talablar qo'ymaslikni, bugun dam olishingiz uchun imkon yaratishingizni tavsiya qilaman. O'z-o'ziga yordam bo'limidagi sekin nafas mashqi sizga ichki sokinlikni qaytarishga yordam beradi. Biz siz bilan birgamiz.`,
          textRu: `Здравствуйте. Я внимательно изучила ваше обращение. Сделать шаг и рассказать о своем состоянии — важное и смелое решение. Сейчас главное — не требовать от себя слишком многого и дать телу восстановиться. Рекомендуем начать с медленного дыхания в разделе самопомощи. Вы не одни, мы на связи.`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]
    };

    onSubmitRequest(newRequest);
    setSubmittedCode(code);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 p-6 sm:p-8 shadow-xs transition-colors">
        {/* Title */}
        <div className="mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-2">
            <Mail className="w-5 h-5 text-[#174668] dark:text-sky-400" />
            <span>
              {language === 'uz' ? "Psixologga maxfiy murojaat" : "Конфиденциальное обращение к психологу"}
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {language === 'uz'
              ? "Quyidagi shakl murojaatni tayyorlash uchun. Haqiqiy platformada u faqat vakolatli psixologga, himoyalangan kanal orqali uzatilishi kerak."
              : "Данная форма служит для составления запроса. В боевой платформе она передается только дипломированному специалисту по защищенному шифрованному каналу."}
          </p>
        </div>

        {/* Demo Disclaimer notice */}
        <div className="p-4 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-900/60 text-xs text-amber-900 dark:text-amber-200 mb-6 flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            {language === 'uz'
              ? "Demo versiyada shaxsiy ma'lumot, telefon raqami yoki maxfiy tafsilotlarni kiritmang. Ma'lumotlar serverga yuborilmaydi."
              : "В демо-версии не вводите паспортные данные или конфиденциальные номера. Все данные остаются строго внутри вашего браузера."}
          </p>
        </div>

        {/* Success Modal */}
        {submittedCode && (
          <div className="p-5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200 mb-6 space-y-3">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <h3 className="font-bold text-sm">
                {language === 'uz' ? "Murojaat muvaffaqiyatli tayyorlandi!" : "Обращение успешно зарегистрировано!"}
              </h3>
            </div>

            <p className="text-xs leading-relaxed">
              {language === 'uz'
                ? "Sizga xavfsiz anonim identifikator berildi. Ushbu kod orqali istalgan vaqtda javobni tekshirishingiz mumkin:"
                : "Вам присвоен уникальный анонимный код. По нему вы можете проверить статус и ответ специалиста:"}
            </p>

            <div className="flex items-center gap-3 bg-white dark:bg-slate-800 p-3 rounded-lg border border-emerald-200 dark:border-emerald-700 font-mono text-sm font-bold text-slate-900 dark:text-white max-w-xs">
              <span>{submittedCode}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={onGoToMyRequests}
                className="px-3.5 py-2 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>
                  {language === 'uz' ? "Murojaat javobini ko'rish" : "Посмотреть ответ психолога"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setSubmittedCode(null)}
                className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold"
              >
                {language === 'uz' ? "Yangi murojaat tuzish" : "Новое обращение"}
              </button>
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {pendingAttachedAssessment && (
            <div className="p-3.5 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-xs flex items-center justify-between text-sky-900 dark:text-sky-300">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-[#174668] dark:text-sky-400" />
                <span>
                  {language === 'uz' ? "Biriktirilgan test:" : "Прикрепленный тест:"}{' '}
                  <strong>
                    {language === 'uz'
                      ? pendingAttachedAssessment.testTitleUz
                      : pendingAttachedAssessment.testTitleRu}
                  </strong>{' '}
                  ({pendingAttachedAssessment.levelUz})
                </span>
              </div>
              <button
                type="button"
                onClick={onClearAttachedAssessment}
                className="text-xs text-rose-600 hover:underline font-semibold"
              >
                {language === 'uz' ? "O'chirish" : "Удалить"}
              </button>
            </div>
          )}

          {/* 1. Murojaat turi */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {language === 'uz' ? "Murojaat turi" : "Тип обращения"}
            </label>
            <select
              value={requestType}
              onChange={(e) => setRequestType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
            >
              {requestTypeOptions.map((opt, i) => (
                <option key={i} value={opt.uz}>
                  {language === 'uz' ? opt.uz : opt.ru}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Qayta aloqa usuli */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {language === 'uz' ? "Qayta aloqa usuli (demo)" : "Способ обратной связи (демо)"}
            </label>
            <select
              value={contactMethod}
              onChange={(e) => setContactMethod(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-800 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
            >
              {contactMethodOptions.map((opt, i) => (
                <option key={i} value={opt.uz}>
                  {language === 'uz' ? opt.uz : opt.ru}
                </option>
              ))}
            </select>
          </div>

          {contactMethod.includes('Telegram') || contactMethod.includes('pochta') ? (
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                {language === 'uz' ? "Aloqa identifikatori (masalan: @username yoki email)" : "Идентификатор для связи (никнейм или email)"}
              </label>
              <input
                type="text"
                value={contactDetail}
                onChange={(e) => setContactDetail(e.target.value)}
                placeholder="@username yoki email..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
              />
            </div>
          ) : null}

          {/* 3. Murojaat mazmuni */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
                {language === 'uz' ? "Murojaat mazmuni (ixtiyoriy)" : "Содержание обращения (по желанию)"}
              </label>
              <span className="text-[11px] text-slate-400">
                {language === 'uz' ? "Anonim va xavfsiz" : "Анонимно"}
              </span>
            </div>

            <textarea
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={
                language === 'uz'
                  ? "Qanday yordam kerakligini umumiy tarzda yozishingiz mumkin..."
                  : "Опишите своими словами, какая помощь вам сейчас требуется..."
              }
              className="w-full p-3.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668] leading-relaxed"
            />

            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              <span className="text-[11px] font-semibold text-slate-400">
                {language === 'uz' ? "Fikrlar shabloni:" : "Шаблоны фраз:"}
              </span>
              {quickPrompts.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setMessage((prev) => (prev ? prev + ' ' : '') + (language === 'uz' ? p.uz : p.ru))}
                  className="px-2 py-0.5 text-[11px] bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 rounded transition-colors text-left"
                >
                  + {language === 'uz' ? p.uz.slice(0, 30) + '...' : p.ru.slice(0, 30) + '...'}
                </button>
              ))}
            </div>
          </div>

          {/* 4. Priority / Urgency selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {language === 'uz' ? "Shoshilinchlik darajasi:" : "Срочность запроса:"}
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'low', labelUz: "Oddiy", labelRu: "Обычная" },
                  { id: 'medium', labelUz: "O'rtacha", labelRu: "Умеренная" },
                  { id: 'high', labelUz: "Tezkor", labelRu: "Срочно" }
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setUrgency(item.id as 'low' | 'medium' | 'high')}
                    className={`py-2 px-2 text-center text-xs font-semibold rounded-lg border transition-all ${
                      urgency === item.id
                        ? 'bg-[#174668] text-white border-[#174668]'
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-750'
                    }`}
                  >
                    {language === 'uz' ? item.labelUz : item.labelRu}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {language === 'uz' ? "Qulay muloqot vaqti:" : "Удобное время связи:"}
              </label>
              <input
                type="text"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full px-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
              />
            </div>
          </div>

          {/* 5. Consent Checkbox */}
          <div className="pt-2">
            <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700 dark:text-slate-300 select-none">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-0.5 rounded border-slate-300 text-[#174668] focus:ring-[#174668] w-4 h-4"
              />
              <span className="leading-relaxed">
                {language === 'uz'
                  ? "Murojaatimni ko'rib chiqish tartibi va maxfiylik cheklovlari haqida ma'lumot olishim kerakligini tushunaman."
                  : "Я понимаю порядок рассмотрения обращений, условия конфиденциальности и ограничения платформы."}
              </span>
            </label>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3 pt-3">
            <button
              type="submit"
              disabled={!consentChecked}
              className="px-5 py-2.5 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white font-semibold text-xs sm:text-sm disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-xs flex items-center gap-2"
            >
              <Send className="w-3.5 h-3.5" />
              <span>
                {language === 'uz' ? "Demo murojaatni tayyorlash" : "Сформировать обращение"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-xs sm:text-sm transition-colors flex items-center gap-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'uz' ? "Tozalash" : "Очистить"}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
