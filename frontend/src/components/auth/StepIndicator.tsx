'use client';

interface StepIndicatorProps {
  steps: string[];
  currentStep: number;
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="w-full flex items-center justify-between relative mb-8 select-none">
      {/* Background track line */}
      <div className="absolute top-[18px] left-[5%] right-[5%] h-0.5 bg-white/5 z-0" />
      
      {/* Animated active track line */}
      <div
        className="absolute top-[18px] left-[5%] h-0.5 bg-gradient-to-r from-primary to-secondary transition-all duration-300 z-0"
        style={{
          width: `${((currentStep - 1) / (steps.length - 1)) * 90}%`,
        }}
      />

      {steps.map((step, idx) => {
        const stepNum = idx + 1;
        const isDone = stepNum < currentStep;
        const isActive = stepNum === currentStep;

        return (
          <div key={idx} className="flex flex-col items-center relative z-10 w-[30%]">
            {/* Circle Node */}
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-xs border transition-all duration-300 ${
                isDone
                  ? 'bg-secondary text-background border-secondary shadow-lg shadow-secondary/15'
                  : isActive
                  ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25 animate-pulse-glow'
                  : 'bg-card border-white/10 text-white/40'
              }`}
            >
              {isDone ? '✓' : stepNum}
            </div>

            {/* Label text */}
            <span
              className={`text-[10px] font-bold uppercase tracking-wider mt-2.5 transition-colors duration-200 ${
                isActive ? 'text-primary-light font-extrabold' : isDone ? 'text-secondary-light' : 'text-white/35'
              }`}
            >
              {step}
            </span>
          </div>
        );
      })}
    </div>
  );
}
