import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api/client';
import { safeGetLocal } from '../utils/storage';
import { Logo } from '../components/Logo';
import { 
  User, 
  Lock, 
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
  Loader2
} from 'lucide-react';

interface LoginPageProps {
  navigate: (path: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ navigate }) => {
  const { user, login, isLoading } = useAuth();

  const [selectedRole, setSelectedRole] = useState<'customer' | 'driver'>('customer');
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showFormDuringCheck, setShowFormDuringCheck] = useState(false);

  // Never keep the login form hidden indefinitely during slow/cold-start session checks
  useEffect(() => {
    if (!isLoading || isSubmitting) {
      setShowFormDuringCheck(false);
      return;
    }
    const timer = setTimeout(() => {
      setShowFormDuringCheck(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, [isLoading, isSubmitting]);

  // If a valid session is already active or restored, navigate to the correct dashboard immediately
  useEffect(() => {
    if (user) {
      const termsAccepted = user.terms_version === '1.0' || safeGetLocal(`kk_terms_accepted_${user.id}`) === '1.0';
      if (!termsAccepted) {
        navigate('/accept-terms');
      } else if (user.role === 'driver') {
        navigate('/driver');
      } else if (user.role === 'admin') {
        navigate('/owner/dashboard');
      } else {
        navigate('/');
      }
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!identifier.trim() || !password) {
      setError('Please enter both email/mobile and password.');
      return;
    }

    setIsSubmitting(true);
    const res = await login(identifier, password);
    setIsSubmitting(false);

    if (res.success) {
      const loggedUser = res.data?.user;
      const termsAccepted = loggedUser?.terms_version === '1.0' || safeGetLocal(`kk_terms_accepted_${loggedUser?.id}`) === '1.0';

      if (!termsAccepted) {
        navigate('/accept-terms');
      } else if (loggedUser?.role === 'driver') {
        navigate('/driver');
      } else if (loggedUser?.role === 'admin') {
        navigate('/owner/dashboard');
      } else {
        navigate('/');
      }
    } else {
      setError(res.error || 'Invalid credentials.');
    }
  };

  if (isLoading && !isSubmitting && !showFormDuringCheck) {
    return (
      <div className="min-h-[85vh] flex flex-col items-center justify-center gap-3 bg-[#0B0B0D] text-white safe-top safe-bottom">
        <Loader2 className="w-8 h-8 animate-spin text-[#C6FF3D]" />
        <p className="text-sm font-medium text-[#A1A1AA]">Verifying session...</p>
      </div>
    );
  }

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-8 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#0B0B0D] text-white safe-top safe-bottom">
      <div className="max-w-md w-full space-y-6 sm:space-y-7 bg-[#171719] p-6 sm:p-10 rounded-3xl shadow-card border border-[#303034]">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <Logo size="md" />
          </div>
          <h2 className="text-2xl font-black text-white tracking-tight">
            Welcome back
          </h2>
          <p className="text-xs text-[#A1A1AA] mt-1">
            {selectedRole === 'customer'
              ? 'Log in to book auto rides and view your trip history'
              : 'Log in to driver console to accept rides and track earnings'}
          </p>
        </div>

        {/* Role Selector Tabs (Customer / Driver) — No demo credentials or autofill */}
        <div className="p-1 bg-[#202023] rounded-2xl border border-[#303034] grid grid-cols-2 gap-1">
          <button
            type="button"
            onClick={() => {
              setSelectedRole('customer');
              setError(null);
            }}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              selectedRole === 'customer'
                ? 'bg-[#C6FF3D] text-[#0B0B0D] shadow-glow-lime-sm'
                : 'text-[#A1A1AA] hover:text-white hover:bg-[#26262A]'
            }`}
          >
            <span>👤</span>
            <span>Customer</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSelectedRole('driver');
              setError(null);
            }}
            className={`py-2.5 px-3 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
              selectedRole === 'driver'
                ? 'bg-[#C6FF3D] text-[#0B0B0D] shadow-glow-lime-sm'
                : 'text-[#A1A1AA] hover:text-white hover:bg-[#26262A]'
            }`}
          >
            <span>🛺</span>
            <span>Driver</span>
          </button>
        </div>

        {isLoading && !isSubmitting && showFormDuringCheck && (
          <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-800/60 text-amber-300 text-xs flex items-center gap-2">
            <Loader2 className="w-3.5 h-3.5 animate-spin flex-shrink-0" />
            <span>Still checking your previous session — you can sign in below.</span>
          </div>
        )}

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-950/40 border border-rose-800 text-rose-300 text-xs flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-[#A1A1AA] uppercase mb-1.5">
              {selectedRole === 'customer' ? 'Customer Email or Mobile *' : 'Driver Email or Mobile *'}
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-3 w-4 h-4 text-[#A1A1AA]" />
              <input
                type="text"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={selectedRole === 'customer' ? 'name@email.com or 9876543210' : 'driver@email.com or 9876543210'}
                className="w-full pl-10 pr-3.5 py-3 rounded-xl border border-[#303034] text-sm font-medium focus:outline-none focus:border-[#C6FF3D] bg-[#202023] text-white placeholder-[#71717A]"
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-[#A1A1AA] uppercase">
                Password *
              </label>
              <button
                type="button"
                onClick={() => navigate('/forgot-password')}
                className="text-xs font-semibold text-[#C6FF3D] hover:underline"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-3.5 top-3 w-4 h-4 text-[#A1A1AA]" />
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#303034] text-sm font-medium focus:outline-none focus:border-[#C6FF3D] bg-[#202023] text-white placeholder-[#71717A]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3 text-[#A1A1AA] hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 bg-[#C6FF3D] hover:bg-[#B5F028] text-[#0B0B0D] font-black text-sm rounded-xl shadow-glow-lime transition-all active:scale-[0.99] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
          >
            {isSubmitting ? (
              <span>Logging in...</span>
            ) : (
              <>
                <span>{selectedRole === 'customer' ? 'Login as Customer' : 'Login as Driver'}</span>
                <ArrowRight className="w-4 h-4 text-[#0B0B0D]" />
              </>
            )}
          </button>
        </form>

        <div className="text-center pt-2 text-xs text-[#A1A1AA]">
          Don't have an account yet?{' '}
          <button
            type="button"
            onClick={() => navigate(`/register?role=${selectedRole}`)}
            className="font-bold text-[#C6FF3D] hover:underline cursor-pointer"
          >
            {selectedRole === 'driver' ? 'Register as Driver' : 'Create Customer Account'}
          </button>
        </div>
      </div>
    </div>
  );
};
