/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Headphones, 
  Play, 
  Square, 
  Volume2, 
  VolumeX, 
  Clock, 
  CloudRain, 
  Waves, 
  Wind, 
  Radio
} from 'lucide-react';
import { Language } from '../types';
import { soundscape } from '../utils/sound';

interface SoundscapesSectionProps {
  language: Language;
}

export const SoundscapesSection: React.FC<SoundscapesSectionProps> = ({ language }) => {
  const [activeSound, setActiveSound] = useState<'rain' | 'waves' | 'breeze' | 'whitenoise' | null>(null);
  const [volume, setVolume] = useState(0.4);
  const [timerMinutes, setTimerMinutes] = useState<number | null>(null);
  const [timeLeftSec, setTimeLeftSec] = useState<number | null>(null);

  const sounds = [
    {
      id: 'rain' as const,
      icon: <CloudRain className="w-6 h-6" />,
      titleUz: "Mayin yomg'ir sadosi",
      titleRu: "Шум теплого дождя",
      descUz: "Derazaga urilayotgan sokin tomchilar ovozi. Asab tizimini tinchlantiradi va uyquga yordam beradi.",
      descRu: "Мягкие звуки капель дождя. Снимают тревогу и настраивают на спокойный сон."
    },
    {
      id: 'waves' as const,
      icon: <Waves className="w-6 h-6" />,
      titleUz: "Dengiz to'lqinlari",
      titleRu: "Морской прибой",
      descUz: "Sohilga urilayotgan ritmik to'lqinlar nafasi. Nafasni to'lqin sur'atiga moslash oson.",
      descRu: "Ритмичный шум прибрежных волн для синхронизации дыхания и снятия напряжения."
    },
    {
      id: 'breeze' as const,
      icon: <Wind className="w-6 h-6" />,
      titleUz: "O'rmon va mayin shabada",
      titleRu: "Лесной бриз",
      descUz: "Daraxt barglarining mayin shitirlashi va toza havo hissi.",
      descRu: "Шелест листвы и легкий шепот ветра для глубокой концентрации."
    },
    {
      id: 'whitenoise' as const,
      icon: <Radio className="w-6 h-6" />,
      titleUz: "Oq va pushti shovqin",
      titleRu: "Белый/розовый шум",
      descUz: "Tashqi shovqinlarni (gap-so'z, shahar shovqini) to'suvchi bir maromdagi fon.",
      descRu: "Мягкий монотонный фон, блокирующий внешние раздражители для работы или засыпания."
    }
  ];

  const handleToggleSound = (id: 'rain' | 'waves' | 'breeze' | 'whitenoise') => {
    if (activeSound === id) {
      soundscape.stop();
      setActiveSound(null);
      setTimeLeftSec(null);
    } else {
      soundscape.start(id, volume);
      setActiveSound(id);
      if (timerMinutes) {
        setTimeLeftSec(timerMinutes * 60);
      }
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    soundscape.setVolume(newVol);
  };

  const handleSetTimer = (minutes: number) => {
    if (timerMinutes === minutes) {
      setTimerMinutes(null);
      setTimeLeftSec(null);
    } else {
      setTimerMinutes(minutes);
      if (activeSound) {
        setTimeLeftSec(minutes * 60);
      }
    }
  };

  useEffect(() => {
    if (!activeSound || !timeLeftSec) return;

    const interval = setInterval(() => {
      setTimeLeftSec((prev) => {
        if (!prev || prev <= 1) {
          soundscape.stop();
          setActiveSound(null);
          return null;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeSound, timeLeftSec]);

  // Clean up on unmount
  useEffect(() => {
    return () => {
      soundscape.stop();
    };
  }, []);

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
              <Headphones className="w-5 h-5 text-[#174668] dark:text-sky-400" />
              <span>
                {language === 'uz' ? "Ovozli muhit va meditatsiya fonlari" : "Звуковые медитации и фоны"}
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {language === 'uz'
                ? "Tinchlanish, kitob o'qish yoki uxlash uchun brauzeringizda jonli sintezlanadigan tinchlantiruvchi tabiat sadolari."
                : "Успокаивающие звуки природы, генерируемые напрямую в браузере для снятия тревоги, чтения или сна."}
            </p>
          </div>

          {/* Active status */}
          {activeSound && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-xs font-semibold text-[#174668] dark:text-sky-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                {language === 'uz' ? "Ijro etilmoqda" : "Воспроизведение"}
                {timeLeftSec ? ` (${formatTimer(timeLeftSec)})` : ''}
              </span>
            </div>
          )}
        </div>

        {/* Master Control Bar: Volume & Sleep Timer */}
        <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Volume slider */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => handleVolumeChange(volume > 0 ? 0 : 0.4)}
              className="text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            >
              {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 min-w-[70px]">
              {language === 'uz' ? "Ovoz kuchi:" : "Громкость:"} {Math.round(volume * 100)}%
            </span>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
              className="w-32 accent-[#174668] cursor-pointer"
            />
          </div>

          {/* Sleep Timer */}
          <div className="flex items-center gap-2 text-xs">
            <Clock className="w-4 h-4 text-slate-400" />
            <span className="font-semibold text-slate-600 dark:text-slate-400">
              {language === 'uz' ? "Avto-o'chish taymeri:" : "Таймер сна:"}
            </span>
            <div className="flex items-center gap-1">
              {[10, 20, 30, 45].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => handleSetTimer(mins)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${
                    timerMinutes === mins
                      ? 'bg-[#174668] text-white'
                      : 'bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {mins} {language === 'uz' ? "daq" : "мин"}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4 Soundscapes Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sounds.map((sound) => {
            const isPlaying = activeSound === sound.id;
            return (
              <div
                key={sound.id}
                className={`p-5 rounded-xl border transition-all ${
                  isPlaying
                    ? 'border-[#174668] dark:border-sky-500 bg-sky-50/50 dark:bg-sky-950/30 ring-1 ring-[#174668] dark:ring-sky-500'
                    : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                        isPlaying
                          ? 'bg-[#174668] text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {sound.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                        {language === 'uz' ? sound.titleUz : sound.titleRu}
                      </h3>
                      <span className="text-[11px] text-slate-400">
                        {isPlaying ? (language === 'uz' ? "Hozir yangramoqda" : "Сейчас звучит") : (language === 'uz' ? "Tabiiy fon" : "Атмосферный фон")}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleSound(sound.id)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors shadow-xs ${
                      isPlaying
                        ? 'bg-rose-600 hover:bg-rose-700 text-white'
                        : 'bg-[#174668] hover:bg-[#123650] text-white'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <Square className="w-3.5 h-3.5 fill-current" />
                        <span>{language === 'uz' ? "To'xtatish" : "Стоп"}</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>{language === 'uz' ? "Tinglash" : "Слушать"}</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {language === 'uz' ? sound.descUz : sound.descRu}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
