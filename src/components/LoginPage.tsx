import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { signInWithPopup } from 'firebase/auth';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react';
import type { UserSession } from '../types';
import { BrandCrest } from './BrandLogo';
import { auth, googleProvider } from '../lib/firebase';

const ACCOUNTS_KEY = 'ubaid_cricket_accounts_v1';

interface StoredAccount {
  id: string;
  name: string;
  email: string;
  phone?: string;
  passwordHash: string;
  createdAt: string;
}

function hashDemoSecret(secret: string): string {
  let h1 = 0xdeadbeef ^ secret.length;
  let h2 = 0x41c6ce57 ^ secret.length;
  for (let i = 0; i < secret.length; i += 1) {
    const ch = secret.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${(h2 >>> 0).toString(16).padStart(8, '0')}${(h1 >>> 0).toString(16).padStart(8, '0')}`;
}

function readAccounts(): StoredAccount[] {
  try {
    const raw = window.localStorage.getItem(ACCOUNTS_KEY);
    return raw ? (JSON.parse(raw) as StoredAccount[]) : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts: StoredAccount[]) {
  try {
    window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts));
  } catch {
    // Ignore storage quota issues
  }
}

interface LoginPageProps {
  onLoginSuccess: (session: UserSession) => void;
}

/**
 * Standalone Login / Sign Up screen shown strictly before entering the store.
 * Completely separate from the main storefront welcome page.
 */
export const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess }) => {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setError('');
    setGoogleLoading(true);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const fbUser = cred.user;
      onLoginSuccess({
        id: fbUser.uid,
        name: fbUser.displayName || fbUser.email?.split('@')[0] || 'Player',
        email: fbUser.email || '',
        phone: fbUser.phoneNumber || undefined,
        isGuest: false,
        createdAt: fbUser.metadata.creationTime || new Date().toISOString(),
      });
    } catch (err) {
      const message =
        err instanceof Error && err.message.includes('popup-closed')
          ? 'Google sign-in popup was closed. Please try again.'
          : err instanceof Error && err.message.includes('popup-blocked')
          ? 'Popup blocked by browser. Allow popups or continue as guest.'
          : 'Could not complete Google sign-in. Please try again or continue as guest.';
      setError(message);
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleModeSwitch = (nextMode: 'login' | 'signup') => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !normalizedEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    const accounts = readAccounts();

    if (mode === 'signup') {
      const cleanName = name.trim();
      if (cleanName.length < 2) {
        setError('Please enter your full name.');
        return;
      }
      if (accounts.some((acc) => acc.email === normalizedEmail)) {
        setError('An account with this email already exists. Please sign in.');
        return;
      }

      const newAccount: StoredAccount = {
        id: `usr_${Date.now()}`,
        name: cleanName,
        email: normalizedEmail,
        phone: phone.trim() || undefined,
        passwordHash: hashDemoSecret(`${normalizedEmail}:${password}`),
        createdAt: new Date().toISOString(),
      };
      saveAccounts([newAccount, ...accounts]);

      onLoginSuccess({
        id: newAccount.id,
        name: newAccount.name,
        email: newAccount.email,
        phone: newAccount.phone,
        createdAt: newAccount.createdAt,
      });
      return;
    }

    const existing = accounts.find((acc) => acc.email === normalizedEmail);
    if (!existing) {
      setError('No account found for this email. Switch to Create Account to sign up.');
      return;
    }
    if (existing.passwordHash !== hashDemoSecret(`${normalizedEmail}:${password}`)) {
      setError('Incorrect password. Please try again.');
      return;
    }

    onLoginSuccess({
      id: existing.id,
      name: existing.name,
      email: existing.email,
      phone: existing.phone,
      createdAt: existing.createdAt,
    });
  };

  const handleGuestContinue = () => {
    onLoginSuccess({
      id: 'guest',
      name: 'Guest Player',
      email: 'guest@ubaidcricket.local',
      isGuest: true,
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-10 relative overflow-hidden bg-[#0B0B0D]"
      style={{
        background:
          'radial-gradient(circle at 20% 18%, rgba(200,16,46,0.42) 0%, #16070a 40%, #0b0b0d 72%, #050506 100%)',
      }}
    >
      {/* Ambient crimson & golden glow highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full blur-3xl ambient-orb"
        style={{ background: 'radial-gradient(circle, rgba(200,16,46,0.45) 0%, transparent 70%)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 w-[440px] h-[440px] rounded-full blur-3xl ambient-orb-delayed"
        style={{ background: 'radial-gradient(circle, rgba(234,179,8,0.34) 0%, transparent 70%)' }}
      />
      {/* Subtle golden pitch grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #EAB308 1px, transparent 1px), linear-gradient(to bottom, #C8102E 1px, transparent 1px)',
          backgroundSize: '88px 88px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-[440px]"
      >
        {/* Minimal Centered Crest (separate from storefront welcome page) */}
        <div className="flex flex-col items-center text-center mb-6">
          <BrandCrest className="w-14 h-14 drop-shadow-[0_10px_28px_rgba(200,16,46,0.45)]" />
          <p className="mt-3 text-[11px] font-bold tracking-[0.28em] text-[#EAB308] uppercase">
            Player Login
          </p>
        </div>

        {/* Crisp Centered Auth Card */}
        <div className="bg-[#FDFCF9] text-[#0B0B0D] rounded-xl shadow-[0_28px_72px_-16px_rgba(0,0,0,0.85)] border border-[#EAB308]/45 overflow-hidden">
          <div
            aria-hidden="true"
            className="h-1.5 w-full gold-accent-flow"
          />

          <div className="p-6 sm:p-8">
            <div className="text-center mb-5">
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#0B0B0D]">
                {mode === 'login' ? 'Sign In' : 'Create Account'}
              </h1>
              <p className="text-sm text-zinc-600 mt-1">
                Sign in with Google for online cloud sync across devices.
              </p>
            </div>

            {/* Primary Real Firebase Google Sign-In */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={googleLoading}
              className="w-full h-12 rounded-md bg-white hover:bg-zinc-50 text-[#0B0B0D] border-2 border-[#0B0B0D] font-bold text-sm tracking-wide inline-flex items-center justify-center gap-2.5 transition-all cursor-pointer disabled:opacity-60 mb-5 shadow-xs"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#EA4335"
                  d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.9 9.1-9.3 0-.6-.1-1.1-.1-1.6H12z"
                />
              </svg>
              {googleLoading ? 'Connecting to Google...' : 'Continue with Google (Cloud Sync)'}
            </button>

            <div className="mb-5 flex items-center gap-3">
              <span className="flex-1 h-px bg-[#DDD6C6]" />
              <span className="text-[10px] font-bold tracking-widest text-zinc-400 uppercase">
                Or Local Account
              </span>
              <span className="flex-1 h-px bg-[#DDD6C6]" />
            </div>

            {/* Mode Switcher */}
            <div className="grid grid-cols-2 p-1 rounded-lg bg-zinc-100 mb-6">
              <button
                type="button"
                onClick={() => handleModeSwitch('login')}
                className={`h-10 rounded-md text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  mode === 'login'
                    ? 'bg-[#0B0B0D] text-[#EAB308] shadow-sm'
                    : 'text-zinc-600 hover:text-[#0B0B0D]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch('signup')}
                className={`h-10 rounded-md text-xs font-bold tracking-wider uppercase transition-all cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-[#C8102E] text-white shadow-sm'
                    : 'text-zinc-600 hover:text-[#0B0B0D]'
                }`}
              >
                Create Account
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="login-name"
                    className="block text-xs font-bold tracking-wide text-[#0D241B] uppercase mb-1.5"
                  >
                    Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      required
                      autoComplete="name"
                      className="w-full h-11 pl-10 pr-3.5 rounded-md border border-[#CFC8B6] bg-white text-sm text-[#0B0B0D] placeholder:text-zinc-400 focus:outline-none focus:border-[#0D241B] transition-colors"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="login-email"
                  className="block text-xs font-bold tracking-wide text-[#0D241B] uppercase mb-1.5"
                >
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    className="w-full h-11 pl-10 pr-3.5 rounded-md border border-[#CFC8B6] bg-white text-sm text-[#0B0B0D] placeholder:text-zinc-400 focus:outline-none focus:border-[#0D241B] transition-colors"
                  />
                </div>
              </div>

              {mode === 'signup' && (
                <div>
                  <label
                    htmlFor="login-phone"
                    className="block text-xs font-bold tracking-wide text-[#0D241B] uppercase mb-1.5"
                  >
                    Phone Number <span className="text-zinc-400 font-normal">(Optional)</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="login-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+92 3XX XXXXXXX"
                      autoComplete="tel"
                      className="w-full h-11 pl-10 pr-3.5 rounded-md border border-[#CFC8B6] bg-white text-sm text-[#0B0B0D] placeholder:text-zinc-400 focus:outline-none focus:border-[#0D241B] transition-colors"
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="login-password"
                  className="block text-xs font-bold tracking-wide text-[#0D241B] uppercase mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={mode === 'signup' ? 'Min 6 characters' : 'Enter your password'}
                    required
                    autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
                    className="w-full h-11 pl-10 pr-11 rounded-md border border-[#CFC8B6] bg-white text-sm text-[#0B0B0D] placeholder:text-zinc-400 focus:outline-none focus:border-[#0D241B] transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute right-0 top-0 h-11 w-11 flex items-center justify-center text-zinc-500 hover:text-[#0D241B] cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="text-xs font-semibold text-[#C8102E] bg-[#C8102E]/8 border border-[#C8102E]/25 rounded-md px-3 py-2.5"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full h-12 rounded-md bg-[#C8102E] hover:bg-[#E01A38] text-white font-bold text-sm tracking-wider inline-flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 shadow-[0_10px_24px_-8px_rgba(200,16,46,0.55)] cursor-pointer"
              >
                {mode === 'login' ? 'LOGIN' : 'REGISTER & ENTER'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <span className="flex-1 h-px bg-[#DDD6C6]" />
              <span className="text-[11px] font-bold tracking-widest text-zinc-400 uppercase">
                OR
              </span>
              <span className="flex-1 h-px bg-[#DDD6C6]" />
            </div>

            <button
              type="button"
              onClick={handleGuestContinue}
              className="w-full h-11 rounded-md bg-[#0D241B] hover:bg-[#163D2D] text-[#EAB308] font-bold text-xs tracking-wider uppercase transition-colors cursor-pointer"
            >
              Continue as Guest
            </button>

            <p className="text-[11px] text-zinc-500 text-center mt-4">
              Local demo login — saved only in your browser on this device.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
