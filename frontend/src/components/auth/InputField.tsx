'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface InputFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  leftIcon?: React.ReactNode;
}

export default function InputField({
  label,
  error,
  leftIcon,
  type = 'text',
  className = '',
  id,
  ...props
}: InputFieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {/* Label */}
      <label htmlFor={id} className="text-xs font-semibold text-white/80 select-none">
        {label}
      </label>

      {/* Input Box Wrapper */}
      <div className="relative flex items-center w-full">
        {/* Left Icon */}
        {leftIcon && (
          <div className="absolute left-3.5 text-muted pointer-events-none z-10 flex items-center justify-center">
            {leftIcon}
          </div>
        )}

        {/* Input */}
        <input
          id={id}
          type={inputType}
          className={`w-full text-sm font-medium px-4 py-3 rounded-xl border bg-white/5 text-white placeholder-white/35 focus:outline-none focus:ring-1 transition-all duration-200 ${
            leftIcon ? 'pl-11' : ''
          } ${isPassword ? 'pr-11' : ''} ${
            error
              ? 'border-accent/40 focus:border-accent focus:ring-accent/20'
              : 'border-white/5 hover:border-white/10 focus:border-primary/40 focus:ring-primary/20'
          }`}
          {...props}
        />

        {/* Right Password Toggle */}
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 text-muted hover:text-white transition-colors duration-150 focus:outline-none"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <span className="text-[11px] font-medium text-accent animate-pulse">
          {error}
        </span>
      )}
    </div>
  );
}
