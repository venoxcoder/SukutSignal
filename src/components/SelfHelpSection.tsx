/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Play, 
  Square, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  Check, 
  Plus, 
  Trash2, 
  CheckCircle2
} from 'lucide-react';
import { 
  Language, 
  BreathingTechnique, 
  MicroStepItem, 
  MoodLogEntry 
} from '../types';
import { GROUNDING_STEPS } from '../data/crisisResources';
import { INITIAL_MICRO_STEPS, INITIAL_MICRO_STEPS_RU } from '../data/assessments';
import { playCalmChime } from '../utils/sound';

interface SelfHelpSectionProps {
  language: Language;
  microSteps: MicroStepItem[];
  onAddMicroStep: (text: string) => void;
  onToggleMicroStep: (id: string) => void;
  onDeleteMicroStep: (id: string) => void;
  moodLogs: MoodLogEntry[];
  onAddMoodLog: (entry: Omit<MoodLogEntry, 'id' | 'date'>) => void;
}

export const SelfHelpSection: React.FC<SelfHelpSectionProps> = ({
  language,
  microSteps,
  onAddMicroStep,
  onToggleMicroStep,
  onDeleteMicroStep,
  moodLogs,
  onAddMoodLog
}) => {
  const [activeTab, setActiveTab] = useState<'breathing' | 'grounding' | 'steps' | 'mood' | 'pmr'>('breathing');

  // 1. BREATHING STATE & ENGINE
  const [technique, setTechnique] = useState<BreathingTechnique>('slow');
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'idle' | 'inhale' | 'hold' | 'exhale' | 'holdPost'>('idle');
  const [countdown, setCountdown] = useState(4);
  const [completedCycles, setCompletedCycles] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const techniqueTiming: Record<BreathingTechnique, { inhale: number; hold: number; exhale: number; holdPost: number }> = {
    slow: { inhale: 4, hold: 0, exhale: 4, holdPost: 0 },
    box: { inhale: 4, hold: 4, exhale: 4, holdPost: 4 },
    calm478: { inhale: 4, hold: 7, exhale: 8, holdPost: 0 }
  };

  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isBreathingActive) {
      if (timerRef.current) clearInterval(timerRef.current);
      setBreathPhase('idle');
      return;
    }

    const timing = techniqueTiming[technique];
    let currentPhase: 'inhale' | 'hold' | 'exhale' | 'holdPost' = 'inhale';
    let timeLeft = timing.inhale;

    setBreathPhase('inhale');
    setCountdown(timeLeft);
    if (soundEnabled) playCalmChime(528, 1.5);

    timerRef.current = setInterval(() => {
      timeLeft -= 1;

      if (timeLeft <= 0) {
        if (currentPhase === 'inhale') {
          if (timing.hold > 0) {
            currentPhase = 'hold';
            timeLeft = timing.hold;
            setBreathPhase('hold');
            if (soundEnabled) playCalmChime(640, 1.2);
          } else {
            currentPhase = 'exhale';
            timeLeft = timing.exhale;
            setBreathPhase('exhale');
            if (soundEnabled) playCalmChime(396, 1.8);
          }
        } else if (currentPhase === 'hold') {
          currentPhase = 'exhale';
          timeLeft = timing.exhale;
          setBreathPhase('exhale');
          if (soundEnabled) playCalmChime(396, 1.8);
        } else if (currentPhase === 'exhale') {
          if (timing.holdPost > 0) {
            currentPhase = 'holdPost';
            timeLeft = timing.holdPost;
            setBreathPhase('holdPost');
            if (soundEnabled) playCalmChime(440, 1.2);
          } else {
            setCompletedCycles((c) => c + 1);
            currentPhase = 'inhale';
            timeLeft = timing.inhale;
            setBreathPhase('inhale');
            if (soundEnabled) playCalmChime(528, 1.5);
          }
        } else if (currentPhase === 'holdPost') {
          setCompletedCycles((c) => c + 1);
          currentPhase = 'inhale';
          timeLeft = timing.inhale;
          setBreathPhase('inhale');
          if (soundEnabled) playCalmChime(528, 1.5);
        }
      }

      setCountdown(timeLeft);
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isBreathingActive, technique, soundEnabled]);

  const handleStartBreathing = () => {
    setIsBreathingActive(true);
  };

  const handleStopBreathing = () => {
    setIsBreathingActive(false);
    setBreathPhase('idle');
    setCountdown(techniqueTiming[technique].inhale);
  };

  const getPhaseText = () => {
    if (!isBreathingActive) {
      return language === 'uz' ? "TAYYOR" : "ГОТОВО";
    }
    switch (breathPhase) {
      case 'inhale':
        return language === 'uz' ? "NAFAS OLING" : "ВДОХ";
      case 'hold':
      case 'holdPost':
        return language === 'uz' ? "USHLA SH" : "ЗАДЕРЖКА";
      case 'exhale':
        return language === 'uz' ? "NAFAS CHIQARING" : "ВЫДОХ";
      default:
        return language === 'uz' ? "TAYYOR" : "ГОТОВО";
    }
  };

  const getCircleTransform = () => {
    if (!isBreathingActive) return 'scale(1)';
    switch (breathPhase) {
      case 'inhale':
      case 'hold':
      case 'holdPost':
        return 'scale(1.35)';
      case 'exhale':
        return 'scale(1)';
      default:
        return 'scale(1)';
    }
  };

  const getTransitionDuration = () => {
    if (!isBreathingActive) return '0.5s';
    const timing = techniqueTiming[technique];
    switch (breathPhase) {
      case 'inhale':
        return `${timing.inhale}s`;
      case 'exhale':
        return `${timing.exhale}s`;
      default:
        return '0.5s';
    }
  };

  // 2. GROUNDING (5-4-3-2-1)
  const [groundingStepIndex, setGroundingStepIndex] = useState(0);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const currentGroundingStep = GROUNDING_STEPS[groundingStepIndex];

  const handleToggleGroundingItem = (itemKey: string) => {
    setCheckedItems((prev) => ({ ...prev, [itemKey]: !prev[itemKey] }));
  };

  const handleNextGrounding = () => {
    if (groundingStepIndex < GROUNDING_STEPS.length - 1) {
      setGroundingStepIndex((prev) => prev + 1);
    }
  };

  const handlePrevGrounding = () => {
    if (groundingStepIndex > 0) {
      setGroundingStepIndex((prev) => prev - 1);
    }
  };

  const handleResetGrounding = () => {
    setGroundingStepIndex(0);
    setCheckedItems({});
  };

  // 3. MICRO-STEP PLANNER
  const [newStepText, setNewStepText] = useState('');

  const handleAddStepSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newStepText.trim()) {
      onAddMicroStep(newStepText.trim());
      setNewStepText('');
    }
  };

  // 4. MOOD JOURNAL
  const [selectedMoodUz, setSelectedMoodUz] = useState('Xotirjam');
  const [selectedMoodRu, setSelectedMoodRu] = useState('Спокойно');
  const [selectedEmoji, setSelectedEmoji] = useState('🌿');
  const [intensity, setIntensity] = useState(7);
  const [moodNote, setMoodNote] = useState('');
  const [isMoodSaved, setIsMoodSaved] = useState(false);

  const moodChoices = [
    { emoji: '🌿', nameUz: 'Xotirjam', nameRu: 'Спокойно' },
    { emoji: '☀️', nameUz: 'Quvnoq', nameRu: 'Радостно' },
    { emoji: '⚡', nameUz: "Zo'riqishda", nameRu: 'В напряжении' },
    { emoji: '🌀', nameUz: 'Xavotirli', nameRu: 'Тревожно' },
    { emoji: '🌧️', nameUz: 'Tushkun', nameRu: 'Грустно' },
    { emoji: '🔋', nameUz: 'Charchagan', nameRu: 'Истощен(а)' },
    { emoji: '🌱', nameUz: 'Umidvor', nameRu: 'С надеждой' }
  ];

  const handleSaveMood = (e: React.FormEvent) => {
    e.preventDefault();
    onAddMoodLog({
      emoji: selectedEmoji,
      moodUz: selectedMoodUz,
      moodRu: selectedMoodRu,
      intensity,
      note: moodNote.trim() || undefined
    });
    setMoodNote('');
    setIsMoodSaved(true);
    setTimeout(() => setIsMoodSaved(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200/90 dark:border-slate-800 p-6 shadow-xs transition-colors">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#174668] dark:text-sky-400" />
              <span>
                {language === 'uz' ? "O'z-o'ziga yordam vositalari" : "Инструменты самопомощи"}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
              {language === 'uz'
                ? "Quyidagi mashqlar kundalik o'zini qo'llab-quvvatlash uchun. Ular professional yordam o'rnini bosmaydi."
                : "Упражнения для ежедневной поддержки эмоционального баланса. Не заменяют консультацию специалиста."}
            </p>
          </div>

          {/* Sub-Tabs */}
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveTab('breathing')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'breathing'
                  ? 'bg-white dark:bg-slate-900 text-[#174668] dark:text-sky-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {language === 'uz' ? "1. Sekin nafas" : "1. Дыхание"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('grounding')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'grounding'
                  ? 'bg-white dark:bg-slate-900 text-[#174668] dark:text-sky-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {language === 'uz' ? "2. Zaminlash" : "2. Заземление"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('steps')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'steps'
                  ? 'bg-white dark:bg-slate-900 text-[#174668] dark:text-sky-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {language === 'uz' ? "3. Kichik qadam" : "3. Микро-шаги"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('mood')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'mood'
                  ? 'bg-white dark:bg-slate-900 text-[#174668] dark:text-sky-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {language === 'uz' ? "4. Kundalik" : "4. Дневник"}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pmr')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'pmr'
                  ? 'bg-white dark:bg-slate-900 text-[#174668] dark:text-sky-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {language === 'uz' ? "5. Mushaklar" : "5. Релаксация"}
            </button>
          </div>
        </div>

        {/* 1. SEKİN NAFAS MASHQİ */}
        {activeTab === 'breathing' && (
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-7 bg-white dark:bg-slate-900 space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                {language === 'uz' ? "1. Sekin nafas mashqi" : "1. Упражнение: Медленное дыхание"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                {language === 'uz'
                  ? "Qulay o'tiring. Nafasni zo'riqtirmasdan, sokin nafas oling va chiqaring. Bosh aylansa yoki noqulaylik sezilsa, to'xtating."
                  : "Сядьте удобно. Дышите плавно и без напряжения. Если возникнет головокружение, остановите упражнение."}
              </p>
            </div>

            {/* Technique Selector & Sound Toggle */}
            <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-200/80 dark:border-slate-700">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-slate-500 mr-1">
                  {language === 'uz' ? "Texnika:" : "Техника:"}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setTechnique('slow');
                    if (isBreathingActive) handleStopBreathing();
                  }}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                    technique === 'slow' ? 'bg-[#174668] text-white shadow-xs' : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600'
                  }`}
                >
                  {language === 'uz' ? "Sekin nafas (4-4)" : "Плавное (4-4)"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTechnique('box');
                    if (isBreathingActive) handleStopBreathing();
                  }}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                    technique === 'box' ? 'bg-[#174668] text-white shadow-xs' : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600'
                  }`}
                >
                  {language === 'uz' ? "Kvadrat nafas (4-4-4-4)" : "Квадрат (4-4-4-4)"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTechnique('calm478');
                    if (isBreathingActive) handleStopBreathing();
                  }}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors ${
                    technique === 'calm478' ? 'bg-[#174668] text-white shadow-xs' : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600'
                  }`}
                >
                  {language === 'uz' ? "4-7-8 Tinchlantiruvchi" : "4-7-8 Успокаивающее"}
                </button>
              </div>

              {/* Sound Toggle */}
              <button
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-700"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{language === 'uz' ? "Ovoz: Yoqiq" : "Звук: Вкл"}</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                    <span>{language === 'uz' ? "Ovoz: O'chiq" : "Звук: Выкл"}</span>
                  </>
                )}
              </button>
            </div>

            {/* Interactive Breathing Arena */}
            <div className="py-10 flex flex-col items-center justify-center bg-slate-50/70 dark:bg-slate-800/40 rounded-2xl border border-slate-200/80 dark:border-slate-800 min-h-[320px] relative overflow-hidden">
              <div
                className="w-48 h-48 sm:w-56 sm:h-56 rounded-full flex items-center justify-center transition-all ease-in-out relative"
                style={{
                  transform: getCircleTransform(),
                  transitionDuration: getTransitionDuration(),
                  backgroundColor: isBreathingActive
                    ? breathPhase === 'inhale'
                      ? '#cde4f2'
                      : breathPhase === 'hold' || breathPhase === 'holdPost'
                      ? '#dcecf5'
                      : '#b6d7ea'
                    : '#e2edf5'
                }}
              >
                <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-white dark:bg-slate-800 border-4 border-[#174668]/30 dark:border-sky-400/30 shadow-md flex flex-col items-center justify-center p-3 text-center transition-all">
                  <span className="text-xs sm:text-sm font-bold tracking-widest text-[#174668] dark:text-sky-300">
                    {getPhaseText()}
                  </span>

                  {isBreathingActive && (
                    <span className="text-2xl sm:text-3xl font-extrabold text-slate-800 dark:text-white mt-1 tabular-nums">
                      {countdown}
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-8 text-center">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 block">
                  {completedCycles > 0
                    ? language === 'uz'
                      ? `${completedCycles} ta to'liq nafas sikli bajarildi`
                      : `Выполнено циклов: ${completedCycles}`
                    : language === 'uz'
                    ? "Mashq yakunlandi yoki boshlashga tayyor"
                    : "Готово к началу"}
                </span>
              </div>

              <div className="flex items-center gap-3 mt-4">
                {!isBreathingActive ? (
                  <button
                    type="button"
                    onClick={handleStartBreathing}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white font-semibold text-xs transition-colors shadow-xs"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{language === 'uz' ? "Boshlash" : "Начать"}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStopBreathing}
                    className="flex items-center gap-2 px-6 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs transition-colors shadow-xs"
                  >
                    <Square className="w-3.5 h-3.5 fill-current" />
                    <span>{language === 'uz' ? "To'xtatish" : "Остановить"}</span>
                  </button>
                )}

                {completedCycles > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      setCompletedCycles(0);
                      handleStopBreathing();
                    }}
                    className="p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 text-xs font-medium"
                    title={language === 'uz' ? "Hisoblagichni yangilash" : "Сбросить счетчик"}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 2. HOZIRGI LAHZAGA QAYTISH */}
        {activeTab === 'grounding' && (
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-7 bg-white dark:bg-slate-900 space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                {language === 'uz' ? "2. Hozirgi lahzaga qaytish (5-4-3-2-1)" : "2. Заземление в моменте (5-4-3-2-1)"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                {language === 'uz'
                  ? "Atrofingizdan ko'rayotgan 5 ta narsani, his qilayotgan 4 ta sezgini, eshitayotgan 3 ta tovushni, hidlayotgan 2 ta hidni va ta'm sezayotgan 1 narsani ichingizda sanang."
                  : "Обратите внимание на 5 предметов вокруг, 4 телесных ощущения, 3 звука, 2 запаха и 1 вкус. Это возвращает ум в настоящее."}
              </p>
            </div>

            <div className="p-5 sm:p-6 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-5">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-[#174668] dark:bg-sky-600 text-white flex items-center justify-center font-bold">
                    {currentGroundingStep.count}
                  </span>
                  <span className="text-sm font-bold text-slate-900 dark:text-white">
                    {language === 'uz' ? currentGroundingStep.titleUz : currentGroundingStep.titleRu}
                  </span>
                </span>
                <span>
                  {groundingStepIndex + 1} / {GROUNDING_STEPS.length}
                </span>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {language === 'uz' ? currentGroundingStep.descUz : currentGroundingStep.descRu}
              </p>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  {language === 'uz' ? "Namunalar (belgilab chiqing):" : "Примеры (отметьте найденное):"}
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(language === 'uz' ? currentGroundingStep.examplesUz : currentGroundingStep.examplesRu).map(
                    (example, idx) => {
                      const key = `${groundingStepIndex}-${idx}`;
                      const isChecked = !!checkedItems[key];
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleToggleGroundingItem(key)}
                          className={`p-3 rounded-lg border text-left text-xs transition-all flex items-center justify-between ${
                            isChecked
                              ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-700 text-emerald-900 dark:text-emerald-200'
                              : 'bg-white dark:bg-slate-700 border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100/70'
                          }`}
                        >
                          <span className="font-medium">{example}</span>
                          <div
                            className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                              isChecked
                                ? 'bg-emerald-600 border-emerald-600 text-white'
                                : 'border-slate-300 dark:border-slate-500'
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                          </div>
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={handlePrevGrounding}
                  disabled={groundingStepIndex === 0}
                  className="px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-600 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-white dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {language === 'uz' ? "Oldingi bosqich" : "Назад"}
                </button>

                {groundingStepIndex < GROUNDING_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNextGrounding}
                    className="px-4 py-2 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white text-xs font-semibold shadow-xs"
                  >
                    {language === 'uz' ? "Keyingi bosqich" : "Следующий шаг"}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleResetGrounding}
                    className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{language === 'uz' ? "Mashq yakunlandi! Qayta boshlash" : "Завершено! Начать заново"}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 3. KICHIK QADAM REJASI */}
        {activeTab === 'steps' && (
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-7 bg-white dark:bg-slate-900 space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                {language === 'uz' ? "3. Kichik qadam rejasi" : "3. План микро-шагов"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                {language === 'uz'
                  ? "Kuchli zo'riqish vaqtida katta ishlarni rejalashtirish qiyin. O'zingiz uchun bugun qila oladigan bitta yoki ikkita oddiy, quvvatlantiruvchi qadamni tanlang."
                  : "В периоды стресса трудно браться за масштабные задачи. Выберите 1-2 простых, восстанавливающих действия на сегодня."}
              </p>
            </div>

            <form onSubmit={handleAddStepSubmit} className="space-y-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
                {language === 'uz' ? "Bugun o'zim uchun qiladigan bitta foydali ish" : "Одно полезное дело для себя на сегодня"}
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newStepText}
                  onChange={(e) => setNewStepText(e.target.value)}
                  placeholder={
                    language === 'uz' ? "Masalan: 10 daqiqa sayr qilish" : "Например: 10 минут прогулки"
                  }
                  className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
                />
                <button
                  type="submit"
                  disabled={!newStepText.trim()}
                  className="px-4 py-2.5 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white font-semibold text-xs disabled:opacity-40 transition-colors shrink-0 flex items-center gap-1.5 shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{language === 'uz' ? "Qo'shish" : "Добавить"}</span>
                </button>
              </div>
            </form>

            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                {language === 'uz' ? "Tezkor g'oyalar (bosing):" : "Готовые идеи (нажмите, чтобы добавить):"}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(language === 'uz' ? INITIAL_MICRO_STEPS : INITIAL_MICRO_STEPS_RU).map((idea: string, i: number) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => onAddMicroStep(idea)}
                    className="px-2.5 py-1 text-xs bg-slate-100 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg transition-colors border border-slate-200 dark:border-slate-700 text-left"
                  >
                    + {idea}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                {language === 'uz' ? "Bugungi rejam:" : "Мой план на сегодня:"}
              </span>

              {microSteps.length === 0 ? (
                <div className="p-4 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-800 rounded-lg border border-dashed border-slate-200 dark:border-slate-700">
                  {language === 'uz'
                    ? "Hali rejalar qo'shilmagan. Yuqoridagi takliflardan birini tanlang."
                    : "План пока пуст. Добавьте первый микро-шаг выше."}
                </div>
              ) : (
                <div className="space-y-2">
                  {microSteps.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                        item.completed
                          ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-slate-400 line-through'
                          : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onToggleMicroStep(item.id)}
                        className="flex items-center gap-3 text-left flex-1"
                      >
                        <div
                          className={`w-4 h-4 rounded-md border flex items-center justify-center shrink-0 ${
                            item.completed
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-slate-300 dark:border-slate-500'
                          }`}
                        >
                          {item.completed && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="text-xs sm:text-sm font-medium">{item.text}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onDeleteMicroStep(item.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 transition-colors"
                        title={language === 'uz' ? "O'chirish" : "Удалить"}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* 4. HİSSİYOTLAR KUNDALİGİ */}
        {activeTab === 'mood' && (
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-7 bg-white dark:bg-slate-900 space-y-6">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                {language === 'uz' ? "4. Hissiyotlar kundaligi" : "4. Дневник настроения"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                {language === 'uz'
                  ? "Hissiyotlarni so'z bilan ifodalash ichki zo'riqishni kamaytiradi. Bugungi holatingizni qisqacha qayd qiling."
                  : "Осознание и запись эмоций снижает их деструктивную силу. Зафиксируйте текущее состояние."}
              </p>
            </div>

            <form onSubmit={handleSaveMood} className="space-y-4 p-5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">
                  {language === 'uz' ? "Asosiy his-tuyg'u:" : "Основная эмоция:"}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
                  {moodChoices.map((item, idx) => {
                    const isSelected = selectedEmoji === item.emoji;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedEmoji(item.emoji);
                          setSelectedMoodUz(item.nameUz);
                          setSelectedMoodRu(item.nameRu);
                        }}
                        className={`p-2.5 rounded-lg border text-center transition-all ${
                          isSelected
                            ? 'bg-[#174668] text-white border-[#174668] shadow-xs'
                            : 'bg-white dark:bg-slate-700 hover:bg-slate-100/70 dark:hover:bg-slate-600 border-slate-200 dark:border-slate-600 text-slate-800 dark:text-slate-200'
                        }`}
                      >
                        <span className="text-xl block mb-0.5">{item.emoji}</span>
                        <span className="text-[11px] font-semibold block truncate">
                          {language === 'uz' ? item.nameUz : item.nameRu}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  <span>{language === 'uz' ? "Tuyg'uning kuchi:" : "Интенсивность:"}</span>
                  <span className="text-[#174668] dark:text-sky-400 font-bold">{intensity} / 10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-full accent-[#174668] cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'uz' ? "Qisqa izoh yoki fikr (ixtiyoriy):" : "Короткая заметка (по желанию):"}
                </label>
                <textarea
                  rows={2}
                  value={moodNote}
                  onChange={(e) => setMoodNote(e.target.value)}
                  placeholder={
                    language === 'uz'
                      ? "Nima sababdan bunday his qilyapsiz? Nimani xohlardingiz?"
                      : "Что вызвало это чувство? Что сейчас нужно?"
                  }
                  className="w-full p-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
                />
              </div>

              <div className="flex items-center justify-between">
                {isMoodSaved ? (
                  <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{language === 'uz' ? "Kundalikka saqlandi!" : "Сохранено в дневник!"}</span>
                  </span>
                ) : <span />}

                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#174668] hover:bg-[#123650] dark:bg-sky-600 dark:hover:bg-sky-700 text-white font-semibold text-xs transition-colors shadow-xs"
                >
                  {language === 'uz' ? "Kundalikka saqlash" : "Записать в дневник"}
                </button>
              </div>
            </form>

            {moodLogs.length > 0 && (
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  {language === 'uz' ? "Avvalgi qaydlar:" : "История записей:"}
                </span>
                <div className="space-y-2">
                  {moodLogs.slice(0, 5).map((log) => (
                    <div
                      key={log.id}
                      className="p-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex items-center justify-between text-xs"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{log.emoji}</span>
                        <div>
                          <span className="font-bold text-slate-800 dark:text-white">
                            {language === 'uz' ? log.moodUz : log.moodRu}
                          </span>
                          <span className="text-slate-400 text-[11px] ml-2">({log.intensity}/10)</span>
                          {log.note && <p className="text-slate-600 dark:text-slate-300 text-[11px] mt-0.5">{log.note}</p>}
                        </div>
                      </div>
                      <span className="text-[11px] text-slate-400">{log.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 5. PMR */}
        {activeTab === 'pmr' && (
          <div className="border border-slate-200 dark:border-slate-800 rounded-xl p-5 sm:p-7 bg-white dark:bg-slate-900 space-y-5">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                {language === 'uz' ? "5. Mushaklarni ketma-ket bo'shashtirish" : "5. Прогрессивная мышечная релаксация"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-2xl">
                {language === 'uz'
                  ? "Tanamizdagi har bir a'zoni navbatma-navbat 5 soniya zo'riqtirib, so'ngra 10 soniya erkin qo'yib yuborish orqali chuqur jismoniy yengillikka erishiladi."
                  : "Поочередное напряжение мышц на 5 секунд с последующим расслаблением на 10 секунд помогает снять накопленный телесный зажим."}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800">
                <span className="text-xs font-bold text-[#174668] dark:text-sky-400 block mb-1">1. Yelka va bo'yin</span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'uz'
                    ? "Yelkalaringizni quloqlaringiz tomon ko'taring va qattiq siqing (5 soniya). So'ngra chuqur nafas chiqarib, yelkalarni pastga tashlang."
                    : "Поднимите плечи к ушам, напрягите на 5 секунд, затем с глубоким выдохом резко опустите их."}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800">
                <span className="text-xs font-bold text-[#174668] dark:text-sky-400 block mb-1">2. Qo'l panjalari</span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'uz'
                    ? "Ikkala qo'l panjangizni musht qilib qattiq siqing (5 soniya). Barmoqlaringizdagi zo'riqishni his qiling va so'ng butunlay ochib bo'shashtiring."
                    : "Сожмите кулаки с усилием на 5 секунд, почувствуйте напряжение в кистях, затем плавно раскройте ладони."}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800">
                <span className="text-xs font-bold text-[#174668] dark:text-sky-400 block mb-1">3. Yuz va jag'</span>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {language === 'uz'
                    ? "Ko'zlaringizni qising, jag' va tishlarni ehtiyotkorlik bilan siqing (5 soniya). Sekin nafas chiqarib, barcha yuz mushaklarini erkin qoldiring."
                    : "Зажмурьтесь, слегка сожмите челюсти на 5 секунд. Медленно выдохните и расслабьте все лицо."}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
