/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Shield, 
  LogOut, 
  PhoneCall, 
  Sun, 
  Moon, 
  User, 
  LifeBuoy, 
  Headphones 
} from 'lucide-react';
import { Language, ThemeMode, UserProfile } from '../types';

interface HeaderProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onEmergencyClick: () => void;
  onPanicClick: () => void;
  onQuickExit: () => void;
  currentUser: UserProfile | null;
  onOpenAuth: () => void;
  isSoundActive: boolean;
  onGoToSoundscapes: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  onEmergencyClick,
  onPanicClick,
  onQuickExit,
  currentUser,
  onOpenAuth,
  isSoundActive,
  onGoToSoundscapes
}) => {
  return (
    <header className="bg-[#174668] dark:bg-[#0c283d] text-white pt-5 pb-6 px-4 sm:px-6 lg:px-8 border-b border-[#123650] dark:border-slate-800 shadow-sm transition-colors">
      <div className="max-w-6xl mx-auto">
        {/* Top utility row: Sub-kicker & tools */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-sky-200/90 font-medium mb-3 tracking-wider">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
            <span>
              {language === 'uz'
                ? "MAXFIYLIK · ISHONCH · PSIXOLOGIK KO'MAK"
                : "КОНФИДЕНЦИАЛЬНОСТЬ · ДОВЕРИЕ · ПОДДЕРЖКА"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Ambient Soundscape active indicator */}
            {isSoundActive && (
              <button
                type="button"
                onClick={onGoToSoundscapes}
                className="flex items-center gap-1.5 px-2 py-1 rounded bg-sky-900/80 text-sky-200 hover:text-white border border-sky-700/60 text-[11px] font-semibold animate-pulse"
                title={language === 'uz' ? "Ovozli fon faol" : "Звуковой фон активен"}
              >
                <Headphones className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden sm:inline">
                  {language === 'uz' ? "Ovozli fon" : "Аудио"}
                </span>
              </button>
            )}

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-1.5 rounded-lg bg-[#10344e] dark:bg-slate-800 hover:bg-[#0c283d] text-sky-200 hover:text-white border border-sky-800/60 dark:border-slate-700 transition-colors"
              title={theme === 'dark' ? "Kunduzgi rejim (Light)" : "Tungi rejim (Dark)"}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-3.5 h-3.5 text-amber-300" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-sky-200" />
              )}
            </button>

            {/* Language Switcher */}
            <div className="flex items-center bg-[#10344e] dark:bg-slate-800 rounded-md p-0.5 border border-sky-800/60 dark:border-slate-700">
              <button
                type="button"
                onClick={() => onLanguageChange('uz')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                  language === 'uz'
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'text-sky-300 hover:text-white'
                }`}
                title="O'zbek tili"
              >
                O'Z
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('ru')}
                className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors ${
                  language === 'ru'
                    ? 'bg-sky-500 text-white shadow-xs'
                    : 'text-sky-300 hover:text-white'
                }`}
                title="Русский язык"
              >
                RU
              </button>
            </div>

            {/* Panic Attack SOS Button */}
            <button
              type="button"
              onClick={onPanicClick}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors shadow-xs"
              title={language === 'uz' ? "Tezkor vahima (panika) yordami" : "SOS при панической атаке"}
            >
              <LifeBuoy className="w-3.5 h-3.5" />
              <span>SOS</span>
            </button>

            {/* User Account / Login Button */}
            <button
              type="button"
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#10344e] dark:bg-slate-800 hover:bg-[#0c283d] text-sky-200 hover:text-white border border-sky-800/60 dark:border-slate-700 font-semibold text-xs transition-colors"
            >
              <User className="w-3.5 h-3.5" />
              <span className="max-w-[100px] truncate">
                {currentUser
                  ? currentUser.username
                  : language === 'uz' ? "Kirish" : "Войти"}
              </span>
            </button>

            {/* Camouflage / Quick Exit */}
            <button
              type="button"
              onClick={onQuickExit}
              className="flex items-center gap-1 px-2 py-1 rounded bg-[#10344e] dark:bg-slate-800 hover:bg-[#0c283d] text-sky-200 hover:text-white border border-sky-800/60 dark:border-slate-700 text-xs transition-colors"
              title={language === 'uz' ? "Tezkor yashirish" : "Быстрый выход"}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {language === 'uz' ? "Yashirish" : "Выход"}
              </span>
            </button>
          </div>
        </div>

        {/* Main Brand Title & Description Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="max-w-3xl">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white mb-2">
              SUKUT SIGNALI
            </h1>
            <p className="text-sky-100 dark:text-sky-200 text-sm sm:text-base leading-relaxed">
              {language === 'uz'
                ? "Psixologik yordamga ehtiyojni erta anglash, maxfiy murojaat yo'llarini ko'rsatish va individual ko'makka yo'naltirish platformasi."
                : "Платформа для раннего распознавания потребности в психологической помощи, конфиденциальных обращений и индивидуальной поддержки."}
            </p>
          </div>

          <div className="self-start md:self-center shrink-0 flex items-center gap-2">
            <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-sky-900/60 dark:bg-slate-800/80 border border-sky-700/60 dark:border-slate-700 text-sky-200 text-xs font-semibold tracking-wide uppercase">
              <Shield className="w-3.5 h-3.5 text-sky-300" />
              <span>INTERAKTIV DEMO · 1.0</span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};
