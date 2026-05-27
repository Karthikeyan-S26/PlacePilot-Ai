// src/hooks/useSettings.ts
"use client";

import { useState, useEffect } from "react";
import { useAppStore, AppState } from "../lib/store";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { Profile } from "../types/index";

export type SettingsTabType = "profile" | "targets" | "notifications" | "security" | "appearance" | "danger";

export function useSettings() {
  const router = useRouter();
  const user = useAppStore((s: AppState) => s.user);
  const logout = useAppStore((s: AppState) => s.logout);
  const generateRoadmap = useAppStore((s: AppState) => s.generateRoadmap);

  const [activeTab, setActiveTab] = useState<SettingsTabType>("profile");
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // 1. Profile States
  const [profileName, setProfileName] = useState("");
  const [profilePhone, setProfilePhone] = useState("");
  const [profileCollege, setProfileCollege] = useState("");
  const [profileYear, setProfileYear] = useState<number>(3);
  const [profileBranch, setProfileBranch] = useState("");
  const [profileGpa, setProfileGpa] = useState<number>(8.0);
  const [profileSkills, setProfileSkills] = useState<string[]>([]);

  // 2. Targets States
  const [targetCompanies, setTargetCompanies] = useState<string[]>([]);
  const [targetRole, setTargetRole] = useState<string>("");
  const [showTargetModal, setShowTargetModal] = useState(false);

  // 3. Notifications States (Optimistic toggles)
  const [notifStreak, setNotifStreak] = useState(true);
  const [notifStreakTime, setNotifStreakTime] = useState("08:00 PM");
  const [notifAssessment, setNotifAssessment] = useState(true);
  const [notifWeekly, setNotifWeekly] = useState(false);
  const [notifFeatures, setNotifFeatures] = useState(true);
  const [notifPatterns, setNotifPatterns] = useState(true);

  // 4. Security States
  const [currPassword, setCurrPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confPassword, setConfPassword] = useState("");
  const [twoFactor, setTwoFactor] = useState(false);
  const [activeSessions, setActiveSessions] = useState([
    { id: "s1", device: "Monitor", browser: "Chrome on Windows", location: "Chennai, IN", activeNow: true },
    { id: "s2", device: "Phone", browser: "Safari on iPhone", location: "Mumbai, IN", activeNow: false, date: "2 days ago" },
  ]);

  // 5. Appearance States (Saved to local UI slices)
  const [showStreakTopbar, setShowStreakTopbar] = useState(true);
  const [showXpTopbar, setShowXpTopbar] = useState(true);
  const [compactSidebar, setCompactSidebar] = useState(false);
  const [showTasksReminder, setShowTasksReminder] = useState(true);
  const [fontSize, setFontSize] = useState<"small" | "medium" | "large">("medium");

  // Sync profile details on mount
  useEffect(() => {
    if (user?.profile) {
      const p = user.profile;
      setProfileName(p.name || "");
      setProfilePhone(""); // simulated
      setProfileCollege(p.collegeName || "");
      setProfileYear(p.year || 3);
      setProfileBranch(p.branch || "");
      setProfileGpa(p.gpa || 8.0);
      setProfileSkills(p.skills || []);

      setTargetCompanies(p.targetCompany ? [p.targetCompany] : ["TCS"]);
      setTargetRole(p.targetRole || "Software Engineer");
    }
  }, [user]);

  // Load Appearance preferences from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("placepilot_ui_prefs");
      if (stored) {
        const parsed = JSON.parse(stored);
        setShowStreakTopbar(parsed.showStreakTopbar ?? true);
        setShowXpTopbar(parsed.showXpTopbar ?? true);
        setCompactSidebar(parsed.compactSidebar ?? false);
        setShowTasksReminder(parsed.showTasksReminder ?? true);
        setFontSize(parsed.fontSize ?? "medium");
      }
    }
  }, []);

  // Save Appearance Preferences Helper
  const saveAppearancePref = (key: string, val: any) => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("placepilot_ui_prefs");
      const current = stored ? JSON.parse(stored) : {};
      const updated = { ...current, [key]: val };
      localStorage.setItem("placepilot_ui_prefs", JSON.stringify(updated));
    }
  };

  // Profile Save handler
  const saveProfile = async () => {
    if (!profileName.trim()) {
      toast.error("Name cannot be empty.");
      return;
    }
    setIsLoading(true);

    try {
      // Simulate API lag
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const updatedProfile: Profile = {
        id: user?.profile?.id || "p1",
        userId: user?.profile?.userId || user?.id || "u1",
        name: profileName,
        collegeName: profileCollege,
        year: profileYear,
        branch: profileBranch,
        skills: profileSkills,
        gpa: profileGpa,
        targetRole: user?.profile?.targetRole || null,
        targetCompany: user?.profile?.targetCompany || null,
      };

      // Zustand optimistic state updates
      const updatedUser = { ...user!, profile: updatedProfile };
      useAppStore.setState({ user: updatedUser });

      if (typeof window !== "undefined") {
        localStorage.setItem("placepilot_user", JSON.stringify(updatedUser));
      }

      toast.success("Profile details updated successfully! ✅");
    } catch (err) {
      console.error(err);
      toast.error("Failed to update profile details.");
    } finally {
      setIsLoading(false);
    }
  };

  // Target Update execution (after modal confirm)
  const executeTargetsUpdate = async () => {
    setShowTargetModal(false);
    setIsLoading(true);

    try {
      // Simulate target saving API delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const selectedCompany = targetCompanies[0] || "TCS";
      const updatedProfile: Profile = {
        ...(user?.profile || { id: "p1", userId: user?.id || "u1" }),
        targetCompany: selectedCompany,
        targetRole: targetRole,
      } as any;

      const updatedUser = { ...user!, profile: updatedProfile };
      useAppStore.setState({ user: updatedUser });

      if (typeof window !== "undefined") {
        localStorage.setItem("placepilot_user", JSON.stringify(updatedUser));
      }

      // Trigger learning tree regeneration
      toast.loading("Regenerating Placement Roadmap...", { id: "roadmap-regen" });
      await generateRoadmap(selectedCompany, targetRole);
      
      toast.dismiss("roadmap-regen");
      toast.success("Roadmap regenerated successfully! redirecting... 🎯");
      
      router.push("/dashboard/roadmap");
    } catch (err) {
      toast.dismiss("roadmap-regen");
      console.error(err);
      toast.error("Roadmap regeneration crashed. Please try manually.");
    } finally {
      setIsLoading(false);
    }
  };

  // Change Password handler
  const savePassword = async () => {
    if (!currPassword || !newPassword || !confPassword) {
      toast.error("Please fill in all password fields.");
      return;
    }
    if (newPassword !== confPassword) {
      toast.error("Confirm password does not match new password.");
      return;
    }
    setIsLoading(true);

    try {
      // Simulate credential change API lag
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setCurrPassword("");
      setNewPassword("");
      setConfPassword("");
      toast.success("Password updated successfully! ✅");
    } catch (err) {
      console.error(err);
      toast.error("Invalid current password credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  // Revoke Session session handler
  const revokeSession = (id: string) => {
    setActiveSessions((prev) => prev.filter((s) => s.id !== id));
    toast.success("Session revoked successfully! 🔐");
  };

  // Danger actions: Clear progress
  const clearProgress = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      toast.success("All roadmap progress, assessment scores, and XP cleared successfully! 🧼");
      router.push("/dashboard/roadmap");
    } catch (err) {
      console.error(err);
      toast.error("Could not reset progress.");
    } finally {
      setIsLoading(false);
    }
  };

  // Danger actions: Delete profile
  const deleteAccount = async () => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2500));
      toast.success("Your PlacePilot profile and data have been deleted permanently. Farewell!");
      logout();
      router.push("/");
    } catch (err) {
      console.error(err);
      toast.error("Account deletion failed.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    activeTab,
    setActiveTab,
    isLoading,
    
    // Profile
    profileName,
    setProfileName,
    profilePhone,
    setProfilePhone,
    profileCollege,
    setProfileCollege,
    profileYear,
    setProfileYear,
    profileBranch,
    setProfileBranch,
    profileGpa,
    setProfileGpa,
    profileSkills,
    setProfileSkills,
    saveProfile,
    
    // Targets
    targetCompanies,
    setTargetCompanies,
    targetRole,
    setTargetRole,
    showTargetModal,
    setShowTargetModal,
    executeTargetsUpdate,
    
    // Notifications
    notifStreak,
    setNotifStreak: (val: boolean) => {
      setNotifStreak(val);
      toast.success(`Streak reminder ${val ? "enabled" : "disabled"}!`);
    },
    notifStreakTime,
    setNotifStreakTime: (val: string) => {
      setNotifStreakTime(val);
      toast.success(`Reminder time set to ${val}!`);
    },
    notifAssessment,
    setNotifAssessment: (val: boolean) => {
      setNotifAssessment(val);
      toast.success(`Assessment reminders ${val ? "enabled" : "disabled"}!`);
    },
    notifWeekly,
    setNotifWeekly: (val: boolean) => {
      setNotifWeekly(val);
      toast.success(`Weekly progress reports ${val ? "enabled" : "disabled"}!`);
    },
    notifFeatures,
    setNotifFeatures: (val: boolean) => {
      setNotifFeatures(val);
      toast.success(`New feature updates ${val ? "enabled" : "disabled"}!`);
    },
    notifPatterns,
    setNotifPatterns: (val: boolean) => {
      setNotifPatterns(val);
      toast.success(`Hiring pattern change alerts ${val ? "enabled" : "disabled"}!`);
    },

    // Security
    currPassword,
    setCurrPassword,
    newPassword,
    setNewPassword,
    confPassword,
    setConfPassword,
    savePassword,
    twoFactor,
    setTwoFactor: (val: boolean) => {
      // simulated toggling
      if (val) {
        toast.error("Two-factor authentication setup is coming soon! 🔐");
      } else {
        setTwoFactor(false);
      }
    },
    activeSessions,
    revokeSession,
    
    // Appearance
    showStreakTopbar,
    setShowStreakTopbar: (val: boolean) => {
      setShowStreakTopbar(val);
      saveAppearancePref("showStreakTopbar", val);
      toast.success(`Streak visibility ${val ? "shown" : "hidden"}!`);
    },
    showXpTopbar,
    setShowXpTopbar: (val: boolean) => {
      setShowXpTopbar(val);
      saveAppearancePref("showXpTopbar", val);
      toast.success(`XP visibility ${val ? "shown" : "hidden"}!`);
    },
    compactSidebar,
    setCompactSidebar: (val: boolean) => {
      setCompactSidebar(val);
      saveAppearancePref("compactSidebar", val);
      toast.success(`Compact sidebar ${val ? "enabled" : "disabled"}!`);
    },
    showTasksReminder,
    setShowTasksReminder: (val: boolean) => {
      setShowTasksReminder(val);
      saveAppearancePref("showTasksReminder", val);
      toast.success(`Tasks reminder ${val ? "shown" : "hidden"}!`);
    },
    fontSize,
    setFontSize: (val: typeof fontSize) => {
      setFontSize(val);
      saveAppearancePref("fontSize", val);
      toast.success(`Text size scaled to ${val}!`);
    },

    // Danger
    clearProgress,
    deleteAccount,
  };
}
