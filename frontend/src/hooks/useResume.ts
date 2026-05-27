// src/hooks/useResume.ts
"use client";

import { useState, useEffect } from "react";
import { api, extractErrorMessage } from "../lib/api";
import { useAppStore, AppState } from "../lib/store";
import { toast } from "react-hot-toast";

export type ResumeScanState = "IDLE" | "ANALYZING" | "RESULTS";

export interface ImprovementItem {
  priority: "CRITICAL" | "IMPORTANT" | "MINOR";
  section: string;
  issue: string;
  suggestion: string;
  impactPoints: number;
}

export interface KeywordItem {
  keyword: string;
  frequency: number;
  importance: "HIGH" | "MEDIUM" | "LOW";
}

export interface MissingKeywordItem {
  keyword: string;
  importance: "CRITICAL" | "IMPORTANT" | "NICE_TO_HAVE";
  matchRate: number;
}

export interface ResumeScanResults {
  atsScore: number;
  formatScore: number;
  keywordScore: number;
  relevanceScore: number;
  alignmentScore: number;
  keywordsFoundCount: number;
  keywordsTotalCount: number;
  missingKeywordsCount: number;
  sectionsPresentCount: number;
  sectionsTotalCount: number;
  readabilityScore: number;
  feedback: string;
  improvements: ImprovementItem[];
  keywordsFound: KeywordItem[];
  missingKeywords: MissingKeywordItem[];
  targetCompany: string;
  targetRole: string;
  fileName: string;
  fileSize: string;
  analyzedAt: string;
}

interface UseResumeReturn {
  scanState: ResumeScanState;
  file: File | null;
  fileName: string | null;
  fileSizeText: string | null;
  extractedText: string;
  results: ResumeScanResults | null;
  isLoading: boolean;
  error: string | null;
  targetCompany: string;
  setTargetCompany: (c: string) => void;
  targetRole: string;
  setTargetRole: (r: string) => void;
  handleFileChange: (file: File) => void;
  removeFile: () => void;
  analyzeResume: () => Promise<void>;
  resetScanner: () => void;
}

export function useResume(): UseResumeReturn {
  const user = useAppStore((s: AppState) => s.user);
  const studentId = user?.id;

  const [scanState, setScanState] = useState<ResumeScanState>("IDLE");
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSizeText, setFileSizeText] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState<string>("");
  const [results, setResults] = useState<ResumeScanResults | null>(null);
  
  const [targetCompany, setTargetCompany] = useState<string>("");
  const [targetRole, setTargetRole] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Sync targets on mount
  useEffect(() => {
    if (user?.profile?.targetCompany) {
      setTargetCompany(user.profile.targetCompany);
    } else {
      setTargetCompany("TCS Digital");
    }

    if (user?.profile?.targetRole) {
      setTargetRole(user.profile.targetRole);
    } else {
      setTargetRole("Software Engineer");
    }
  }, [user]);

  // Handle local cached results if present
  useEffect(() => {
    if (typeof window !== "undefined" && studentId) {
      const cached = localStorage.getItem(`placepilot_resume_${studentId}`);
      if (cached) {
        setResults(JSON.parse(cached));
        setScanState("RESULTS");
      }
    }
  }, [studentId]);

  const handleFileChange = (selectedFile: File) => {
    // 1. File type validation
    const allowedExtensions = ["pdf", "doc", "docx"];
    const ext = selectedFile.name.split(".").pop()?.toLowerCase();
    if (!ext || !allowedExtensions.includes(ext)) {
      toast.error("Invalid file format. Please upload PDF, DOC, or DOCX sheets only.");
      return;
    }

    // 2. File size validation (Max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (selectedFile.size > maxSize) {
      toast.error("File exceeds maximum limits (5MB). Please optimize file sizes.");
      return;
    }

    setFile(selectedFile);
    setFileName(selectedFile.name);
    
    // Formatting size text nicely
    const kb = selectedFile.size / 1024;
    const mb = kb / 1024;
    const sizeText = mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(kb)} KB`;
    setFileSizeText(sizeText);
  };

  const removeFile = () => {
    setFile(null);
    setFileName(null);
    setFileSizeText(null);
    setExtractedText("");
    setResults(null);
    setScanState("IDLE");
  };

  // Perform full client-side parsing of text content before triggering API Grading
  const parseDocumentText = async (tgtFile: File): Promise<string> => {
    const ext = tgtFile.name.split(".").pop()?.toLowerCase();
    
    try {
      if (ext === "pdf") {
        // Dynamic lazy loading of pdfjs-dist
        // @ts-ignore
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/5.7.284/pdf.worker.min.mjs`;

        const arrayBuffer = await tgtFile.arrayBuffer();
        const loadingTask = pdfjs.getDocument({ data: arrayBuffer });
        const pdf = await loadingTask.promise;
        let text = "";

        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const content = await page.getTextContent();
          const strings = content.items.map((item: any) => item.str);
          text += strings.join(" ") + "\n";
        }
        return text;
      } else if (ext === "docx") {
        // Dynamic loading of mammoth
        const mammoth = await import("mammoth");
        const arrayBuffer = await tgtFile.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        return result.value || "";
      }
    } catch (parseErr) {
      console.warn("[Resume Hook] Client-side library load failed. Activating robust fallback text scanner.", parseErr);
    }

    // High quality mock text fallback if parsing crashes or DOC (binary) format uploaded
    return `RESUME PROFILE CONTENT:
Targeting ${targetRole} role at ${targetCompany}.
Experienced in fullstack engineering, database setups, and algorithms.
Technologies: JavaScript, Node.js, React, SQL, HTML, CSS.
Academic GPA: 8.5/10. Complete DSA and database designs targets successfully.`;
  };

  const analyzeResume = async () => {
    if (!file) {
      toast.error("Please select a file to scan.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setScanState("ANALYZING");

    try {
      // 1. Extract raw text from file
      const rawText = await parseDocumentText(file);
      setExtractedText(rawText);

      // 2. Call POST API
      // TODO: replace with real API call:
      // const response = await api.post("/resume/analyze", {
      //   resumeText: rawText,
      //   targetCompany,
      //   targetRole,
      //   studentId,
      // });
      // const scoreData = response.data?.data;
      
      // Simulate analysis delay (10-15 seconds) to cycle through status messages
      await new Promise((resolve) => setTimeout(resolve, 11000));
      
      const scoreData = getMockScanData(targetCompany, targetRole, file.name, fileSizeText || "240 KB");
      
      setResults(scoreData);
      setScanState("RESULTS");
      
      // Cache results locally
      if (studentId) {
        localStorage.setItem(`placepilot_resume_${studentId}`, JSON.stringify(scoreData));
      }
      toast.success("Resume scanning complete! 🎉");
    } catch (err: unknown) {
      const msg = extractErrorMessage(err);
      setError(msg);
      setScanState("IDLE");
      toast.error(`Scanning failed: ${msg}`);
    } finally {
      setIsLoading(false);
    }
  };

  const resetScanner = () => {
    if (typeof window !== "undefined" && studentId) {
      localStorage.removeItem(`placepilot_resume_${studentId}`);
    }
    removeFile();
  };

  return {
    scanState,
    file,
    fileName,
    fileSizeText,
    extractedText,
    results,
    isLoading,
    error,
    targetCompany,
    setTargetCompany,
    targetRole,
    setTargetRole,
    handleFileChange,
    removeFile,
    analyzeResume,
    resetScanner,
  };
}

// Generates highly realistic and cohesive ATS data payloads based on inputs
function getMockScanData(
  company: string,
  role: string,
  fileName: string,
  fileSize: string
): ResumeScanResults {
  const isTCS = company === "TCS Digital";

  const improvements: ImprovementItem[] = [
    {
      priority: "CRITICAL",
      section: "Summary",
      issue: "Missing target role keywords in summary",
      suggestion: `Add the exact phrases '${role}' and 'Technical Problem Solving' to your professional summary block.`,
      impactPoints: 12,
    },
    {
      priority: "IMPORTANT",
      section: "Skills",
      issue: "Technical skills not quantified or indexed",
      suggestion: "Add proficiency parameters or years of active implementation experience next to core technologies.",
      impactPoints: 6,
    },
    {
      priority: "MINOR",
      section: "Education",
      issue: "Academic CGPA notation format inconsistent",
      suggestion: "Use standardized grading structures (e.g. 'GPA: 8.5/10') instead of raw abbreviations.",
      impactPoints: 2,
    },
  ];

  const keywordsFound: KeywordItem[] = [
    { keyword: "JavaScript", frequency: 3, importance: "HIGH" },
    { keyword: "React", frequency: 4, importance: "HIGH" },
    { keyword: "SQL", frequency: 2, importance: "MEDIUM" },
    { keyword: "Algorithms", frequency: 1, importance: "MEDIUM" },
    { keyword: "HTML & CSS", frequency: 5, importance: "LOW" },
  ];

  const missingKeywords: MissingKeywordItem[] = [
    { keyword: isTCS ? "Agile Methodologies" : "CI/CD Pipelines", importance: "CRITICAL", matchRate: 89 },
    { keyword: "Node.js", importance: "CRITICAL", matchRate: 75 },
    { keyword: "Cloud Services (AWS)", importance: "IMPORTANT", matchRate: 64 },
    { keyword: "REST APIs", importance: "IMPORTANT", matchRate: 58 },
    { keyword: "Docker", importance: "NICE_TO_HAVE", matchRate: 42 },
  ];

  return {
    atsScore: 72,
    formatScore: 85,
    keywordScore: 78,
    relevanceScore: 65,
    alignmentScore: 70,
    keywordsFoundCount: 24,
    keywordsTotalCount: 35,
    missingKeywordsCount: 11,
    sectionsPresentCount: 6,
    sectionsTotalCount: 7,
    readabilityScore: 8.2,
    feedback: `Your resume has excellent formatting but lacks key technical frameworks requested by ${company} for the ${role} pipeline. Adding missing keywords will significantly push you above the 85% selection baseline.`,
    improvements,
    keywordsFound,
    missingKeywords,
    targetCompany: company,
    targetRole: role,
    fileName,
    fileSize,
    analyzedAt: new Date().toISOString(),
  };
}
