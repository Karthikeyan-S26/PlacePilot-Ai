// src/app/recruiter/layout.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { 
  Users, 
  Settings as SettingsIcon, 
  Send, 
  LogOut, 
  LayoutDashboard, 
  Briefcase,
  UserCheck
} from "lucide-react";

export default function RecruiterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [recruiterName, setRecruiterName] = useState("");
  const [company, setCompany] = useState("");

  const isAuthPage = pathname === "/recruiter/login" || pathname === "/recruiter/register";

  useEffect(() => {
    const token = localStorage.getItem("recruiterToken");
    const storedName = localStorage.getItem("recruiterName") || "Recruiter";
    const storedCompany = localStorage.getItem("recruiterCompany") || "Company";

    setRecruiterName(storedName);
    setCompany(storedCompany);

    if (!token && !isAuthPage) {
      router.push("/recruiter/login");
    } else {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, [pathname, isAuthPage, router]);

  const handleLogout = () => {
    localStorage.removeItem("recruiterToken");
    localStorage.removeItem("recruiterName");
    localStorage.removeItem("recruiterCompany");
    router.push("/recruiter/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] text-white flex items-center justify-center">
        <div className="relative flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full border-t-2 border-r-2 border-[#FF6B6B] animate-spin" />
          <p className="text-white/60 text-xs font-bold uppercase tracking-widest animate-pulse">Loading Recruiter Portal...</p>
        </div>
      </div>
    );
  }

  if (isAuthPage) {
    return <>{children}</>;
  }

  const navItems = [
    { label: "Dashboard", href: "/recruiter/dashboard", icon: LayoutDashboard },
    { label: "Talent Discovery", href: "/recruiter/talent", icon: Users },
    { label: "Reveal Requests", href: "/recruiter/requests", icon: Send },
    { label: "Hiring Settings", href: "/recruiter/settings", icon: SettingsIcon },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex">
      {/* Sidebar Desktop */}
      <aside className="w-64 border-r border-white/5 bg-[#0F0F16]/90 hidden md:flex flex-col justify-between shrink-0">
        <div>
          <div className="p-6 border-b border-white/5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#FF6B6B] to-[#FF8E8E] flex items-center justify-center shadow-[0_0_15px_rgba(255,107,107,0.3)]">
              <Briefcase className="w-4.5 h-4.5 text-white" />
            </div>
            <div>
              <span className="font-black text-sm tracking-wider uppercase bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">PlacePilot</span>
              <span className="text-[#FF6B6B] text-[10px] font-black uppercase tracking-wider block leading-none">Recruiter</span>
            </div>
          </div>

          <div className="p-4 border-b border-white/5 bg-white/[0.02]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#FF6B6B]/10 border border-[#FF6B6B]/20 flex items-center justify-center text-[#FF6B6B] font-bold text-sm">
                {recruiterName.charAt(0)}
              </div>
              <div className="overflow-hidden">
                <p className="text-xs font-bold truncate">{recruiterName}</p>
                <p className="text-[10px] text-[#FF6B6B] font-semibold truncate">{company}</p>
              </div>
            </div>
          </div>

          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold transition-all relative ${
                    isActive 
                      ? "text-white shadow-[0_0_15px_rgba(255,107,107,0.05)] border border-white/5" 
                      : "text-white/60 hover:text-white hover:bg-white/[0.02]"
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="recruiterActiveNavGlow"
                      className="absolute inset-0 bg-[#FF6B6B]/10 border-l-2 border-[#FF6B6B] rounded-xl -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon className={`w-4 h-4 ${isActive ? "text-[#FF6B6B]" : "text-white/40"}`} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold text-rose-400 hover:text-rose-300 hover:bg-rose-500/5 transition-all border border-transparent hover:border-rose-500/10 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Exit Portal
          </button>
        </div>
      </aside>

      {/* Main Panel */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Navigation Header */}
        <header className="md:hidden border-b border-white/5 bg-[#0F0F16]/90 p-4 flex items-center justify-between z-30">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[#FF6B6B] flex items-center justify-center">
              <Briefcase className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-black text-xs uppercase tracking-wider">PlacePilot</span>
          </div>

          <div className="flex items-center gap-1.5">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`p-2 rounded-lg transition-all ${
                    isActive ? "text-[#FF6B6B] bg-[#FF6B6B]/10" : "text-white/60 hover:text-white"
                  }`}
                  title={item.label}
                >
                  <Icon className="w-4 h-4" />
                </Link>
              );
            })}
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 transition-all cursor-pointer"
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
