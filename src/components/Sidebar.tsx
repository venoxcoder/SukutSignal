/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Home, 
  Heart, 
  Mail, 
  Sparkles, 
  ShieldCheck, 
  MessageSquare,
  AlertTriangle,
  PhoneCall,
  Headphones,
  BookOpen,
  Stethoscope
} from 'lucide-react';
import { Language, SectionType, UserProfile } from '../types';

interface SidebarProps {
  currentSection: SectionType;
  onSelectSection: (section: SectionType) => void;
  language: Language;
  onEmergencyClick: () => void;
  requestCount: number;
  testCount: number;
  currentUser: UserProfile | null;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentSection,
  onSelectSection,
  language,
  onEmergencyClick,
  requestCount,
  testCount,
  currentUser
}) => {
  const isSpecialist = currentUser?.role === 'specialist';

  const navItems: { id: SectionType; labelUz: string; labelRu: string; icon: React.ReactNode; badge?: number; highlight?: boolean }[] = [
    {
      id: 'home',
      labelUz: "Bosh sahifa",
      labelRu: "Главная страница",
      icon: <Home className="w-4 h-4 shrink-0" />
    },
    {
      id: 'assessment',
      labelUz: "O'z holatini baholash",
      labelRu: "Самодиагностика состояния",
      icon: <Heart className="w-4 h-4 shrink-0" />,
      badge: testCount > 0 ? testCount : undefined
    },
    {
      id: 'request',
      labelUz: "Psixologga murojaat",
      labelRu: "Обращение к психологу",
      icon: <Mail className="w-4 h-4 shrink-0" />
    },
    {
      id: 'self_help',
      labelUz: "O'z-o'ziga yordam",
      labelRu: "Инструменты самопомощи",
      icon: <Sparkles className="w-4 h-4 shrink-0" />
    },
    {
      id: 'soundscapes',
      labelUz: "Ovozli muhit",
      labelRu: "Звуковые медитации",
      icon: <Headphones className="w-4 h-4 shrink-0" />
    },
    {
      id: 'articles',
      labelUz: "Salomatlik kutubxonasi",
      labelRu: "Библиотека гидов",
      icon: <BookOpen className="w-4 h-4 shrink-0" />
    },
    {
      id: 'my_requests',
      labelUz: "Mening murojaatlarim",
      labelRu: "Мои обращения",
      icon: <MessageSquare className="w-4 h-4 shrink-0" />,
      badge: requestCount > 0 ? requestCount : undefined
    },
    ...(isSpecialist
      ? [
          {
            id: 'specialist_portal' as SectionType,
            labelUz: "Psixolog ish stoli",
            labelRu: "Кабинет психолога",
            icon: <Stethoscope className="w-4 h-4 shrink-0" />,
            badge: requestCount,
            highlight: true
          }
        ]
      : []),
    {
      id: 'privacy',
      labelUz: "Maxfiylik va xavfsizlik",
      labelRu: "Приватность и безопасность",
      icon: <ShieldCheck className="w-4 h-4 shrink-0" />
    }
  ];

  return (
    <aside className="w-full lg:w-72 shrink-0 space-y-4">
      {/* Navigation Card */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 shadow-xs p-3.5 transition-colors">
        <div className="px-2.5 py-1 mb-2">
          <span className="text-[11px] font-bold tracking-wider text-slate-400 dark:text-slate-500 uppercase">
            {language === 'uz' ? "ASOSIY BO'LIMLAR" : "ОСНОВНЫЕ РАЗДЕЛЫ"}
          </span>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = currentSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectSection(item.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all text-left ${
                  isActive
                    ? item.highlight
                      ? 'bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 font-semibold shadow-xs'
                      : 'bg-[#e2edf5] dark:bg-[#10344e] text-[#134263] dark:text-sky-200 font-semibold shadow-xs'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2.5 truncate">
                  <span className={isActive ? (item.highlight ? 'text-teal-600' : 'text-[#174668] dark:text-sky-400') : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  <span className="truncate">
                    {language === 'uz' ? item.labelUz : item.labelRu}
                  </span>
                </div>

                {item.badge !== undefined && (
                  <span className={`px-2 py-0.5 text-[11px] font-bold rounded-full ${
                    isActive
                      ? 'bg-[#174668] text-white'
                      : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Emergency Callout Card */}
      <div className="bg-amber-50/90 dark:bg-amber-950/40 rounded-xl border border-amber-200/90 dark:border-amber-900/60 p-4 text-xs shadow-xs text-amber-950 dark:text-amber-200 transition-colors">
        <div className="flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-300 mb-2 text-sm">
          <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>{language === 'uz' ? "Shoshilinch holatmi?" : "Срочная ситуация?"}</span>
        </div>

        <p className="leading-relaxed text-amber-900/90 dark:text-amber-300/90 mb-3.5">
          {language === 'uz'
            ? "Agar hozir o'zingizga yoki boshqa birovga zarar yetishi xavfi bo'lsa, yolg'iz qolmang. Ishonchli inson yoki navbatchi mutaxassisga darhol murojaat qiling; zarur bo'lsa mahalliy shoshilinch yordam xizmatiga qo'ng'iroq qiling."
            : "Если прямо сейчас существует угроза нанесения вреда себе или другим, не оставайтесь в одиночестве. Немедленно обратитесь к доверенному человеку, дежурному специалисту или в службу экстренной помощи."}
        </p>

        <button
          type="button"
          onClick={onEmergencyClick}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs transition-colors shadow-xs"
        >
          <PhoneCall className="w-3.5 h-3.5" />
          <span>{language === 'uz' ? "Tezkor aloqa raqamlari (103)" : "Экстренные контакты (103)"}</span>
        </button>
      </div>
    </aside>
  );
};
