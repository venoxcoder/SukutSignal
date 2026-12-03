/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { CloudSun, Search, ArrowLeft } from 'lucide-react';
import { Language } from '../types';

interface QuickExitOverlayProps {
  isOpen: boolean;
  onReturn: () => void;
  language: Language;
}

export const QuickExitOverlay: React.FC<QuickExitOverlayProps> = ({
  isOpen,
  onReturn,
  language
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#f8fafc] text-slate-800 flex flex-col">
      {/* Neutral top bar */}
      <div className="border-b border-slate-200 bg-white px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <CloudSun className="w-5 h-5 text-amber-500" />
          <span className="font-semibold text-sm text-slate-900">
            {language === 'uz' ? "Ob-havo va yangiliklar portali" : "Погода и новости дня"}
          </span>
        </div>
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-2.5" />
          <input
            type="text"
            readOnly
            value={language === 'uz' ? "Toshkent ob-havo ma'lumoti" : "Прогноз погоды в Ташкенте"}
            className="pl-8 pr-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-600"
          />
        </div>
      </div>

      {/* Camouflage content */}
      <div className="flex-1 max-w-4xl mx-auto p-6 sm:p-10 space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Toshkent, O'zbekiston</h2>
              <span className="text-xs text-slate-500">Bugungi ob-havo ma'lumoti</span>
            </div>
            <div className="text-right">
              <span className="text-3xl font-extrabold text-slate-900">+21°C</span>
              <span className="block text-xs text-slate-500">Ochiq havo, iliq</span>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-3 text-center text-xs">
            <div className="p-2.5 bg-slate-50 rounded-lg">
              <span className="text-slate-400 block mb-1">Namlik</span>
              <span className="font-bold text-slate-800">42%</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg">
              <span className="text-slate-400 block mb-1">Shamol</span>
              <span className="font-bold text-slate-800">4 m/s</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg">
              <span className="text-slate-400 block mb-1">Bosim</span>
              <span className="font-bold text-slate-800">760 mm</span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-lg">
              <span className="text-slate-400 block mb-1">Ultrabinafsha</span>
              <span className="font-bold text-slate-800">3 (Past)</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs">
          <h3 className="font-bold text-sm text-slate-900 mb-3">Haftalik ko'rsatkichlar</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Hafta davomida ob-havo barqaror iliq bo'lishi kutilmoqda. Yog'ingarchilik ehtimoli past. Kunduzi harorat +19°C dan +24°C gacha ko'tarilishi taxmin qilinadi.
          </p>
        </div>

        {/* Discreet Return Button */}
        <div className="pt-8 text-center">
          <button
            type="button"
            onClick={onReturn}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-[11px] text-slate-400 hover:text-slate-700 transition-colors"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>{language === 'uz' ? "Oldingi sahifaga qaytish" : "Вернуться назад"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
