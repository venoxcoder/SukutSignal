/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  MessageSquare, 
  Send, 
  Copy, 
  Check, 
  User 
} from 'lucide-react';
import { Language, PsychologistRequest } from '../types';

interface MyRequestsSectionProps {
  language: Language;
  requests: PsychologistRequest[];
  onAddReply: (requestId: string, replyText: string) => void;
  onGoToNewRequest: () => void;
}

export const MyRequestsSection: React.FC<MyRequestsSectionProps> = ({
  language,
  requests,
  onAddReply,
  onGoToNewRequest
}) => {
  const [selectedRequestId, setSelectedRequestId] = useState<string>(
    requests[0]?.id || ''
  );
  const [replyInput, setReplyInput] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedRequest = requests.find((r) => r.id === selectedRequestId) || requests[0];

  const handleCopyCode = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (replyInput.trim() && selectedRequest) {
      onAddReply(selectedRequest.id, replyInput.trim());
      setReplyInput('');
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-[#174668] dark:text-sky-400" />
              <span>
                {language === 'uz' ? "Mening murojaatlarim" : "Мои обращения"}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              {language === 'uz'
                ? "Yuborilgan murojaatlar holati va mutaxassisning shaxsiy javoblarini bu yerda kuzatishingiz mumkin."
                : "Отслеживание статуса и ответов специалиста по вашим анонимным обращениям."}
            </p>
          </div>

          <button
            type="button"
            onClick={onGoToNewRequest}
            className="px-4 py-2 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white text-xs font-semibold self-start sm:self-auto transition-colors shadow-xs"
          >
            + {language === 'uz' ? "Yangi murojaat" : "Новое обращение"}
          </button>
        </div>

        {requests.length === 0 ? (
          <div className="text-center py-12 bg-slate-50 dark:bg-slate-800 rounded-xl border border-dashed border-slate-200 dark:border-slate-700">
            <MessageSquare className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-1">
              {language === 'uz' ? "Murojaatlar mavjud emas" : "Пока нет обращений"}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto mb-4">
              {language === 'uz'
                ? "Psixologdan yordam yoki maslahat olish uchun maxfiy murojaat formasini to'ldiring."
                : "Заполните форму конфиденциального обращения, чтобы получить консультацию."}
            </p>
            <button
              type="button"
              onClick={onGoToNewRequest}
              className="px-4 py-2 rounded-lg bg-[#174668] text-white text-xs font-semibold"
            >
              {language === 'uz' ? "Murojaat yuborish" : "Создать обращение"}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Tickets List */}
            <div className="lg:col-span-4 space-y-2.5">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                {language === 'uz' ? "Murojaatlar ro'yxati:" : "Список запросов:"}
              </span>

              {requests.map((req) => {
                const isSelected = selectedRequest?.id === req.id;
                return (
                  <button
                    key={req.id}
                    type="button"
                    onClick={() => setSelectedRequestId(req.id)}
                    className={`w-full p-3.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'border-[#174668] dark:border-sky-500 bg-[#f0f6fa] dark:bg-sky-950/40 text-[#174668] dark:text-sky-300 ring-1 ring-[#174668] dark:ring-sky-500'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-xs font-bold">{req.id}</span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300">
                        {language === 'uz' ? "Javob berildi" : "Есть ответ"}
                      </span>
                    </div>

                    <h4 className="text-xs font-semibold text-slate-900 dark:text-white truncate mb-1">
                      {language === 'uz' ? req.typeUz : req.typeRu}
                    </h4>

                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>{req.createdAt}</span>
                      <span>{req.replies.length} {language === 'uz' ? "xabar" : "сообщ."}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Conversation */}
            {selectedRequest && (
              <div className="lg:col-span-8 border border-slate-200 dark:border-slate-800 rounded-xl p-5 bg-white dark:bg-slate-900 space-y-4">
                {/* Header details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-sm text-[#174668] dark:text-sky-400">
                        {selectedRequest.id}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyCode(selectedRequest.id)}
                        className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-0.5"
                        title={language === 'uz' ? "Kodni nusxalash" : "Копировать код"}
                      >
                        {copiedId === selectedRequest.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      {language === 'uz' ? selectedRequest.typeUz : selectedRequest.typeRu}
                    </span>
                  </div>

                  <div className="text-right text-xs text-slate-400">
                    <div>{selectedRequest.createdAt}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      {language === 'uz' ? "Aloqa: " : "Канал: "}
                      {language === 'uz' ? selectedRequest.contactMethodUz : selectedRequest.contactMethodRu}
                    </div>
                  </div>
                </div>

                {/* Initial User Inquiry */}
                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-300 mb-1">
                    <User className="w-3.5 h-3.5 text-slate-500" />
                    <span>{language === 'uz' ? "Sizning murojaatingiz:" : "Ваше обращение:"}</span>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                    {selectedRequest.message}
                  </p>
                </div>

                {/* Conversation thread */}
                <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
                  {selectedRequest.replies.map((reply) => {
                    const isPsychologist = reply.sender === 'psychologist';
                    return (
                      <div
                        key={reply.id}
                        className={`p-3.5 rounded-xl text-xs ${
                          isPsychologist
                            ? 'bg-[#f0f6fa] dark:bg-sky-950/40 border border-[#d0e3f0] dark:border-sky-800 ml-0 mr-4'
                            : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 ml-4 mr-0'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className={`font-bold ${isPsychologist ? 'text-[#174668] dark:text-sky-300' : 'text-slate-800 dark:text-white'}`}>
                            {isPsychologist
                              ? language === 'uz' ? reply.senderNameUz : reply.senderNameRu
                              : language === 'uz' ? "Siz" : "Вы"}
                          </span>
                          <span className="text-[11px] text-slate-400">{reply.timestamp}</span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                          {language === 'uz' ? reply.textUz : reply.textRu}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Reply Form */}
                <form onSubmit={handleSendReply} className="pt-2 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                  <input
                    type="text"
                    value={replyInput}
                    onChange={(e) => setReplyInput(e.target.value)}
                    placeholder={
                      language === 'uz'
                        ? "Javob yoki qo'shimcha savol yozing..."
                        : "Напишите ответ или уточняющий вопрос..."
                    }
                    className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
                  />
                  <button
                    type="submit"
                    disabled={!replyInput.trim()}
                    className="px-4 py-2.5 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white text-xs font-semibold disabled:opacity-40 transition-colors shrink-0 flex items-center gap-1.5 shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{language === 'uz' ? "Yuborish" : "Ответить"}</span>
                  </button>
                </form>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
