/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Stethoscope, 
  Send, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  User, 
  Filter, 
  Sparkles,
  Inbox
} from 'lucide-react';
import { Language, PsychologistRequest, UserProfile } from '../types';

interface SpecialistPortalProps {
  language: Language;
  requests: PsychologistRequest[];
  currentUser: UserProfile;
  onSendSpecialistReply: (requestId: string, replyText: string) => void;
  onUpdateStatus: (requestId: string, status: 'pending' | 'in_review' | 'replied') => void;
}

export const SpecialistPortal: React.FC<SpecialistPortalProps> = ({
  language,
  requests,
  currentUser,
  onSendSpecialistReply,
  onUpdateStatus
}) => {
  const [selectedRequestId, setSelectedRequestId] = useState<string>(requests[0]?.id || '');
  const [replyText, setReplyText] = useState('');
  const [filterUrgency, setFilterUrgency] = useState<'all' | 'high' | 'medium' | 'low'>('all');

  const filteredRequests = requests.filter((r) => {
    if (filterUrgency === 'all') return true;
    return r.urgency === filterUrgency;
  });

  const selectedRequest = requests.find((r) => r.id === selectedRequestId) || filteredRequests[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedRequest) return;

    onSendSpecialistReply(selectedRequest.id, replyText.trim());
    onUpdateStatus(selectedRequest.id, 'replied');
    setReplyText('');
  };

  const insertRecommendation = (text: string) => {
    setReplyText((prev) => (prev ? prev + '\n\n' : '') + text);
  };

  return (
    <div className="space-y-6">
      {/* Specialist Header Card */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs">
              <Stethoscope className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                  {language === 'uz' ? "Psixolog mutaxassis ish stoli" : "Рабочее место дежурного психолога"}
                </h2>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-100 dark:bg-teal-950 text-teal-800 dark:text-teal-300 border border-teal-300">
                  {currentUser.name}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {language === 'uz'
                  ? "Anonim murojaatlarni tahlil qilish, darajalash va malakali javob berish paneli."
                  : "Панель сортировки анонимных обращений, оценки рисков и предоставления рекомендаций."}
              </p>
            </div>
          </div>

          {/* Quick stats badge */}
          <div className="flex items-center gap-2">
            <div className="px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
              {language === 'uz' ? "Jami murojaatlar:" : "Всего заявок:"}{' '}
              <span className="text-teal-600 font-bold">{requests.length}</span>
            </div>
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-semibold text-slate-500">
            {language === 'uz' ? "Saralash:" : "Срочность:"}
          </span>
          {(['all', 'high', 'medium', 'low'] as const).map((urg) => (
            <button
              key={urg}
              type="button"
              onClick={() => setFilterUrgency(urg)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                filterUrgency === urg
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {urg === 'all'
                ? language === 'uz' ? "Barchasi" : "Все"
                : urg === 'high'
                ? language === 'uz' ? "Tezkor" : "Срочные"
                : urg === 'medium'
                ? language === 'uz' ? "O'rtacha" : "Средние"
                : language === 'uz' ? "Oddiy" : "Низкие"}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-column ticket workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Tickets Queue */}
        <div className="lg:col-span-4 space-y-2.5">
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
            {language === 'uz' ? "Navbatdagi murojaatlar:" : "Очередь обращений:"}
          </span>

          {filteredRequests.length === 0 ? (
            <div className="p-8 text-center bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 text-xs text-slate-400">
              <Inbox className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <span>{language === 'uz' ? "Murojaatlar topilmadi" : "Нет обращений в этой категории"}</span>
            </div>
          ) : (
            filteredRequests.map((req) => {
              const isSelected = selectedRequest?.id === req.id;
              return (
                <button
                  key={req.id}
                  type="button"
                  onClick={() => setSelectedRequestId(req.id)}
                  className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'border-teal-600 bg-teal-50/60 dark:bg-teal-950/40 text-teal-950 dark:text-teal-200 ring-1 ring-teal-600'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-xs font-bold">{req.id}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        req.urgency === 'high'
                          ? 'bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300'
                          : req.urgency === 'medium'
                          ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                          : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                      }`}
                    >
                      {req.urgency === 'high'
                        ? language === 'uz' ? "Tezkor" : "Срочно"
                        : req.urgency === 'medium'
                        ? language === 'uz' ? "O'rtacha" : "Средняя"
                        : language === 'uz' ? "Oddiy" : "Обычная"}
                    </span>
                  </div>

                  <h4 className="text-xs font-semibold text-slate-900 dark:text-white truncate mb-1">
                    {language === 'uz' ? req.typeUz : req.typeRu}
                  </h4>

                  <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-1 mb-2">
                    {req.message}
                  </p>

                  <div className="flex items-center justify-between text-[10px] text-slate-400">
                    <span>{req.createdAt}</span>
                    <span className="font-semibold text-teal-600">
                      {req.replies.length} {language === 'uz' ? "javob" : "ответов"}
                    </span>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Column: Case Management & Response Editor */}
        {selectedRequest ? (
          <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-sm text-teal-700 dark:text-teal-400">
                    {selectedRequest.id}
                  </span>
                  <span className="text-xs text-slate-500">· {selectedRequest.createdAt}</span>
                </div>
                <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                  {language === 'uz' ? selectedRequest.typeUz : selectedRequest.typeRu}
                </h3>
              </div>

              {/* Status updater */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">
                  {language === 'uz' ? "Holat:" : "Статус:"}
                </span>
                <select
                  value={selectedRequest.status}
                  onChange={(e) => onUpdateStatus(selectedRequest.id, e.target.value as 'pending' | 'in_review' | 'replied')}
                  className="px-2.5 py-1 rounded-md text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-white"
                >
                  <option value="pending">{language === 'uz' ? "Kutilmoqda" : "Ожидает"}</option>
                  <option value="in_review">{language === 'uz' ? "Ko'rib chiqilmoqda" : "В работе"}</option>
                  <option value="replied">{language === 'uz' ? "Javob berildi" : "Отвечено"}</option>
                </select>
              </div>
            </div>

            {/* Attached Test results if present */}
            {selectedRequest.attachedAssessment && (
              <div className="p-3 rounded-lg bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-xs text-sky-900 dark:text-sky-300 flex items-center gap-2">
                <FileText className="w-4 h-4 text-sky-600 shrink-0" />
                <span>
                  {language === 'uz' ? "Mijozning test natijasi:" : "Результат скрининга:"}{' '}
                  <strong>{selectedRequest.attachedAssessment.testName}</strong> — {selectedRequest.attachedAssessment.scoreLevel}
                </span>
              </div>
            )}

            {/* Client Note */}
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 text-xs">
              <span className="font-bold text-slate-700 dark:text-slate-300 block mb-1">
                {language === 'uz' ? "Mijoz bayoni:" : "Сообщение клиента:"}
              </span>
              <p className="text-slate-800 dark:text-slate-200 whitespace-pre-wrap leading-relaxed">
                {selectedRequest.message}
              </p>
              <div className="mt-2 pt-2 border-t border-slate-200 dark:border-slate-700 text-[11px] text-slate-500">
                {language === 'uz' ? "Aloqa usuli: " : "Канал связи: "}
                {selectedRequest.contactMethodUz} {selectedRequest.contactDetail ? `(${selectedRequest.contactDetail})` : ''} · {selectedRequest.preferredTime}
              </div>
            </div>

            {/* Dialogue thread */}
            <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
              {selectedRequest.replies.map((reply) => (
                <div
                  key={reply.id}
                  className={`p-3 rounded-lg text-xs ${
                    reply.sender === 'psychologist'
                      ? 'bg-teal-50 dark:bg-teal-950/40 border border-teal-200 dark:border-teal-800'
                      : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between font-bold mb-1">
                    <span className={reply.sender === 'psychologist' ? 'text-teal-700 dark:text-teal-300' : 'text-slate-800 dark:text-white'}>
                      {language === 'uz' ? reply.senderNameUz : reply.senderNameRu}
                    </span>
                    <span className="text-[10px] text-slate-400 font-normal">{reply.timestamp}</span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {language === 'uz' ? reply.textUz : reply.textRu}
                  </p>
                </div>
              ))}
            </div>

            {/* Professional Quick Recommendation Templates */}
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                {language === 'uz' ? "Tezkor professional tavsiya qo'shish:" : "Быстрые блоки рекомендаций:"}
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => insertRecommendation(
                    language === 'uz'
                      ? "Tavsiya: Platformaning «O'z-o'ziga yordam» bo'limidagi 4-7-8 sekin nafas mashqini har kuni kechqurun 3 daqiqa davomida bajarish asab tizimini tinchlantirishga yordam beradi."
                      : "Рекомендация: Практика дыхания 4-7-8 из раздела самопомощи по 3 минуты каждый вечер поможет нормализовать работу вегетативной нервной системы."
                  )}
                  className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 text-[11px] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  + {language === 'uz' ? "Nafas mashqi tavsiyasi" : "Дыхательная практика"}
                </button>
                <button
                  type="button"
                  onClick={() => insertRecommendation(
                    language === 'uz'
                      ? "Tavsiya: Kuchli xavotir his qilganingizda 5-4-3-2-1 hozirgi lahzaga qaytish texnikasidan foydalaning va qo'llaringizni salqin suv bilan yuving."
                      : "Рекомендация: При нарастании тревоги используйте заземление 5-4-3-2-1 и умойте лицо прохладной водой."
                  )}
                  className="px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 text-[11px] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  + {language === 'uz' ? "Zaminlash (5-4-3-2-1)" : "Заземление 5-4-3-2-1"}
                </button>
              </div>
            </div>

            {/* Specialist Reply Box */}
            <form onSubmit={handleSend} className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <textarea
                rows={3}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={
                  language === 'uz'
                    ? "Mijozga professional javob va qo'llab-quvvatlash so'zlarini yozing..."
                    : "Напишите ответ клиенту с профессиональными рекомендациями..."
                }
                className="w-full p-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-teal-600"
              />

              <div className="flex items-center justify-between">
                <span className="text-[11px] text-slate-400">
                  {language === 'uz' ? "Javob mijozning xavfsiz kabinetiga yuboriladi" : "Ответ сразу появится в кабинете клиента"}
                </span>

                <button
                  type="submit"
                  disabled={!replyText.trim()}
                  className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs disabled:opacity-40 transition-colors shadow-xs flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{language === 'uz' ? "Javobni yuborish" : "Отправить ответ"}</span>
                </button>
              </div>
            </form>
          </div>
        ) : null}
      </div>
    </div>
  );
};
