/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Heart, 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  Send, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  AlertCircle,
  FileText,
  History
} from 'lucide-react';
import { 
  Language, 
  AssessmentTestId, 
  AssessmentResultRecord 
} from '../types';
import { ASSESSMENT_TESTS } from '../data/assessments';

interface AssessmentSectionProps {
  language: Language;
  onAttachToRequest: (result: AssessmentResultRecord) => void;
  onGoToSelfHelp: () => void;
  savedResults: AssessmentResultRecord[];
  onSaveResult: (result: AssessmentResultRecord) => void;
}

export const AssessmentSection: React.FC<AssessmentSectionProps> = ({
  language,
  onAttachToRequest,
  onGoToSelfHelp,
  savedResults,
  onSaveResult
}) => {
  const [selectedTestId, setSelectedTestId] = useState<AssessmentTestId>('stress');
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [activeTab, setActiveTab] = useState<'tests' | 'history'>('tests');

  const currentTest = ASSESSMENT_TESTS.find((t) => t.id === selectedTestId) || ASSESSMENT_TESTS[0];
  const questions = currentTest.questions;
  const currentQuestion = questions[currentQuestionIndex];
  const maxScore = questions.length * 3;

  const handleSelectTest = (id: AssessmentTestId) => {
    setSelectedTestId(id);
    setAnswers({});
    setCurrentQuestionIndex(0);
    setIsCompleted(false);
  };

  const handleSelectAnswer = (questionId: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);
      const feedback = currentTest.getFeedback(totalScore, language);
      const record: AssessmentResultRecord = {
        id: 'RES-' + Date.now(),
        testId: currentTest.id,
        testTitleUz: currentTest.titleUz,
        testTitleRu: currentTest.titleRu,
        score: totalScore,
        maxScore,
        levelUz: feedback.levelUz,
        levelRu: feedback.levelRu,
        date: new Date().toLocaleDateString(language === 'uz' ? 'uz-UZ' : 'ru-RU', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit'
        }),
        summaryUz: feedback.descriptionUz,
        summaryRu: feedback.descriptionRu
      };

      onSaveResult(record);
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setIsCompleted(false);
  };

  const totalScore = Object.values(answers).reduce((sum, val) => sum + val, 0);
  const feedback = currentTest.getFeedback(totalScore, language);
  const isCurrentAnswered = answers[currentQuestion?.id] !== undefined;
  const progressPercent = Math.round(((currentQuestionIndex + 1) / questions.length) * 100);

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#174668] dark:text-sky-400" />
              <span>{language === 'uz' ? "O'z holatini baholash" : "Самодиагностика состояния"}</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              {language === 'uz'
                ? "Savollarga xolisona javob berish orqali ichki zo'riqish, xavotir yoki charchoq darajangizni aniqlang."
                : "Ответьте на вопросы для определения уровня стресса, тревожности или эмоционального выгорания."}
            </p>
          </div>

          {/* Toggle between Tests & History */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveTab('tests')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'tests'
                  ? 'bg-white dark:bg-slate-900 text-[#174668] dark:text-sky-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {language === 'uz' ? "Testlar" : "Тесты"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('history')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors flex items-center gap-1.5 ${
                activeTab === 'history'
                  ? 'bg-white dark:bg-slate-900 text-[#174668] dark:text-sky-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <History className="w-3.5 h-3.5" />
              <span>{language === 'uz' ? "Natijalar tarixi" : "История"}</span>
              {savedResults.length > 0 && (
                <span className="w-4 h-4 text-[10px] bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 rounded-full flex items-center justify-center font-bold">
                  {savedResults.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {activeTab === 'tests' ? (
          <>
            {/* Test Selector Tabs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 mb-6">
              {ASSESSMENT_TESTS.map((test) => {
                const isSelected = selectedTestId === test.id;
                return (
                  <button
                    key={test.id}
                    type="button"
                    onClick={() => handleSelectTest(test.id)}
                    className={`p-3 text-left rounded-xl border transition-all ${
                      isSelected
                        ? 'border-[#174668] dark:border-sky-500 bg-[#f0f6fa] dark:bg-sky-950/40 text-[#174668] dark:text-sky-300 ring-1 ring-[#174668] dark:ring-sky-500'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs font-semibold mb-1">
                      <span className="truncate">
                        {language === 'uz' ? test.titleUz : test.titleRu}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock className="w-3 h-3" />
                      <span>{language === 'uz' ? test.estimatedTimeUz : test.estimatedTimeRu}</span>
                      <span>·</span>
                      <span>{test.questions.length} {language === 'uz' ? "savol" : "вопросов"}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Test Container */}
            {!isCompleted ? (
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-6 bg-slate-50/50 dark:bg-slate-850">
                {/* Progress bar */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">
                    <span>
                      {language === 'uz'
                        ? `${questions.length} tadan ${currentQuestionIndex + 1}-savol`
                        : `Вопрос ${currentQuestionIndex + 1} из ${questions.length}`}
                    </span>
                    <span>{progressPercent}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-[#174668] dark:bg-sky-500 h-full transition-all duration-300"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Question */}
                <div className="mb-6">
                  <span className="text-xs font-semibold text-[#174668] dark:text-sky-400 uppercase tracking-wider block mb-1">
                    {language === 'uz' ? currentTest.titleUz : currentTest.titleRu}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {language === 'uz' ? currentQuestion.questionUz : currentQuestion.questionRu}
                  </h3>
                </div>

                {/* Answer Options */}
                <div className="space-y-2.5 mb-8">
                  {currentTest.options.map((option) => {
                    const isChecked = answers[currentQuestion.id] === option.value;
                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleSelectAnswer(currentQuestion.id, option.value)}
                        className={`w-full flex items-center justify-between p-3.5 rounded-lg border text-sm text-left transition-all ${
                          isChecked
                            ? 'bg-[#174668] text-white border-[#174668] shadow-xs'
                            : 'bg-white dark:bg-slate-800 hover:bg-slate-100/70 dark:hover:bg-slate-750 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span className="font-medium">
                          {language === 'uz' ? option.labelUz : option.labelRu}
                        </span>
                        <div
                          className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isChecked
                              ? 'border-white bg-white text-[#174668]'
                              : 'border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {isChecked && <div className="w-2 h-2 rounded-full bg-[#174668]" />}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Navigation controls */}
                <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={handlePrev}
                    disabled={currentQuestionIndex === 0}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>{language === 'uz' ? "Oldingi" : "Назад"}</span>
                  </button>

                  <div className="text-xs text-slate-400">
                    {Object.keys(answers).length} / {questions.length} {language === 'uz' ? "javob berildi" : "отвечено"}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!isCurrentAnswered}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white text-xs font-semibold disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-xs"
                  >
                    <span>
                      {currentQuestionIndex === questions.length - 1
                        ? language === 'uz'
                          ? "Natijani ko'rish"
                          : "Завершить и узнать результат"
                        : language === 'uz'
                        ? "Keyingi"
                        : "Далее"}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              /* Completed Results Card */
              <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-6 bg-white dark:bg-slate-900 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
                  <div>
                    <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                      {language === 'uz' ? "Baholash natijasi" : "Результат оценки"}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {language === 'uz' ? currentTest.titleUz : currentTest.titleRu}
                    </h3>
                  </div>

                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${feedback.badgeColor}`}>
                    {language === 'uz' ? feedback.levelUz : feedback.levelRu}
                  </span>
                </div>

                {/* Score bar */}
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">
                    <span>{language === 'uz' ? "To'plangan ball" : "Набранный балл"}:</span>
                    <span className="text-base font-bold text-[#174668] dark:text-sky-400">{totalScore} / {maxScore}</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        totalScore <= maxScore * 0.35
                          ? 'bg-emerald-500'
                          : totalScore <= maxScore * 0.7
                          ? 'bg-amber-500'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${Math.min(100, (totalScore / maxScore) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Feedback Description */}
                <div className="p-4 rounded-xl bg-sky-50/70 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900 text-slate-800 dark:text-slate-200 text-sm leading-relaxed">
                  <p className="font-medium">
                    {language === 'uz' ? feedback.descriptionUz : feedback.descriptionRu}
                  </p>
                </div>

                {/* Recommendations */}
                <div>
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2.5">
                    {language === 'uz' ? "Amaliy tavsiyalar" : "Рекомендации"}
                  </h4>
                  <ul className="space-y-2">
                    {(language === 'uz' ? feedback.recommendationsUz : feedback.recommendationsRu).map((rec, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800 p-2.5 rounded-lg border border-slate-100 dark:border-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Alert if high risk */}
                {feedback.isHighRisk && (
                  <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs text-rose-900 dark:text-rose-200 flex items-start gap-2.5">
                    <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold">
                        {language === 'uz' ? "Diqqat:" : "Внимание:"}
                      </span>{' '}
                      {language === 'uz'
                        ? "Agar o'zingizda kuchli zo'riqish sezsangiz, yolg'iz qolmang. Qayg'urayotgan masalangiz bo'yicha mutaxassisdan ko'mak so'rash eng yaxshi qarordir."
                        : "Если вы испытываете сильное напряжение, не оставайтесь наедине с проблемой. Обращение к специалисту — лучший шаг."}
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => {
                      onAttachToRequest({
                        id: 'RES-' + Date.now(),
                        testId: currentTest.id,
                        testTitleUz: currentTest.titleUz,
                        testTitleRu: currentTest.titleRu,
                        score: totalScore,
                        maxScore,
                        levelUz: feedback.levelUz,
                        levelRu: feedback.levelRu,
                        date: new Date().toLocaleDateString(),
                        summaryUz: feedback.descriptionUz,
                        summaryRu: feedback.descriptionRu
                      });
                    }}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white text-xs font-semibold transition-colors shadow-xs"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>
                      {language === 'uz'
                        ? "Natijani psixologga murojaatga biriktirish"
                        : "Прикрепить результат к обращению"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={onGoToSelfHelp}
                    className="flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>
                      {language === 'uz' ? "O'z-o'ziga yordam mashqlariga o'tish" : "К упражнениям самопомощи"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="flex items-center gap-1.5 px-3 py-2.5 rounded-lg text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 text-xs font-semibold transition-colors ml-auto"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{language === 'uz' ? "Qaytadan topshirish" : "Пройти снова"}</span>
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          /* History View */
          <div className="space-y-4">
            {savedResults.length === 0 ? (
              <div className="text-center py-10 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
                <FileText className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                  {language === 'uz'
                    ? "Hali hech qanday test topshirilmagan. Yuqoridagi testlardan birini tanlab boshlang."
                    : "Пока нет сохраненных результатов. Выберите один из тестов выше."}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {savedResults.map((rec) => (
                  <div
                    key={rec.id}
                    className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-slate-900 dark:text-white text-sm">
                          {language === 'uz' ? rec.testTitleUz : rec.testTitleRu}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">· {rec.date}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                        {language === 'uz' ? rec.summaryUz : rec.summaryRu}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="text-right">
                        <span className="block text-xs font-bold text-[#174668] dark:text-sky-400">
                          {rec.score} / {rec.maxScore}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500">
                          {language === 'uz' ? rec.levelUz : rec.levelRu}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onAttachToRequest(rec)}
                        className="px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 text-[#174668] dark:text-sky-300 text-xs font-semibold transition-colors border border-sky-200 dark:border-sky-800"
                      >
                        {language === 'uz' ? "Murojaatga qo'shish" : "К обращению"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
