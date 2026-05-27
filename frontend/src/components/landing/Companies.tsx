'use client';

const ROW1_COMPANIES = [
  { name: 'TCS', color: 'bg-blue-400' },
  { name: 'Infosys', color: 'bg-indigo-400' },
  { name: 'Wipro', color: 'bg-purple-400' },
  { name: 'Zoho', color: 'bg-red-400' },
  { name: 'Capgemini', color: 'bg-orange-400' },
  { name: 'Accenture', color: 'bg-purple-600' },
  { name: 'Cognizant', color: 'bg-teal-400' },
  { name: 'Amazon', color: 'bg-amber-500' },
];

const ROW2_COMPANIES = [
  { name: 'Google', color: 'bg-green-400' },
  { name: 'Microsoft', color: 'bg-blue-500' },
  { name: 'HCL Tech', color: 'bg-cyan-400' },
  { name: 'Tech Mahindra', color: 'bg-red-500' },
  { name: 'Deloitte', color: 'bg-emerald-400' },
  { name: 'IBM', color: 'bg-blue-600' },
  { name: 'Oracle', color: 'bg-rose-500' },
  { name: 'Capgemini', color: 'bg-orange-400' }, // duplicated for length matching
];

export default function Companies() {
  return (
    <section id="companies" className="py-16 bg-background relative z-10 overflow-hidden border-t border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 mb-10 text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-muted">
          Prepare for India&apos;s top recruiters
        </p>
      </div>

      {/* Infinite Scroll Container */}
      <div className="flex flex-col gap-6 relative w-full">
        {/* Row 1: Left Scrolling */}
        <div className="marquee-wrapper">
          <div className="animate-marquee flex items-center gap-4 whitespace-nowrap">
            {[...ROW1_COMPANIES, ...ROW1_COMPANIES].map((company, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full glassmorphism border-white/5 text-sm font-bold tracking-wide text-white/90 select-none shadow-md"
              >
                <span className={`w-2 h-2 rounded-full ${company.color} shadow-sm shadow-white/30`} />
                {company.name}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Right Scrolling */}
        <div className="marquee-wrapper">
          <div className="animate-marquee-reverse flex items-center gap-4 whitespace-nowrap">
            {[...ROW2_COMPANIES, ...ROW2_COMPANIES].map((company, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full glassmorphism border-white/5 text-sm font-bold tracking-wide text-white/90 select-none shadow-md"
              >
                <span className={`w-2 h-2 rounded-full ${company.color} shadow-sm shadow-white/30`} />
                {company.name}
              </div>
            ))}
          </div>
        </div>

        {/* CSS Mask Overlays for Edge Fading */}
        <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-background to-transparent pointer-events-none z-20" />
        <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-background to-transparent pointer-events-none z-20" />
      </div>

      {/* Custom Styles Injection */}
      <style jsx global>{`
        .marquee-wrapper {
          display: flex;
          overflow: hidden;
          user-select: none;
          width: 100%;
        }

        .animate-marquee {
          animation: marquee 25s linear infinite;
        }

        .animate-marquee-reverse {
          animation: marquee-reverse 25s linear infinite;
        }

        @keyframes marquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes marquee-reverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0%);
          }
        }
      `}</style>
    </section>
  );
}
