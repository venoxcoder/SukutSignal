/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { X, PhoneCall, AlertTriangle, Shield, Heart } from 'lucide-react';
import { Language } from '../types';
import { CRISIS_CONTACTS } from '../data/crisisResources';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onGoToBreathing: () => void;
}

export const EmergencyModal: React.FC<EmergencyModalProps> = ({
  isOpen,
  onClose,
  language,
  onGoToBreathing
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-5 animate-in fade-in duration-200">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2 text-rose-600 font-bold text-base">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>
              {language === 'uz' ? "Shoshilinch yordam kerakmi?" : "Нужна срочная помощь?"}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          {language === 'uz'
            ? "Agar hozir o'zingizga yoki yaqiningizga xavf tug'ilayotgan bo'lsa, yolg'iz qolmang. Quyidagi xizmatlar 24/7 rejimida bepul va maxfiy yordam ko'rsatadi:"
            : "Если вы или кто-то рядом находится в опасности, не оставайтесь одни. Следующие службы работают круглосуточно, бесплатно и конфиденциально:"}
        </p>

        <div className="space-y-2.5">
          {CRISIS_CONTACTS.slice(0, 3).map((item) => (
            <div
              key={item.id}
              className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3"
            >
              <div>
                <span className="font-bold text-xs text-slate-900 block">
                  {language === 'uz' ? item.nameUz : item.nameRu}
                </span>
                <span className="font-mono text-sm font-bold text-rose-600">
                  {item.number}
                </span>
                <span className="text-[11px] text-slate-400 ml-2">({item.available})</span>
              </div>

              <a
                href={`tel:${item.number.replace(/\s+/g, '')}`}
                className="px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>{language === 'uz' ? "Qo'ng'iroq" : "Звонок"}</span>
              </a>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToBreathing();
            }}
            className="w-full sm:w-auto flex-1 px-4 py-2.5 rounded-lg bg-[#174668] hover:bg-[#123650] text-white text-xs font-semibold flex items-center justify-center gap-1.5"
          >
            <Heart className="w-3.5 h-3.5 text-rose-300" />
            <span>
              {language === 'uz' ? "Sokin nafas mashqini ochish" : "Открыть дыхательную практику"}
            </span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-lg border border-slate-300 text-slate-700 text-xs font-semibold hover:bg-slate-50"
          >
            {language === 'uz' ? "Yopish" : "Закрыть"}
          </button>
        </div>
      </div>
    </div>
  );
};
