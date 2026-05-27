'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAppStore } from '../../lib/store';

// Shared Components
import InputField from './InputField';

export default function LoginForm() {
  const router = useRouter();
  const loginUser = useAppStore((state) => state.login);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!email.trim()) {
      newErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please provide a valid email format.';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const loginPromise = loginUser({ email, password });

    toast.promise(loginPromise, {
      loading: 'Authenticating credentials...',
      success: 'Welcome back! 🎉',
      error: (err) => err.message || 'Invalid email or password.',
    });

    try {
      await loginPromise;
      router.push('/dashboard');
    } catch (err) {
      console.error('[Login] Submit error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight leading-snug">
          Welcome back
        </h1>
        <p className="text-xs text-muted">
          Continue your company preparation tracks.
        </p>
      </div>

      {/* Google Sign-in Mock Button */}
      <div className="w-full relative">
        <button
          type="button"
          onClick={() => toast('Google Sign-in is coming soon! 🚀', { icon: '🤖' })}
          className="w-full flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-white/5 bg-white/5 hover:border-white/10 hover:bg-white/10 text-xs font-semibold text-white/95 transition-all select-none focus:outline-none cursor-pointer relative"
        >
          {/* Colored Google G SVG */}
          <svg className="w-4.5 h-4.5" viewBox="0 0 48 48">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
            <path fill="#4285F4" d="M46.5 24c0-1.63-.15-3.2-.42-4.73H24v9.02h12.75c-.55 2.89-2.18 5.33-4.63 6.98l7.2 5.58C43.5 36.75 46.5 31.08 46.5 24z" />
            <path fill="#FBBC05" d="M10.54 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24s.92 7.54 2.56 10.78l7.98-6.19z" />
            <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.2-5.58c-2 .55-4.55.93-7.2.93-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
          </svg>
          Sign in with Google
          
          {/* Coming Soon Pill overlay */}
          <span className="absolute top-2 right-2.5 text-[8px] font-bold px-1.5 py-0.5 rounded bg-primary/10 border border-primary/20 text-primary-light uppercase tracking-wide">
            Soon
          </span>
        </button>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4 my-2 select-none">
        <div className="flex-grow h-[1px] bg-white/5" />
        <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">
          or continue with email
        </span>
        <div className="flex-grow h-[1px] bg-white/5" />
      </div>

      {/* Main Login Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
        <InputField
          label="Email Address"
          placeholder="student@college.edu"
          type="email"
          leftIcon={<Mail className="w-4 h-4" />}
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors({ ...errors, email: '' });
          }}
          error={errors.email}
        />

        <div className="flex flex-col gap-1 w-full">
          <InputField
            label="Password"
            type="password"
            placeholder="••••••••"
            leftIcon={<Lock className="w-4 h-4" />}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors({ ...errors, password: '' });
            }}
            error={errors.password}
          />
          {/* Forgot Password */}
          <div className="flex justify-end mt-1">
            <a
              href="/forgot-password"
              className="text-[10px] font-bold text-primary-light hover:underline select-none"
            >
              Forgot password?
            </a>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full text-sm font-semibold py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/10 hover:shadow-primary/20 hover:scale-[1.01] transition-all duration-200 mt-2 select-none cursor-pointer flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Verifying...
            </>
          ) : (
            'Sign In'
          )}
        </button>
      </form>

      {/* Register Redirect footer */}
      <div className="text-center mt-2">
        <p className="text-xs text-muted">
          Don&apos;t have an account?{' '}
          <a href="/register" className="text-primary-light font-bold hover:underline select-none">
            Start for free &rarr;
          </a>
        </p>
      </div>
    </div>
  );
}
