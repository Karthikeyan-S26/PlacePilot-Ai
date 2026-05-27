'use client';

interface PasswordStrengthProps {
  password: string;
}

export default function PasswordStrength({ password }: PasswordStrengthProps) {
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };

  const score = Object.values(checks).filter(Boolean).length;

  const getStrengthConfig = () => {
    if (!password) return { width: '0%', color: 'bg-white/10', label: 'None' };
    switch (score) {
      case 1:
        return { width: '25%', color: 'bg-accent', label: 'Weak' };
      case 2:
        return { width: '50%', color: 'bg-orange-400', label: 'Fair' };
      case 3:
        return { width: '75%', color: 'bg-yellow-400', label: 'Good' };
      case 4:
        return { width: '100%', color: 'bg-secondary', label: 'Strong' };
      default:
        return { width: '0%', color: 'bg-white/10', label: 'None' };
    }
  };

  const config = getStrengthConfig();

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Strength Bar & Label */}
      {password && (
        <div className="flex flex-col gap-1.5 w-full">
          <div className="flex justify-between items-center text-[10px] font-bold tracking-wide uppercase">
            <span className="text-white/40">PASSWORD STRENGTH</span>
            <span
              className={
                score === 1
                  ? 'text-accent'
                  : score === 2
                  ? 'text-orange-400'
                  : score === 3
                  ? 'text-yellow-400'
                  : 'text-secondary'
              }
            >
              {config.label}
            </span>
          </div>
          {/* Progress bar container */}
          <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div className={`h-full rounded-full transition-all duration-300 ${config.color}`} style={{ width: config.width }} />
          </div>
        </div>
      )}

      {/* Criteria Checklist */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-1">
        {[
          { key: 'length', text: 'At least 8 characters' },
          { key: 'uppercase', text: 'Contains uppercase' },
          { key: 'number', text: 'Contains number' },
          { key: 'special', text: 'Contains special char' },
        ].map((item) => {
          const passed = checks[item.key as keyof typeof checks];
          return (
            <div key={item.key} className="flex items-center gap-1.5 select-none">
              <span
                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold text-[8px] transition-colors duration-150 ${
                  passed ? 'bg-secondary/15 text-secondary border border-secondary/20' : 'bg-white/5 text-white/30 border border-white/5'
                }`}
              >
                ✓
              </span>
              <span className={`text-[10px] font-medium transition-colors duration-150 ${passed ? 'text-white/80' : 'text-white/40'}`}>
                {item.text}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
