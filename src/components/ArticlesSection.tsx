/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BookOpen, Search, Clock, ArrowRight, Lightbulb, CheckCircle2 } from 'lucide-react';
import { Language, PsychoArticle } from '../types';
import { PSYCHO_ARTICLES } from '../data/articles';

interface ArticlesSectionProps {
  language: Language;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({ language }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<PsychoArticle | null>(null);

  const filtered = PSYCHO_ARTICLES.filter((item) => {
    const textUz = (item.titleUz + item.summaryUz + item.categoryUz).toLowerCase();
    const textRu = (item.titleRu + item.summaryRu + item.categoryRu).toLowerCase();
    const q = searchQuery.toLowerCase();
    return textUz.includes(q) || textRu.includes(q);
  });

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
              <BookOpen className="w-5 h-5 text-[#174668] dark:text-sky-400" />
              <span>
                {language === 'uz' ? "Ruhiy salomatlik kutubxonasi" : "Библиотека психологической грамотности"}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              {language === 'uz'
                ? "Kundalik zo'riqish, uyqu muammolari va xavotirni yengish bo'yicha ilmiy asoslangan qisqa qo'llanmalar."
                : "Короткие научно обоснованные гиды по преодолению стресса, бессонницы и тревоги."}
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'uz' ? "Mavzuni qidirish..." : "Поиск по теме..."}
              className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
            />
          </div>
        </div>

        {/* Selected Article Modal View */}
        {selectedArticle && (
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#174668] dark:text-sky-400">
                {language === 'uz' ? selectedArticle.categoryUz : selectedArticle.categoryRu}
              </span>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white"
              >
                {language === 'uz' ? "← Ro'yxatga qaytish" : "← Назад к списку"}
              </button>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {language === 'uz' ? selectedArticle.titleUz : selectedArticle.titleRu}
            </h3>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {(language === 'uz' ? selectedArticle.contentUz : selectedArticle.contentRu).map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Practical tip callout */}
            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-xs text-amber-950 dark:text-amber-200 flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">
                  {language === 'uz' ? "Amaliy maslahat:" : "Практический совет:"}
                </span>{' '}
                {language === 'uz' ? selectedArticle.practicalTipUz : selectedArticle.practicalTipRu}
              </div>
            </div>
          </div>
        )}

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((art) => (
            <button
              key={art.id}
              type="button"
              onClick={() => setSelectedArticle(art)}
              className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all text-left flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-slate-400 mb-2">
                  <span>{language === 'uz' ? art.categoryUz : art.categoryRu}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    <span>{language === 'uz' ? art.readTimeUz : art.readTimeRu}</span>
                  </div>
                </div>

                <h3 className="font-bold text-sm text-slate-900 dark:text-white group-hover:text-[#174668] dark:group-hover:text-sky-400 transition-colors mb-2">
                  {language === 'uz' ? art.titleUz : art.titleRu}
                </h3>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                  {language === 'uz' ? art.summaryUz : art.summaryRu}
                </p>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#174668] dark:text-sky-400 group-hover:translate-x-1 transition-transform">
                <span>{language === 'uz' ? "To'liq o'qish" : "Читать далее"}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
