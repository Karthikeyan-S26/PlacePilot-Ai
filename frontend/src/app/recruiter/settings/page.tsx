// src/app/recruiter/settings/page.tsx
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { SlidersHorizontal, Plus, X, Briefcase, Trophy, Sparkles } from "lucide-react";

export default function RecruiterSettings() {
  const [preferredRoles, setPreferredRoles] = useState<string[]>([]);
  const [requiredSkills, setRequiredSkills] = useState<string[]>([]);
  const [minScoreThreshold, setMinScoreThreshold] = useState(60.0);
  const [graduationYears, setGraduationYears] = useState<number[]>([]);
  
  const [roleInput, setRoleInput] = useState("");
  const [skillInput, setSkillInput] = useState("");
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    const fetchPrefs = async () => {
      const token = localStorage.getItem("recruiterToken");
      try {
        const response = await fetch("http://localhost:5000/api/recruiter/preferences", {
          headers: { "Authorization": `Bearer ${token}` },
        });
        const data = await response.json();
        if (response.ok && data.success) {
          setPreferredRoles(data.data.preferredRoles || []);
          setRequiredSkills(data.data.requiredSkills || []);
          setMinScoreThreshold(data.data.minScoreThreshold || 60.0);
          setGraduationYears(data.data.graduationYears || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPrefs();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    const token = localStorage.getItem("recruiterToken");
    try {
      const response = await fetch("http://localhost:5000/api/recruiter/preferences", {
        method: "PATCH",
        headers: { 
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          preferredRoles,
          requiredSkills,
          minScoreThreshold,
          graduationYears,
        }),
      });

      const data = await response.json();
      if (response.ok && data.success) {
        setSuccess(true);
        setTimeout(() => setSuccess(false), 3000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const addRole = () => {
    if (roleInput.trim() && !preferredRoles.includes(roleInput.trim())) {
      setPreferredRoles([...preferredRoles, roleInput.trim()]);
      setRoleInput("");
    }
  };

  const removeRole = (role: string) => {
    setPreferredRoles(preferredRoles.filter(r => r !== role));
  };

  const addSkill = () => {
    if (skillInput.trim() && !requiredSkills.includes(skillInput.trim())) {
      setRequiredSkills([...requiredSkills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    setRequiredSkills(requiredSkills.filter(s => s !== skill));
  };

  const handleYearToggle = (year: number) => {
    setGraduationYears(prev => 
      prev.includes(year) ? prev.filter(y => y !== year) : [...prev, year]
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
        <div className="w-10 h-10 border-t-2 border-r-2 border-[#FF6B6B] rounded-full animate-spin" />
        <p className="text-white/60 text-xs font-bold uppercase tracking-wider animate-pulse">Syncing matchmaking preferences...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 select-none max-w-3xl mx-auto">
      <div>
        <h1 className="text-xl sm:text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">Hiring Preferences ⚙️</h1>
        <p className="text-xs text-white/50">Tune score weights, required roles, and skill overlays for candidate discovery matchmaking.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="p-6 bg-[#12121A]/70 border border-white/5 rounded-3xl space-y-6 shadow-xl">
          {/* Readiness Score Threshold */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-xs font-black uppercase text-white/80"><Trophy className="w-4 h-4 text-[#FF6B6B]" /> Min Readiness Threshold</span>
              <span className="text-[#FF6B6B] text-xs font-black">{minScoreThreshold}% Score</span>
            </div>
            <p className="text-[10px] text-white/40 leading-tight">Candidates must meet or exceed this placement readiness grade to qualify for full match bonus points.</p>
            <input
              type="range"
              min="0"
              max="100"
              value={minScoreThreshold}
              onChange={(e) => setMinScoreThreshold(Number(e.target.value))}
              className="w-full accent-[#FF6B6B]"
            />
          </div>

          {/* Preferred Roles tag input */}
          <div className="space-y-3">
            <label className="flex items-center gap-1.5 text-xs font-black uppercase text-white/80"><Briefcase className="w-4 h-4 text-[#FF6B6B]" /> Target Professional Roles</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={roleInput}
                onChange={(e) => setRoleInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addRole())}
                placeholder="Software Engineer, Frontend Developer..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#0A0A0F]/60 border border-white/5 focus:border-[#FF6B6B]/40 text-xs text-white placeholder-white/20 focus:outline-none transition-all"
              />
              <button
                type="button"
                onClick={addRole}
                className="p-3 bg-[#FF6B6B]/10 hover:bg-[#FF6B6B]/15 border border-[#FF6B6B]/20 text-[#FF6B6B] rounded-xl flex items-center justify-center cursor-pointer transition-all"
              >
                <Plus className="w-4.5 h-4.5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {preferredRoles.map((role) => (
                <span key={role} className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#FF6B6B]/10 border border-[#FF6B6B]/20 text-[#FF6B6B] rounded-lg text-[10px] font-bold">
                  {role}
                  <button type="button" onClick={() => removeRole(role)} className="hover:text-white cursor-pointer border-none bg-transparent p-0"><X className="w-3 h-3" /></button>
                </span>
              ))}
            </div>
          </div>

          {/* Required Skills tag input */}
          <div className="space-y-3">
            <label className="flex items-center gap-1.5 text-xs font-black uppercase text-white/80"><Sparkles className="w-4 h-4 text-[#FF6B6B]" /> Mandatory Skill Tags</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addSkill())}
                placeholder="React, AWS, Python, Docker..."
                className="flex-1 px-4 py-2.5 rounded-xl bg-[#0A0A0F]/60 border border-white/5 focus:border-[#FF6B6B]/40 text-xs text-white placeholder-white/20 focus:outline-none transition-all"
              />
              <button
                type="button"
                onClick={addSkill}
                className="p-3 bg-[#FF6B6B]/10 hover:bg-[#FF6B6B]/15 border border-[#FF6B6B]/20 text-[#FF6B6B] rounded-xl flex items-center justify-center cursor-pointer transition-all"
              >
                <Plus className="w-4.5 h-4.5" />
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {requiredSkills.map((skill) => (
                <span key={skill} className="inline-flex items-center gap-1 px-2.5 py-1 bg-white/5 border border-white/10 text-white/80 rounded-lg text-[10px] font-bold">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)} className="hover:text-white cursor-pointer border-none bg-transparent p-0"><X className="w-3 h-3" /></button>
                </span>
              ))}
            </div>
          </div>

          {/* Target Years */}
          <div className="space-y-3">
            <label className="flex items-center gap-1.5 text-xs font-black uppercase text-[#FF6B6B]"><SlidersHorizontal className="w-4 h-4" /> Targeted Student Batches</label>
            <div className="flex gap-4">
              {[3, 4].map((year) => {
                const isActive = graduationYears.includes(year);
                return (
                  <button
                    key={year}
                    type="button"
                    onClick={() => handleYearToggle(year)}
                    className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      isActive 
                        ? "bg-[#FF6B6B]/10 border-[#FF6B6B] text-[#FF6B6B]" 
                        : "bg-[#0A0A0F]/60 border-white/5 text-white/50 hover:text-white"
                    }`}
                  >
                    3rd & 4th Year (Batch {year})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Action Row */}
        <div className="flex items-center justify-between">
          <div>
            {success && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xs font-bold text-emerald-400"
              >
                Match parameters saved successfully ✓
              </motion.span>
            )}
          </div>
          <button
            type="submit"
            disabled={saving}
            className="px-6 py-3 bg-gradient-to-r from-[#FF6B6B] to-[#FF8E8E] hover:shadow-[0_0_20px_rgba(255,107,107,0.3)] text-white text-xs font-black uppercase tracking-wider rounded-2xl transition-all cursor-pointer border-none"
          >
            {saving ? "Saving Preferences..." : "Save Match Settings"}
          </button>
        </div>
      </form>
    </div>
  );
}
