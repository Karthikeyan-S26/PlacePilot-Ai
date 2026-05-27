// src/components/dashboard/settings/ProfileSettings.tsx
"use client";

import { useState } from "react";
import { HelpCircle, Plus, X, Loader2, User } from "lucide-react";
import { toast } from "react-hot-toast";

interface ProfileSettingsProps {
  name: string;
  setName: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  college: string;
  setCollege: (v: string) => void;
  year: number;
  setYear: (v: number) => void;
  branch: string;
  setBranch: (v: string) => void;
  gpa: number;
  setGpa: (v: number) => void;
  skills: string[];
  setSkills: (v: string[]) => void;
  onSave: () => Promise<void>;
  isLoading: boolean;
  userEmail?: string;
}

export default function ProfileSettings({
  name,
  setName,
  phone,
  setPhone,
  college,
  setCollege,
  year,
  setYear,
  branch,
  setBranch,
  gpa,
  setGpa,
  skills,
  setSkills,
  onSave,
  isLoading,
  userEmail = "student@placepilot.ai",
}: ProfileSettingsProps) {
  const [newSkill, setNewSkill] = useState("");

  const yearsOptions = [
    { label: "1st Year", value: 1 },
    { label: "2nd Year", value: 2 },
    { label: "3rd Year", value: 3 },
    { label: "4th Year", value: 4 },
  ];

  const branchesOptions = ["CSE", "ECE", "IT", "EEE", "Mechanical", "Civil", "AIE", "Chemical"];

  const handleAddSkill = (e?: React.FormEvent) => {
    e?.preventDefault();
    const cleanSkill = newSkill.trim();
    if (!cleanSkill) return;
    
    if (skills.includes(cleanSkill)) {
      toast.error("Skill tag already exists!");
      return;
    }
    
    setSkills([...skills, cleanSkill]);
    setNewSkill("");
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter((s) => s !== skillToRemove));
  };

  const getInitials = (fullName: string) => {
    if (!fullName) return "ST";
    return fullName.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };

  return (
    <div className="space-y-6 flex-1 flex flex-col justify-between text-white select-none">
      
      {/* 1. TOP TITLES */}
      <div className="space-y-1">
        <h3 className="text-base font-bold text-white tracking-wide">
          Profile Information
        </h3>
        <p className="text-xs text-white/50 font-semibold">
          Update your personal details, academic metrics, and skills inventory
        </p>
      </div>

      <div className="h-[1px] bg-white/5 w-full" />

      {/* 2. AVATAR ROW */}
      <div className="flex items-center gap-4 py-2">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-primary to-secondary text-white font-black text-lg flex items-center justify-center border-2 border-white/10 shadow-lg">
          {getInitials(name)}
        </div>
        <div className="space-y-1 select-none">
          <button
            type="button"
            title="Avatar customization coming soon"
            onClick={() => toast.success("Avatar customization coming soon! 🎨")}
            className="text-[10px] font-black uppercase text-primary hover:text-white px-2.5 py-1 bg-primary/10 border border-primary/20 hover:border-primary/45 rounded-lg transition-all cursor-pointer"
          >
            Change Avatar
          </button>
          <span className="text-[8px] text-white/35 font-bold uppercase tracking-wider block ml-1 mt-0.5">Avatar customization coming soon</span>
        </div>
      </div>

      {/* 3. INPUT FIELDS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
        
        {/* Name */}
        <div className="space-y-1.5">
          <label htmlFor="p-name" className="text-[10px] font-black uppercase text-white/40 tracking-wider">Full Name</label>
          <input
            id="p-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-[#0A0A0F]/60 border border-white/5 focus:border-primary hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all placeholder:text-white/20"
          />
        </div>

        {/* Email (Disabled) */}
        <div className="space-y-1.5 relative group">
          <label htmlFor="p-email" className="text-[10px] font-black uppercase text-white/40 tracking-wider flex items-center gap-1">
            Email Address <HelpCircle className="w-3.5 h-3.5 text-white/30 cursor-help" />
          </label>
          <input
            id="p-email"
            type="email"
            disabled
            value={userEmail}
            className="w-full bg-[#0A0A0F]/20 border border-white/5 opacity-50 px-4 py-3 rounded-xl text-xs font-semibold text-white/40 cursor-not-allowed"
          />
          {/* Tooltip */}
          <div className="absolute top-[4.2rem] left-0 hidden group-hover:block bg-[#12121A] border border-white/10 p-2 rounded-lg text-[9px] text-white/60 font-semibold z-20">
            Contact support to change your account email.
          </div>
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label htmlFor="p-phone" className="text-[10px] font-black uppercase text-white/40 tracking-wider">Phone Number</label>
          <input
            id="p-phone"
            type="text"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full bg-[#0A0A0F]/60 border border-white/5 focus:border-primary hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all placeholder:text-white/20"
          />
        </div>

        {/* CGPA */}
        <div className="space-y-1.5">
          <label htmlFor="p-gpa" className="text-[10px] font-black uppercase text-white/40 tracking-wider">Academic CGPA (Scale of 10)</label>
          <input
            id="p-gpa"
            type="number"
            step="0.01"
            min="0"
            max="10"
            value={gpa}
            onChange={(e) => setGpa(parseFloat(e.target.value) || 0)}
            className="w-full bg-[#0A0A0F]/60 border border-white/5 focus:border-primary hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all"
          />
        </div>

        {/* College Name */}
        <div className="space-y-1.5 md:col-span-2">
          <label htmlFor="p-college" className="text-[10px] font-black uppercase text-white/40 tracking-wider">College Name</label>
          <input
            id="p-college"
            type="text"
            value={college}
            onChange={(e) => setCollege(e.target.value)}
            className="w-full bg-[#0A0A0F]/60 border border-white/5 focus:border-primary hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all placeholder:text-white/20"
          />
        </div>

        {/* Year */}
        <div className="space-y-1.5">
          <label htmlFor="p-year" className="text-[10px] font-black uppercase text-white/40 tracking-wider">Current Academic Year</label>
          <select
            id="p-year"
            value={year}
            onChange={(e) => setYear(parseInt(e.target.value) || 3)}
            className="w-full bg-[#0A0A0F]/60 border border-white/5 hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all cursor-pointer"
          >
            {yearsOptions.map((opt) => (
              <option key={opt.value} value={opt.value} className="bg-[#12121A]">
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Branch */}
        <div className="space-y-1.5">
          <label htmlFor="p-branch" className="text-[10px] font-black uppercase text-white/40 tracking-wider">Engineering Branch</label>
          <select
            id="p-branch"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            className="w-full bg-[#0A0A0F]/60 border border-white/5 hover:border-white/10 px-4 py-3 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all cursor-pointer"
          >
            {branchesOptions.map((b) => (
              <option key={b} value={b} className="bg-[#12121A]">
                {b}
              </option>
            ))}
          </select>
        </div>

      </div>

      {/* 4. SKILLS TAGS LIST INVENTORY */}
      <div className="space-y-2.5 pt-4">
        <label className="text-[10px] font-black uppercase text-white/40 tracking-wider block">Skills Inventory</label>
        
        {/* Skill tags container */}
        <div className="flex flex-wrap gap-2 min-h-10 bg-black/40 border border-white/5 p-3 rounded-xl">
          {skills.length === 0 ? (
            <span className="text-xs text-white/20 italic font-semibold self-center select-none">No skills tags selected yet. Add one below!</span>
          ) : (
            skills.map((s) => (
              <span
                key={s}
                className="px-2.5 py-1 rounded bg-[#6C63FF]/15 border border-[#6C63FF]/25 text-white/90 text-xs font-bold flex items-center gap-1.5 select-none hover:border-red-500/20 hover:text-red-400 group"
              >
                {s}
                <button
                  type="button"
                  onClick={() => handleRemoveSkill(s)}
                  className="p-0.5 rounded-full hover:bg-red-500/10 text-white/40 hover:text-red-400 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))
          )}
        </div>

        {/* Skill tag input form */}
        <form onSubmit={handleAddSkill} className="flex gap-2 max-w-sm select-none">
          <input
            type="text"
            placeholder="Add new skill (e.g. Node.js)"
            value={newSkill}
            onChange={(e) => setNewSkill(e.target.value)}
            className="flex-1 bg-[#0A0A0F]/60 border border-white/5 focus:border-primary hover:border-white/10 px-4 py-2.5 rounded-xl text-xs font-semibold text-white/80 focus:text-white focus:outline-none transition-all placeholder:text-white/20 select-text"
          />
          <button
            type="submit"
            className="bg-primary/20 border border-primary/35 hover:bg-primary/30 hover:border-primary/50 text-white px-3 rounded-xl flex items-center justify-center cursor-pointer transition-all"
          >
            <Plus className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* 5. STICKY SAVE CHANGES BUTTON */}
      <div className="mt-8 border-t border-white/5 pt-5 select-none flex">
        <button
          type="button"
          disabled={isLoading}
          onClick={onSave}
          className="py-3 px-6 bg-gradient-to-r from-primary to-secondary text-white text-xs font-black rounded-xl uppercase tracking-wider transition-all hover:scale-[1.01] shadow flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40 disabled:scale-100 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving...
            </>
          ) : (
            "Save Profile"
          )}
        </button>
      </div>

    </div>
  );
}
