/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Language, 
  ThemeMode,
  SectionType, 
  AssessmentResultRecord, 
  PsychologistRequest, 
  MicroStepItem, 
  MoodLogEntry,
  UserProfile
} from './types';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { HomeSection } from './components/HomeSection';
import { AssessmentSection } from './components/AssessmentSection';
import { SelfHelpSection } from './components/SelfHelpSection';
import { RequestSection } from './components/RequestSection';
import { MyRequestsSection } from './components/MyRequestsSection';
import { SpecialistPortal } from './components/SpecialistPortal';
import { SoundscapesSection } from './components/SoundscapesSection';
import { ArticlesSection } from './components/ArticlesSection';
import { PrivacySection } from './components/PrivacySection';
import { EmergencyModal } from './components/EmergencyModal';
import { PanicModal } from './components/PanicModal';
import { AuthModal } from './components/AuthModal';
import { QuickExitOverlay } from './components/QuickExitOverlay';
import { Footer } from './components/Footer';
import { soundscape } from './utils/sound';

const STORAGE_KEYS = {
  LANG: 'ss_language',
  THEME: 'ss_theme',
  USER: 'ss_current_user',
  TESTS: 'ss_assessment_results',
  REQUESTS: 'ss_psychologist_requests',
  STEPS: 'ss_micro_steps',
  MOODS: 'ss_mood_logs'
};

export default function App() {
  // 1. Language state
  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANG);
      return saved === 'ru' ? 'ru' : 'uz';
    } catch {
      return 'uz';
    }
  });

  // 2. Theme mode (Light / Dark)
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      if (saved === 'dark' || saved === 'light') return saved;
      if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        return 'dark';
      }
    } catch {}
    return 'light';
  });

  // 3. User Authentication & Profile
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // 4. Active Section
  const [currentSection, setCurrentSection] = useState<SectionType>('home');

  // 5. Modals and Overlays
  const [isEmergencyModalOpen, setIsEmergencyModalOpen] = useState(false);
  const [isPanicModalOpen, setIsPanicModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isQuickExitActive, setIsQuickExitActive] = useState(false);

  // 6. Soundscape active check
  const [isSoundActive, setIsSoundActive] = useState(false);

  // Poll sound status periodically to reflect in header
  useEffect(() => {
    const interval = setInterval(() => {
      const status = soundscape.getStatus();
      setIsSoundActive(status.isPlaying);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Theme synchronization effect on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {}
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // 7. Saved Assessment Results
  const [savedResults, setSavedResults] = useState<AssessmentResultRecord[]>(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.TESTS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  // 8. Transferable assessment result to request form
  const [pendingAssessmentForRequest, setPendingAssessmentForRequest] = useState<AssessmentResultRecord | null>(null);

  // 9. Micro Steps
  const [microSteps, setMicroSteps] = useState<MicroStepItem[]>(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.STEPS);
      if (data) return JSON.parse(data);
    } catch {}
    return [
      {
        id: 'STEP-1',
        text: "10 daqiqa toza havoda sayr qilish",
        completed: false,
        createdAt: new Date().toISOString()
      },
      {
        id: 'STEP-2',
        text: "Bir piyola iliq ko'k choy ichish",
        completed: false,
        createdAt: new Date().toISOString()
      }
    ];
  });

  // 10. Mood Logs
  const [moodLogs, setMoodLogs] = useState<MoodLogEntry[]>(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MOODS);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  });

  // 11. Psychologist Requests
  const [requests, setRequests] = useState<PsychologistRequest[]>(() => {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.REQUESTS);
      if (data) return JSON.parse(data);
    } catch {}
    return [
      {
        id: 'SS-2026-1042',
        typeUz: "Individual suhbat so'rash",
        typeRu: "Индивидуальная консультация",
        contactMethodUz: "Platforma ichidagi xavfsiz xabar",
        contactMethodRu: "Внутри платформы по коду (анонимно)",
        message: "Assalomu alaykum. Oxirgi paytlarda o'qishdagi yuklama tufayli kuchli charchoq va diqqatni jamlash qiyinligi sezilmoqda. Tinchlanish uchun nimalar qilishni maslahat berasiz?",
        preferredTime: "Kunduzi (12:00 - 18:00)",
        urgency: 'medium',
        createdAt: "3-dekabr, 2026, 14:30",
        status: 'replied',
        replies: [
          {
            id: 'REP-DEMO-1',
            sender: 'psychologist',
            senderNameUz: "Navbatchi mutaxassis (Dr. Malika Sh.)",
            senderNameRu: "Дежурный психолог (Др. Малика Ш.)",
            textUz: "Salom! Murojaatingiz uchun tashakkur. O'qishdagi yuklama davrida bunday charchoq — tanangizning dam olishga chaqiruvchi tabiiy belgisidir. Avvalambor, uyqu tartibiga e'tibor qarating va o'zingizga haddan tashqari qattiq talab qo'ymang. Platformadagi «Sekin nafas» va «Kichik qadam» mashqlarini kuniga 2 mahal qo'llashni boshlashingizni tavsiya qilaman. Savollaringiz bo'lsa, bu yerda davom ettirishingiz mumkin.",
            textRu: "Здравствуйте! Спасибо за доверие. В периоды интенсивной учебы усталость — это естественный сигнал тела о необходимости паузы. Рекомендуем начать с бережного отношения к себе и дыхательных практик из раздела самопомощи. Если хотите обсудить детальнее, напишите продолжение здесь.",
            timestamp: "14:45"
          }
        ]
      }
    ];
  });

  // Persistence effects
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.LANG, language);
    } catch {}
  }, [language]);

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(currentUser));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER);
      }
    } catch {}
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.TESTS, JSON.stringify(savedResults));
    } catch {}
  }, [savedResults]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.STEPS, JSON.stringify(microSteps));
    } catch {}
  }, [microSteps]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.MOODS, JSON.stringify(moodLogs));
    } catch {}
  }, [moodLogs]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.REQUESTS, JSON.stringify(requests));
    } catch {}
  }, [requests]);

  // Handlers
  const handleSaveAssessmentResult = (result: AssessmentResultRecord) => {
    setSavedResults((prev) => [result, ...prev]);
  };

  const handleAttachAssessmentToRequest = (result: AssessmentResultRecord) => {
    setPendingAssessmentForRequest(result);
    setCurrentSection('request');
  };

  const handleAddMicroStep = (text: string) => {
    const newItem: MicroStepItem = {
      id: 'STEP-' + Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setMicroSteps((prev) => [newItem, ...prev]);
  };

  const handleToggleMicroStep = (id: string) => {
    setMicroSteps((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleDeleteMicroStep = (id: string) => {
    setMicroSteps((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddMoodLog = (entry: Omit<MoodLogEntry, 'id' | 'date'>) => {
    const newLog: MoodLogEntry = {
      id: 'MOOD-' + Date.now(),
      ...entry,
      date: new Date().toLocaleDateString(language === 'uz' ? 'uz-UZ' : 'ru-RU', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
      })
    };
    setMoodLogs((prev) => [newLog, ...prev]);
  };

  const handleSubmitRequest = (newRequest: PsychologistRequest) => {
    setRequests((prev) => [newRequest, ...prev]);
    setPendingAssessmentForRequest(null);
  };

  const handleAddReply = (requestId: string, replyText: string) => {
    const newReply = {
      id: 'REP-' + Date.now(),
      sender: 'user' as const,
      senderNameUz: currentUser?.name || (language === 'uz' ? "Siz" : "Вы"),
      senderNameRu: currentUser?.name || (language === 'uz' ? "Siz" : "Вы"),
      textUz: replyText,
      textRu: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setRequests((prev) =>
      prev.map((req) => {
        if (req.id === requestId) {
          return {
            ...req,
            replies: [...req.replies, newReply]
          };
        }
        return req;
      })
    );
  };

  const handleSendSpecialistReply = (requestId: string, replyText: string) => {
    const specialistName = currentUser?.name || "Navbatchi psixolog";
    const newReply = {
      id: 'REP-' + Date.now(),
      sender: 'psychologist' as const,
      senderNameUz: specialistName,
      senderNameRu: specialistName,
      textUz: replyText,
      textRu: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setRequests((prev) =>
      prev.map((req) => {
        if (req.id === requestId) {
          return {
            ...req,
            status: 'replied',
            replies: [...req.replies, newReply]
          };
        }
        return req;
      })
    );
  };

  const handleUpdateTicketStatus = (requestId: string, status: 'pending' | 'in_review' | 'replied') => {
    setRequests((prev) =>
      prev.map((req) => (req.id === requestId ? { ...req, status } : req))
    );
  };

  const handleClearAllData = () => {
    setSavedResults([]);
    setMicroSteps([]);
    setMoodLogs([]);
    setRequests([]);
    setPendingAssessmentForRequest(null);
    setCurrentUser(null);
    try {
      localStorage.removeItem(STORAGE_KEYS.TESTS);
      localStorage.removeItem(STORAGE_KEYS.REQUESTS);
      localStorage.removeItem(STORAGE_KEYS.STEPS);
      localStorage.removeItem(STORAGE_KEYS.MOODS);
      localStorage.removeItem(STORAGE_KEYS.USER);
    } catch {}
  };

  const handleQuickMoodCheck = (moodName: string) => {
    handleAddMoodLog({
      emoji: '🌿',
      moodUz: moodName,
      moodRu: moodName,
      intensity: 6,
      note: language === 'uz' ? "Bosh sahifadagi tezkor belgilash" : "Быстрая отметка на главной"
    });
    setCurrentSection('self_help');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f2f6f9] dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors">
      {/* Camouflage Quick Exit */}
      <QuickExitOverlay
        isOpen={isQuickExitActive}
        onReturn={() => setIsQuickExitActive(false)}
        language={language}
      />

      {/* Emergency Crisis Modal */}
      <EmergencyModal
        isOpen={isEmergencyModalOpen}
        onClose={() => setIsEmergencyModalOpen(false)}
        language={language}
        onGoToBreathing={() => {
          setCurrentSection('self_help');
        }}
      />

      {/* Acute Panic Attack SOS Modal */}
      <PanicModal
        isOpen={isPanicModalOpen}
        onClose={() => setIsPanicModalOpen(false)}
        language={language}
        onGoToGrounding={() => {
          setCurrentSection('self_help');
        }}
      />

      {/* Login & Registration Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        language={language}
        currentUser={currentUser}
        onLogin={(user) => {
          setCurrentUser(user);
          if (user.role === 'specialist') {
            setCurrentSection('specialist_portal');
          }
        }}
        onLogout={() => setCurrentUser(null)}
      />

      {/* Header */}
      <Header
        language={language}
        onLanguageChange={setLanguage}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onEmergencyClick={() => setIsEmergencyModalOpen(true)}
        onPanicClick={() => setIsPanicModalOpen(true)}
        onQuickExit={() => setIsQuickExitActive(true)}
        currentUser={currentUser}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        isSoundActive={isSoundActive}
        onGoToSoundscapes={() => setCurrentSection('soundscapes')}
      />

      {/* Main Body */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8">
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Sidebar */}
          <Sidebar
            currentSection={currentSection}
            onSelectSection={setCurrentSection}
            language={language}
            onEmergencyClick={() => setIsEmergencyModalOpen(true)}
            requestCount={requests.length}
            testCount={savedResults.length}
            currentUser={currentUser}
          />

          {/* Main Stage */}
          <div className="flex-1 w-full min-w-0">
            {currentSection === 'home' && (
              <HomeSection
                language={language}
                onNavigate={setCurrentSection}
                onQuickMoodCheck={handleQuickMoodCheck}
              />
            )}

            {currentSection === 'assessment' && (
              <AssessmentSection
                language={language}
                onAttachToRequest={handleAttachAssessmentToRequest}
                onGoToSelfHelp={() => setCurrentSection('self_help')}
                savedResults={savedResults}
                onSaveResult={handleSaveAssessmentResult}
              />
            )}

            {currentSection === 'self_help' && (
              <SelfHelpSection
                language={language}
                microSteps={microSteps}
                onAddMicroStep={handleAddMicroStep}
                onToggleMicroStep={handleToggleMicroStep}
                onDeleteMicroStep={handleDeleteMicroStep}
                moodLogs={moodLogs}
                onAddMoodLog={handleAddMoodLog}
              />
            )}

            {currentSection === 'soundscapes' && (
              <SoundscapesSection language={language} />
            )}

            {currentSection === 'articles' && (
              <ArticlesSection language={language} />
            )}

            {currentSection === 'request' && (
              <RequestSection
                language={language}
                pendingAttachedAssessment={pendingAssessmentForRequest}
                onClearAttachedAssessment={() => setPendingAssessmentForRequest(null)}
                onSubmitRequest={handleSubmitRequest}
                onGoToMyRequests={() => setCurrentSection('my_requests')}
              />
            )}

            {currentSection === 'my_requests' && (
              <MyRequestsSection
                language={language}
                requests={requests}
                onAddReply={handleAddReply}
                onGoToNewRequest={() => setCurrentSection('request')}
              />
            )}

            {currentSection === 'specialist_portal' && currentUser && (
              <SpecialistPortal
                language={language}
                requests={requests}
                currentUser={currentUser}
                onSendSpecialistReply={handleSendSpecialistReply}
                onUpdateStatus={handleUpdateTicketStatus}
              />
            )}

            {currentSection === 'privacy' && (
              <PrivacySection
                language={language}
                onClearAllData={handleClearAllData}
              />
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <Footer language={language} onNavigate={setCurrentSection} />
    </div>
  );
}
