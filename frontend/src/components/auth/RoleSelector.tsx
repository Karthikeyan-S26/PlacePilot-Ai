'use client';

const ROLES_LIST = [
  'Software Engineer',
  'Full Stack Developer',
  'System Engineer',
  'DevOps Engineer',
  'Data Scientist',
  'Data Analyst',
  'QA Engineer',
  'Business Analyst',
];

interface RoleSelectorProps {
  selectedRole: string;
  onChange: (role: string) => void;
}

export default function RoleSelector({ selectedRole, onChange }: RoleSelectorProps) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-bold text-white leading-snug">
          What is your target role?
        </h3>
        <p className="text-xs text-muted">
          Select one role. Your adaptive questionnaire feeds will prioritize technical concepts fitting this category.
        </p>
      </div>

      {/* Grid List */}
      <div className="flex flex-wrap gap-2.5">
        {ROLES_LIST.map((role) => {
          const isSelected = selectedRole === role;
          return (
            <button
              key={role}
              type="button"
              onClick={() => onChange(role)}
              className={`px-4.5 py-2.5 rounded-full text-xs font-semibold select-none cursor-pointer focus:outline-none transition-all duration-200 border ${
                isSelected
                  ? 'border-secondary bg-secondary/10 text-secondary-light font-bold shadow-md shadow-secondary/5'
                  : 'border-white/5 bg-white/5 hover:border-white/10 hover:bg-white/10 text-white/70 hover:text-white'
              }`}
            >
              {role}
            </button>
          );
        })}
      </div>
    </div>
  );
}
