/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Language, SectionType } from '../types';

interface FooterProps {
  language: Language;
  onNavigate: (section: SectionType) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onNavigate }) => {
  return (
    <footer className="mt-12 py-8 border-t border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 text-xs transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left space-y-1">
          <p className="font-semibold text-slate-700 dark:text-slate-300">
            SUKUT SIGNALI
          </p>
          <p className="text-[11px] text-slate-400 dark:text-slate-500">
            {language === 'uz'
              ? "Interaktiv prototip. Tashxis qo'ymaydi, xavfni avtomatik aniqlamaydi va real psixologik xizmatga xabar yubormaydi."
              : "Интерактивный прототип. Не ставит клинических диагнозов и не передает данные во внешние службы."}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-600 dark:text-slate-400">
          <button
            type="button"
            onClick={() => onNavigate('privacy')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {language === 'uz' ? "Maxfiylik va qoidalar" : "Приватность и правила"}
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => onNavigate('self_help')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {language === 'uz' ? "O'z-o'ziga yordam" : "Самопомощь"}
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => onNavigate('soundscapes')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {language === 'uz' ? "Ovozli muhit" : "Звуковые фоны"}
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => onNavigate('articles')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {language === 'uz' ? "Kutubxona" : "Статьи"}
          </button>
          <span>·</span>
          <button
            type="button"
            onClick={() => onNavigate('request')}
            className="hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            {language === 'uz' ? "Psixologga murojaat" : "Консультация"}
          </button>
        </div>
      </div>
    </footer>
  );
};
