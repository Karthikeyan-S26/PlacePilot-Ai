'use client';

import { useState, useRef, useEffect } from 'react';
import { X } from 'lucide-react';

const SUGGESTIONS = [
  'Python',
  'Java',
  'C++',
  'JavaScript',
  'SQL',
  'React',
  'Node.js',
  'DSA',
  'Machine Learning',
  'HTML/CSS',
  'TypeScript',
  'AWS',
];

interface SkillTagInputProps {
  skills: string[];
  onChange: (skills: string[]) => void;
}

export default function SkillTagInput({ skills, onChange }: SkillTagInputProps) {
  const [inputValue, setInputValue] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const addSkill = (skill: string) => {
    const trimmedSkill = skill.trim();
    if (trimmedSkill && !skills.includes(trimmedSkill)) {
      onChange([...skills, trimmedSkill]);
    }
    setInputValue('');
    setShowDropdown(false);
  };

  const removeSkill = (skillToRemove: string) => {
    onChange(skills.filter((s) => s !== skillToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill(inputValue);
    }
  };

  // Filters suggestions based on currently added skills
  const filteredSuggestions = SUGGESTIONS.filter(
    (s) =>
      !skills.includes(s) &&
      s.toLowerCase().includes(inputValue.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-1.5 w-full relative" ref={dropdownRef}>
      <label className="text-xs font-semibold text-white/80 select-none">
        Skills Portfolio
      </label>

      {/* Input & Chips Wrapper Box */}
      <div className="w-full flex flex-wrap gap-2 p-2.5 rounded-xl border border-white/5 bg-white/5 focus-within:border-primary/40 transition-all duration-200">
        {/* Render chips */}
        {skills.map((skill) => (
          <div
            key={skill}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-xs font-semibold text-primary-light select-none"
          >
            {skill}
            <button
              type="button"
              onClick={() => removeSkill(skill)}
              className="text-primary-light hover:text-white transition-colors duration-150 focus:outline-none"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}

        {/* Input field */}
        <input
          type="text"
          placeholder={skills.length === 0 ? "Type skill & press enter..." : ""}
          value={inputValue}
          onChange={(e) => {
            setInputValue(e.target.value);
            setShowDropdown(true);
          }}
          onFocus={() => setShowDropdown(true)}
          onKeyDown={handleKeyDown}
          className="flex-grow min-w-[120px] bg-transparent text-xs font-semibold text-white placeholder-white/35 focus:outline-none"
        />
      </div>

      {/* Suggestions Dropdown */}
      {showDropdown && filteredSuggestions.length > 0 && (
        <div className="absolute top-[100%] left-0 w-full mt-1.5 max-h-[160px] overflow-y-auto glassmorphism border border-white/10 rounded-xl shadow-2xl z-30 flex flex-col p-1.5 gap-0.5">
          {filteredSuggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => addSkill(s)}
              className="w-full text-left text-xs font-semibold text-white/80 hover:text-white px-3.5 py-2.5 rounded-lg hover:bg-white/5 focus:outline-none transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
