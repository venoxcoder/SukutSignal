/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  X, 
  User, 
  Lock, 
  Mail, 
  Shield, 
  Eye, 
  EyeOff, 
  KeyRound, 
  CheckCircle2, 
  LogIn, 
  UserPlus,
  Stethoscope
} from 'lucide-react';
import { Language, UserProfile, UserRole } from '../types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  currentUser: UserProfile | null;
  onLogin: (user: UserProfile) => void;
  onLogout: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  language,
  currentUser,
  onLogin,
  onLogout
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pinCode, setPinCode] = useState('');
  const [role, setRole] = useState<UserRole>('user');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!username.trim()) {
      setErrorMsg(language === 'uz' ? "Foydalanuvchi nomini kiriting" : "Введите имя пользователя");
      return;
    }
    if (password.length < 4) {
      setErrorMsg(language === 'uz' ? "Parol kamida 4 belgidan iborat bo'lishi kerak" : "Пароль должен содержать от 4 символов");
      return;
    }

    const newUser: UserProfile = {
      id: 'USR-' + Date.now(),
      username: username.trim(),
      email: email.trim() || `${username.trim().toLowerCase()}@anon.uz`,
      name: username.trim(),
      role,
      avatarColor: role === 'specialist' ? '#0d9488' : '#174668',
      pinCode: pinCode.trim() || undefined,
      createdAt: new Date().toLocaleDateString()
    };

    onLogin(newUser);
    onClose();
  };

  const handleDemoLogin = (demoRole: UserRole) => {
    if (demoRole === 'specialist') {
      onLogin({
        id: 'SPEC-101',
        username: 'dr_malika',
        email: 'malika.sh@sukutsignali.uz',
        name: 'Dr. Malika Sh. (Navbatchi psixolog)',
        role: 'specialist',
        avatarColor: '#0d9488',
        pinCode: '1234',
        createdAt: '2026-01-15'
      });
    } else {
      onLogin({
        id: 'USR-202',
        username: 'jasur_k',
        email: 'jasur@student.uz',
        name: 'Jasur Karimiy',
        role: 'user',
        avatarColor: '#174668',
        pinCode: '0000',
        createdAt: '2026-11-20'
      });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-white dark:bg-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-5 animate-in fade-in duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#174668] dark:bg-sky-950 flex items-center justify-center text-white">
              <Shield className="w-4 h-4 text-sky-300" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                {currentUser
                  ? language === 'uz' ? "Mening profilim" : "Мой профиль"
                  : mode === 'login'
                  ? language === 'uz' ? "Tizimga kirish" : "Вход в систему"
                  : language === 'uz' ? "Ro'yxatdan o'tish" : "Регистрация"}
              </h3>
              <span className="text-[11px] text-slate-400">
                {language === 'uz' ? "Maxfiy va himoyalangan kabinet" : "Защищенный личный кабинет"}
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

        {/* If already logged in */}
        {currentUser ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm"
                style={{ backgroundColor: currentUser.avatarColor }}
              >
                {currentUser.name.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white truncate">
                    {currentUser.name}
                  </h4>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    currentUser.role === 'specialist'
                      ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-300'
                      : 'bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300'
                  }`}>
                    {currentUser.role === 'specialist'
                      ? language === 'uz' ? "Psixolog" : "Психолог"
                      : language === 'uz' ? "Foydalanuvchi" : "Пользователь"}
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  {currentUser.email}
                </p>
                <span className="text-[10px] text-slate-400">
                  {language === 'uz' ? "A'zo bo'lingan sana: " : "Зарегистрирован: "}
                  {currentUser.createdAt}
                </span>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-900 dark:text-emerald-200 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                {language === 'uz'
                  ? "Sessiya xavfsiz holatda. Barcha testlar va murojaatlar profilingizga biriktirilgan."
                  : "Сессия активна. Данные синхронизированы с вашим профилем."}
              </span>
            </div>

            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="px-4 py-2 rounded-lg border border-rose-300 dark:border-rose-800 text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-xs font-semibold"
              >
                {language === 'uz' ? "Profildan chiqish" : "Выйти из профиля"}
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-[#174668] text-white text-xs font-semibold"
              >
                {language === 'uz' ? "Yopish" : "Закрыть"}
              </button>
            </div>
          </div>
        ) : (
          /* Login / Register Form */
          <div className="space-y-4">
            {/* Mode switch */}
            <div className="grid grid-cols-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
              <button
                type="button"
                onClick={() => { setMode('login'); setErrorMsg(''); }}
                className={`py-1.5 text-xs font-semibold rounded-md transition-all ${
                  mode === 'login'
                    ? 'bg-white dark:bg-slate-900 text-[#174668] dark:text-sky-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {language === 'uz' ? "Kirish" : "Вход"}
              </button>
              <button
                type="button"
                onClick={() => { setMode('register'); setErrorMsg(''); }}
                className={`py-1.5 text-xs font-semibold rounded-md transition-all ${
                  mode === 'register'
                    ? 'bg-white dark:bg-slate-900 text-[#174668] dark:text-sky-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {language === 'uz' ? "Yangi hisob" : "Регистрация"}
              </button>
            </div>

            {errorMsg && (
              <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-xs text-rose-700 dark:text-rose-300">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'uz' ? "Foydalanuvchi nomi yoki taxallus:" : "Логин или псевдоним:"}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={language === 'uz' ? "Masalan: nodir_98" : "Например: user_01"}
                    className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
                  />
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {language === 'uz' ? "Elektron pochta (ixtiyoriy):" : "Email (по желанию):"}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="email@example.com"
                      className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  {language === 'uz' ? "Parol:" : "Пароль:"}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-10 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Optional 4-digit PIN for quick locking */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1 flex items-center justify-between">
                  <span>{language === 'uz' ? "Maxfiy 4 xonali PIN-kod (ixtiyoriy):" : "4-значный PIN-код (по желанию):"}</span>
                  <span className="text-[10px] text-slate-400">Tezkor qulflash</span>
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="password"
                    maxLength={4}
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="1234"
                    className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#174668]"
                  />
                </div>
              </div>

              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                    {language === 'uz' ? "Rolni tanlang:" : "Роль учетной записи:"}
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRole('user')}
                      className={`p-2.5 rounded-lg border text-left text-xs transition-all ${
                        role === 'user'
                          ? 'bg-[#174668] text-white border-[#174668]'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <User className="w-4 h-4 mb-1" />
                      <span className="font-bold block">
                        {language === 'uz' ? "Foydalanuvchi" : "Пользователь"}
                      </span>
                      <span className="text-[10px] opacity-80">
                        {language === 'uz' ? "Yordam oluvchi" : "Клиент"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRole('specialist')}
                      className={`p-2.5 rounded-lg border text-left text-xs transition-all ${
                        role === 'specialist'
                          ? 'bg-[#0d9488] text-white border-[#0d9488]'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <Stethoscope className="w-4 h-4 mb-1" />
                      <span className="font-bold block">
                        {language === 'uz' ? "Psixolog" : "Психолог"}
                      </span>
                      <span className="text-[10px] opacity-80">
                        {language === 'uz' ? "Mutaxassis kabineti" : "Специалист"}
                      </span>
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-2.5 rounded-lg bg-[#174668] hover:bg-[#123650] text-white text-xs font-bold transition-colors shadow-xs flex items-center justify-center gap-1.5 mt-2"
              >
                {mode === 'login' ? (
                  <>
                    <LogIn className="w-4 h-4" />
                    <span>{language === 'uz' ? "Tizimga kirish" : "Войти"}</span>
                  </>
                ) : (
                  <>
                    <UserPlus className="w-4 h-4" />
                    <span>{language === 'uz' ? "Hisob yaratish" : "Зарегистрироваться"}</span>
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Login Affordance */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
              <span className="text-[11px] font-bold text-slate-400 block mb-2 text-center">
                {language === 'uz' ? "Bir teginishda demo hisoblar:" : "Быстрый демо-вход:"}
              </span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleDemoLogin('user')}
                  className="py-1.5 px-2.5 rounded-lg bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 text-sky-800 dark:text-sky-300 text-xs font-semibold border border-sky-200 dark:border-sky-800 text-center"
                >
                  👤 {language === 'uz' ? "Foydalanuvchi" : "Пользователь"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin('specialist')}
                  className="py-1.5 px-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 text-emerald-800 dark:text-emerald-300 text-xs font-semibold border border-emerald-200 dark:border-emerald-800 text-center"
                >
                  🩺 {language === 'uz' ? "Psixolog kabineti" : "Кабинет психолога"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
