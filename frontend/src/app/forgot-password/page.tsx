'use client';

import { useState } from 'react';
import { Mail, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsLoading(true);
    // Simulate API request delay
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      toast.success('Reset link dispatched! ✉️');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background text-white flex flex-col justify-center items-center p-6 relative overflow-hidden">
      {/* Background glowing particles */}
      <div className="absolute top-[20%] left-[20%] w-[25rem] h-[25rem] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[20rem] h-[20rem] bg-secondary/5 rounded-full blur-[90px] pointer-events-none" />

      {/* Main card */}
      <div className="w-full max-w-md p-8 sm:p-10 rounded-2xl glassmorphism border-white/5 shadow-2xl relative z-10">
        <div className="flex flex-col gap-6 text-center">
          {/* Logo Header */}
          <a
            href="/"
            className="flex items-center justify-center gap-2 font-display text-2xl font-bold tracking-tight select-none focus:outline-none"
          >
            <span>🚀</span>
            <span className="gradient-text-primary">PlacePilot AI</span>
          </a>

          {!isSubmitted ? (
            <>
              {/* Form Input Frame */}
              <div className="flex flex-col gap-1.5">
                <h1 className="text-xl font-bold text-white tracking-tight">
                  Recover password
                </h1>
                <p className="text-xs text-muted max-w-[280px] mx-auto leading-relaxed">
                  Enter your email address and we will forward a secure, temporary recovery hyperlink.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5 text-left w-full">
                  <label htmlFor="email" className="text-xs font-semibold text-white/80">
                    Email Address
                  </label>
                  <div className="relative flex items-center w-full">
                    <div className="absolute left-3.5 text-muted pointer-events-none z-10 flex items-center justify-center">
                      <Mail className="w-4 h-4" />
                    </div>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="student@college.edu"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-sm font-medium pl-11 pr-4 py-3 rounded-xl border border-white/5 bg-white/5 text-white placeholder-white/35 focus:outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition-all duration-200"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading || !email}
                  className="w-full text-xs font-semibold py-3.5 rounded-xl bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {isLoading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    'Send Reset Link'
                  )}
                </button>
              </form>
            </>
          ) : (
            <>
              {/* Success Frame */}
              <div className="flex flex-col items-center gap-4 py-4">
                <div className="w-14 h-14 rounded-full bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="flex flex-col gap-1">
                  <h2 className="text-lg font-bold text-white tracking-tight">
                    Check your email
                  </h2>
                  <p className="text-xs text-muted max-w-[280px] leading-relaxed">
                    A password recovery hyperlink has been dispatched to <span className="text-white font-semibold">{email}</span>. Check your inbox.
                  </p>
                </div>
              </div>
            </>
          )}

          {/* Footer Navigation */}
          <div className="border-t border-white/5 pt-4">
            <a
              href="/login"
              className="text-xs font-semibold text-primary-light hover:underline select-none"
            >
              &larr; Back to Sign In
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
