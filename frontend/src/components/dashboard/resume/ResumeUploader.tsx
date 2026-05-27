// src/components/dashboard/resume/ResumeUploader.tsx
"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, Trash2, ArrowRight, Shield } from "lucide-react";
import { toast } from "react-hot-toast";

interface ResumeUploaderProps {
  file: File | null;
  fileName: string | null;
  fileSizeText: string | null;
  handleFileChange: (file: File) => void;
  removeFile: () => void;
  targetCompany: string;
  setTargetCompany: (c: string) => void;
  targetRole: string;
  setTargetRole: (r: string) => void;
  onAnalyze: () => void;
}

export default function ResumeUploader({
  file,
  fileName,
  fileSizeText,
  handleFileChange,
  removeFile,
  targetCompany,
  setTargetCompany,
  targetRole,
  setTargetRole,
  onAnalyze,
}: ResumeUploaderProps) {
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const companiesList = ["TCS Digital", "Zoho Product", "Infosys Systems", "Capgemini", "Amazon"];
  const rolesList = ["Software Engineer", "Frontend Developer", "Backend Engineer", "Full Stack Developer", "Data Analyst"];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileChange(droppedFile);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      handleFileChange(selectedFile);
    }
  };

  return (
    <div className="w-full max-w-xl mx-auto space-y-6 text-white select-none">
      
      {/* 1. DASHED FILE DROPZONE */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={!file ? triggerFileInput : undefined}
        className={`w-full h-72 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center p-6 text-center transition-all duration-300 relative overflow-hidden backdrop-blur-xl ${
          file ? "cursor-default border-[#00D4AA]/25 bg-[#12121A]/40" : "cursor-pointer"
        } ${
          isDragOver
            ? "border-[#6C63FF] bg-[#6C63FF]/5 scale-[1.01]"
            : file
            ? ""
            : "border-white/10 bg-[#12121A]/60 hover:border-white/20"
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleInputChange}
          accept=".pdf,.doc,.docx"
          className="hidden"
        />

        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-4 flex flex-col items-center"
            >
              {/* Pulsing Upload Icon */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                className="w-16 h-16 rounded-full bg-[#6C63FF]/10 border border-[#6C63FF]/20 text-[#6C63FF] flex items-center justify-center"
              >
                <Upload className="w-6 h-6" />
              </motion.div>
              
              <div className="space-y-1">
                <p className="text-sm font-extrabold text-white">
                  Drop your resume here
                </p>
                <p className="text-xs text-white/50 font-bold">
                  or <span className="text-[#6C63FF] hover:underline">click to browse</span> files
                </p>
              </div>

              <div className="text-[10px] text-white/40 font-extrabold uppercase tracking-wide space-y-1">
                <p>Accepted formats: PDF, DOC, DOCX</p>
                <p>Maximum size: 5MB</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="selected"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-4 flex flex-col items-center w-full max-w-sm"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#00D4AA]/10 border border-[#00D4AA]/25 text-[#00D4AA] flex items-center justify-center">
                <FileText className="w-7 h-7" />
              </div>

              <div className="space-y-1 text-center w-full">
                <p className="text-sm font-extrabold text-white truncate px-4">
                  {fileName}
                </p>
                <p className="text-xs text-[#00D4AA] font-black uppercase">
                  {fileSizeText}
                </p>
              </div>

              {/* Trash/Remove Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeFile();
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-[#FF6B6B] text-xs font-black rounded-xl transition-all cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Remove Document
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. TARGET CONTEXT DROP-DOWNS */}
      <div className="bg-[#12121A]/60 border border-white/5 p-4 rounded-xl space-y-3 shadow relative overflow-hidden">
        <h4 className="text-xs font-black text-white uppercase tracking-wider flex items-center gap-1.5 pb-2 border-b border-white/5 select-none">
          <Shield className="w-4 h-4 text-primary" /> Target Prep Configuration:
        </h4>

        <div className="grid grid-cols-2 gap-4">
          {/* Target Company */}
          <div className="flex flex-col gap-1 w-full">
            <label className="text-[10px] font-bold text-white/50 uppercase select-none">
              Target Company
            </label>
            <select
              value={targetCompany}
              onChange={(e) => setTargetCompany(e.target.value)}
              className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-white/5 bg-[#0A0A0F]/60 text-white focus:border-primary/40 focus:outline-none transition-all cursor-pointer"
            >
              {companiesList.map((comp) => (
                <option key={comp} value={comp} className="bg-[#12121A] text-white">
                  {comp}
                </option>
              ))}
            </select>
          </div>

          {/* Target Role */}
          <div className="flex flex-col gap-1 w-full">
            <label className="text-[10px] font-bold text-white/50 uppercase select-none">
              Target Role
            </label>
            <select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full text-xs font-semibold px-3 py-2.5 rounded-xl border border-white/5 bg-[#0A0A0F]/60 text-white focus:border-primary/40 focus:outline-none transition-all cursor-pointer"
            >
              {rolesList.map((roleItem) => (
                <option key={roleItem} value={roleItem} className="bg-[#12121A] text-white">
                  {roleItem}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 3. CTA TRIGGER BUTTON */}
      <button
        type="button"
        disabled={!file}
        onClick={onAnalyze}
        className="w-full py-3.5 bg-gradient-to-r from-primary to-secondary disabled:from-gray-700 disabled:to-gray-800 disabled:text-white/30 text-white text-xs font-black rounded-xl uppercase tracking-wider transition-all shadow-lg hover:shadow-primary/10 flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed hover:scale-[1.01]"
      >
        Analyze My Resume <ArrowRight className="w-4 h-4" />
      </button>

    </div>
  );
}
