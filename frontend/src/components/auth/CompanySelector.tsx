'use client';

const COMPANIES_LIST = [
  { name: 'TCS', type: 'Service' },
  { name: 'Zoho', type: 'Product' },
  { name: 'Infosys', type: 'Service' },
  { name: 'Wipro', type: 'Service' },
  { name: 'Capgemini', type: 'Service' },
  { name: 'Accenture', type: 'Service' },
  { name: 'Cognizant', type: 'Service' },
  { name: 'Amazon', type: 'Product' },
  { name: 'Google', type: 'Product' },
  { name: 'Microsoft', type: 'Product' },
  { name: 'HCL Tech', type: 'Service' },
  { name: 'Tech Mahindra', type: 'Service' },
];

interface CompanySelectorProps {
  selectedCompanies: string[];
  onChange: (companies: string[]) => void;
}

export default function CompanySelector({ selectedCompanies, onChange }: CompanySelectorProps) {
  const toggleCompany = (companyName: string) => {
    if (selectedCompanies.includes(companyName)) {
      onChange(selectedCompanies.filter((name) => name !== companyName));
    } else {
      onChange([...selectedCompanies, companyName]);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-col gap-1">
        <h3 className="text-sm font-bold text-white leading-snug">
          Which recruiters are you targeting?
        </h3>
        <p className="text-xs text-muted">
          Select all that apply. We will configure your syllabus modules specifically for their hiring standards.
        </p>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full">
        {COMPANIES_LIST.map((comp) => {
          const isSelected = selectedCompanies.includes(comp.name);
          return (
            <button
              key={comp.name}
              type="button"
              onClick={() => toggleCompany(comp.name)}
              className={`p-4 rounded-xl flex flex-col items-start text-left border relative select-none cursor-pointer focus:outline-none transition-all duration-200 ${
                isSelected
                  ? 'border-primary/80 bg-primary/10 shadow-lg shadow-primary/5'
                  : 'border-white/5 bg-white/5 hover:border-white/10 hover:bg-white/10'
              }`}
            >
              {/* Checkmark icon for selected */}
              {isSelected && (
                <span className="absolute top-2 right-2 w-4.5 h-4.5 rounded-full bg-primary flex items-center justify-center font-bold text-[8px] text-white">
                  ✓
                </span>
              )}

              <span className="text-sm font-bold text-white/90 mb-1">
                {comp.name}
              </span>
              
              {/* Badge */}
              <span
                className={`text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wide ${
                  comp.type === 'Product'
                    ? 'bg-secondary/15 text-secondary border border-secondary/20'
                    : 'bg-white/5 text-white/40 border border-white/5'
                }`}
              >
                {comp.type}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
