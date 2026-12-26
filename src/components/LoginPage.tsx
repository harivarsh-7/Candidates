import React, { useState } from 'react';
import { User, Mail, ArrowRight, ShieldCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import { signInCandidate, authenticateDemoUser, AppUser } from '../lib/authService';

interface LoginPageProps {
  onLoginSuccess: (userData: AppUser) => void;
}

export function LoginPage({ onLoginSuccess }: LoginPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Please enter your full name');
      return;
    }
    if (!email.trim()) {
      setError('Please enter your email address');
      return;
    }

    setIsLoading(true);

    try {
      // Direct universal sign-in: anyone can enter with their name & email
      const user = await signInCandidate(name.trim(), email.trim());
      onLoginSuccess(user);
    } catch (err: unknown) {
      console.error('Sign-in error:', err);
      const message = err instanceof Error ? err.message : 'Sign-in failed. Please try again.';
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemoLogin = async () => {
    setError('');
    setName('Alex Morgan');
    setEmail('alex.morgan@devspawn.io');
    setIsLoading(true);
    try {
      const user = await authenticateDemoUser();
      onLoginSuccess(user);
    } catch (err: unknown) {
      console.error('Demo login error:', err);
      onLoginSuccess({
        uid: 'demo-user-alex',
        name: 'Alex Morgan',
        email: 'alex.morgan@devspawn.io',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDFB] flex flex-col justify-center py-12 sm:px-6 lg:px-8 selection:bg-orange-500 selection:text-white font-sans">
      <div className="sm:mx-auto sm:w-full sm:max-w-md text-center px-4">
        {/* DEVspawn Logo Branding */}
        <div className="inline-block mb-2">
          <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            DEV<span className="text-orange-600">spawn</span>
          </div>
        </div>
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mt-2">
          Sign In
        </h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">
          Enter your name and email to access your candidate applications
        </p>
      </div>

      <div className="mt-6 sm:mx-auto sm:w-full sm:max-w-md px-4">
        <div className="bg-white py-7 px-6 sm:px-8 border border-slate-200/90 rounded-2xl shadow-xs">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div
                id="auth-error-message"
                className="p-3.5 rounded-xl bg-red-50/90 border border-red-200 text-red-700 text-xs flex items-center gap-2 animate-fadeIn"
              >
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
                <span className="font-medium">{error}</span>
              </div>
            )}

            {/* Candidate Name */}
            <div>
              <label htmlFor="name-input" className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name
              </label>
              <div className="relative rounded-lg shadow-2xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <User className="h-4 w-4" />
                </div>
                <input
                  id="name-input"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="block w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-slate-900 bg-white placeholder:text-slate-400 transition-all"
                />
              </div>
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="email-input" className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <div className="relative rounded-lg shadow-2xs">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-4 w-4" />
                </div>
                <input
                  id="email-input"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="block w-full pl-9 pr-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 text-slate-900 bg-white placeholder:text-slate-400 transition-all"
                />
              </div>
            </div>

            {/* Portal security badge */}
            <div className="flex items-center justify-between pt-0.5">
              <span className="text-[11px] text-slate-400 font-mono">
                Cloud Firestore
              </span>
              <span className="text-xs text-emerald-600 flex items-center gap-1 font-medium">
                <ShieldCheck className="w-3.5 h-3.5" />
                Instant access
              </span>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                id="login-submit-button"
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 border border-transparent rounded-lg shadow-xs text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors cursor-pointer disabled:opacity-70"
              >
                {isLoading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  <>
                    <span>Sign In & Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Alternative Auth options */}
          <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-2">
            <button
              id="demo-login-button"
              type="button"
              onClick={handleQuickDemoLogin}
              className="w-full py-2 px-3 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-medium rounded-lg border border-slate-200/80 flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-orange-600" />
              <span>Continue with 1-Click Demo Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
