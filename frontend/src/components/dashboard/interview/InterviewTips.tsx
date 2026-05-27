// src/components/dashboard/interview/InterviewTips.tsx
"use client";

import { motion } from "framer-motion";
import { Sparkles, HelpCircle, ChevronRight } from "lucide-react";

interface InterviewTipsProps {
  selectedCompany: string;
}

export default function InterviewTips({ selectedCompany }: InterviewTipsProps) {
  // Returns custom company specific tips
  const getCompanyTips = (company: string) => {
    switch (company.toUpperCase()) {
      case "TCS":
        return [
          "Focus heavily on numerical aptitude + basic verbal ability.",
          "TCS often asks pattern-based or string manipulation coding rather than complex graph DSA.",
          "The HR round is an elimination phase — show high energy, enthusiasm, and confidence.",
        ];
      case "ZOHO":
        return [
          "Zoho tests real coding ability, syntax knowledge, and flow control heavily.",
          "Expect a multi-round process (4 to 5 sessions minimum) for full assessment.",
          "Product thinking, low-level design, and database normalizations are extremely common.",
        ];
      case "INFOSYS":
        return [
          "Highlight system software, memory allocation, and database normalization concepts.",
          "Puzzles and logic tests are frequently mixed in with technical rounds.",
          "HR focus: readiness to relocate and strong client-facing communication skills.",
        ];
      case "AMAZON":
        return [
          "Master the 16 Leadership Principles (especially Customer Obsession and Bias for Action).",
          "Ensure every single behavioral response uses the structured STAR method.",
          "Technical rounds will test complex trees, heaps, dynamic programming, or system scalability.",
        ];
      case "GOOGLE":
        return [
          "Always think aloud and articulate your trade-offs as you solve problems.",
          "Optimal time and space complexities (Big O notation) are highly emphasized.",
          "Google values 'Googlyness' — cooperation, intellectual humility, and problem-solving curiosity.",
        ];
      default:
        return [
          "Technical rounds heavily evaluate code optimization, memory handling, and edge cases.",
          "Show positive curiosity. If you are stuck, communicate your reasoning clearly.",
          "HR rounds prioritize team alignment, resilience, and adaptability guidelines.",
        ];
    }
  };

  const companyTips = getCompanyTips(selectedCompany);

  const genericTips = [
    "Use the STAR method (Situation, Task, Action, Result) for behavioral scenarios.",
    "Think aloud: explain your logic step-by-step so the AI can track your reasoning.",
    "If in doubt, state your assumptions clearly before giving your final answer.",
  ];

  return (
    <div className="bg-[#12121A]/60 border border-white/5 p-6 rounded-2xl shadow-xl backdrop-blur-xl space-y-6 text-white h-fit select-none">
      
      {/* 1. Dynamic Company specific Tips */}
      <div className="space-y-4">
        <h3 className="text-xs font-black uppercase tracking-wider text-secondary flex items-center gap-1.5 border-b border-white/5 pb-2.5">
          <Sparkles className="w-4 h-4 text-secondary animate-pulse" /> {selectedCompany} Practice Tips
        </h3>
        
        <ul className="space-y-3 text-xs leading-relaxed font-semibold">
          {companyTips.map((tip, idx) => (
            <li key={idx} className="flex gap-2 text-white/80">
              <ChevronRight className="w-4 h-4 text-secondary flex-shrink-0 mt-0.5" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* 2. Generic Interview Tips */}
      <div className="space-y-4 pt-4 border-t border-white/5">
        <h3 className="text-xs font-black uppercase tracking-wider text-[#9d97ff] flex items-center gap-1.5 border-b border-white/5 pb-2.5">
          <HelpCircle className="w-4 h-4 text-primary" /> Core Guidelines
        </h3>
        
        <ul className="space-y-3 text-xs leading-relaxed font-semibold">
          {genericTips.map((tip, idx) => (
            <li key={idx} className="flex gap-2 text-white/70">
              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0 mt-1.5" />
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
