/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  X, 
  LifeBuoy, 
  Wind, 
  Droplets, 
  Eye, 
  PhoneCall, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';
import { Language } from '../types';
import { playCalmChime } from '../utils/sound';

interface PanicModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onGoToGrounding: () => void;
}

export const PanicModal: React.FC<PanicModalProps> = ({
  isOpen,
  onClose,
  language,
  onGoToGrounding
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [breathCount, setBreathCount] = useState(4);
  const [breathPhase, setBreathPhase] = useState<'in' | 'out'>('in');

  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      return;
    }

    // Gentle chime to soothe upon opening
    playCalmChime(432, 2.0);

    // Simple 3s in / 6s out breath cycle
    let phase: 'in' | 'out' = 'in';
    let count = 3;
    setBreathCount(count);
    setBreathPhase(phase);

    const interval = setInterval(() => {
      count -= 1;
      if (count <= 0) {
        if (phase === 'in') {
          phase = 'out';
          count = 6;
          playCalmChime(360, 2.0);
        } else {
          phase = 'in';
          count = 3;
          playCalmChime(480, 1.5);
        }
        setBreathPhase(phase);
      }
      setBreathCount(count);
    }, 1000);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-xs">
      <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-rose-200 dark:border-rose-900 space-y-6 animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-500 text-white flex items-center justify-center shadow-xs">
              <LifeBuoy className="w-5 h-5 animate-spin" style={{ animationDuration: '8s' }} />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-900 dark:text-white">
                {language === 'uz' ? "SOS · Tezkor xotirjamlik protokoli" : "SOS · Экстренный протокол при панике"}
              </h3>
              <span className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">
                {language === 'uz' ? "Siz xavfsizsiz. Bu holat o'tib ketadi." : "Вы в безопасности. Это временно."}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Big Reassurance Card */}
        <div className="p-4 rounded-2xl bg-rose-50/80 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-xs sm:text-sm text-rose-950 dark:text-rose-200 leading-relaxed font-medium">
          {language === 'uz' ? (
            <p>
              Yurak tez urishi va nafas qisishi — bu tanadagi adrenalin oqimi tufayli yuzaga keladigan vaqtinchalik fiziologik javob. <strong>Bu sog'lig'ingiz uchun xavfli emas.</strong> 5-7 daqiqa ichida tanangiz yana muvozanatga qaytadi.
            </p>
          ) : (
            <p>
              Учащенный пульс и нехватка воздуха — это естественная реакция на резкий выброс адреналина. <strong>Вашему здоровью ничего не угрожает.</strong> Прилив паники физиологически спадает через 5–7 минут.
            </p>
          )}
        </div>

        {/* Visual Rescue Breathing Ring (3s in / 6s out) */}
        <div className="py-6 flex flex-col items-center justify-center bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700">
          <div
            className={`w-36 h-36 rounded-full flex flex-col items-center justify-center text-center border-4 transition-all duration-1000 ${
              breathPhase === 'in'
                ? 'scale-120 border-sky-500 bg-sky-50 dark:bg-sky-950/60'
                : 'scale-95 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60'
            }`}
          >
            <span className="text-xs font-bold text-slate-700 dark:text-slate-200 tracking-wider">
              {breathPhase === 'in'
                ? language === 'uz' ? "NAFAS OLING" : "ВДОХ"
                : language === 'uz' ? "UZUN CHIQARING" : "МЕДЛЕННЫЙ ВЫДОХ"}
            </span>
            <span className="text-2xl font-black text-slate-900 dark:text-white tabular-nums mt-0.5">
              {breathCount}
            </span>
          </div>

          <span className="text-[11px] text-slate-400 mt-4">
            {language === 'uz'
              ? "Lablaringizni naycha qilib, nafasni sekin chiqaring"
              : "Выдыхайте плавно через сложенные губы"}
          </span>
        </div>

        {/* 2 Quick Physical Grounding Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-start gap-2.5 text-xs">
            <Droplets className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
            <div>
              <strong className="block text-slate-900 dark:text-white mb-0.5">
                {language === 'uz' ? "Sovuq suv bilan yuvining" : "Холодная вода"}
              </strong>
              <span className="text-slate-500 dark:text-slate-400">
                {language === 'uz' ? "Yuzga va bilaklarga sovuq suv tegizish pulsni tezda pasaytiradi." : "Умойтесь холодной водой — это снизит частоту пульса."}
              </span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-start gap-2.5 text-xs">
            <Eye className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <strong className="block text-slate-900 dark:text-white mb-0.5">
                {language === 'uz' ? "Polga oyoqni mahkam bosing" : "Опора на стопы"}
              </strong>
              <span className="text-slate-500 dark:text-slate-400">
                {language === 'uz' ? "Oyoqlaringiz ostidagi zamin mustahkamligini his qiling." : "Почувствуйте твердую поверхность под ступнями."}
              </span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToGrounding();
            }}
            className="w-full sm:w-auto flex-1 py-2.5 px-4 rounded-xl bg-[#174668] hover:bg-[#123650] text-white text-xs font-bold transition-colors shadow-xs flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>
              {language === 'uz' ? "5-4-3-2-1 zaminlash mashqini ochish" : "Открыть технику 5-4-3-2-1"}
            </span>
          </button>

          <a
            href="tel:103"
            className="w-full sm:w-auto py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors shadow-xs flex items-center justify-center gap-2"
          >
            <PhoneCall className="w-4 h-4" />
            <span>{language === 'uz' ? "Shoshilinch qo'ng'iroq (103)" : "Экстренный вызов (103)"}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
