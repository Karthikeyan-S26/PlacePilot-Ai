// src/app/dashboard/settings/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useAppStore, AppState } from "../../../lib/store";
import { useSettings } from "../../../hooks/useSettings";
import SettingsLayout from "../../../components/dashboard/settings/SettingsLayout";
import ProfileSettings from "../../../components/dashboard/settings/ProfileSettings";
import TargetSettings from "../../../components/dashboard/settings/TargetSettings";
import NotificationSettings from "../../../components/dashboard/settings/NotificationSettings";
import SecuritySettings from "../../../components/dashboard/settings/SecuritySettings";
import AppearanceSettings from "../../../components/dashboard/settings/AppearanceSettings";
import DangerZone from "../../../components/dashboard/settings/DangerZone";
import SettingsSkeleton from "../../../components/dashboard/settings/SettingsSkeleton";
import { motion, AnimatePresence } from "framer-motion";

export default function SettingsPage() {
  const user = useAppStore((s: AppState) => s.user);
  const loadUserFromStorage = useAppStore((s: AppState) => s.loadUserFromStorage);
  
  const [localLoading, setLocalLoading] = useState(true);

  // Sync user from localStorage on mount
  useEffect(() => {
    loadUserFromStorage();
    // Simulate a brief loading sequence for skeletons aesthetics (600ms)
    const timer = setTimeout(() => {
      setLocalLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, [loadUserFromStorage]);

  const {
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
    setNotifStreak,
    notifStreakTime,
    setNotifStreakTime,
    notifAssessment,
    setNotifAssessment,
    notifWeekly,
    setNotifWeekly,
    notifFeatures,
    setNotifFeatures,
    notifPatterns,
    setNotifPatterns,

    // Security
    currPassword,
    setCurrPassword,
    newPassword,
    setNewPassword,
    confPassword,
    setConfPassword,
    savePassword,
    twoFactor,
    setTwoFactor,
    activeSessions,
    revokeSession,
    
    // Appearance
    showStreakTopbar,
    setShowStreakTopbar,
    showXpTopbar,
    setShowXpTopbar,
    compactSidebar,
    setCompactSidebar,
    showTasksReminder,
    setShowTasksReminder,
    fontSize,
    setFontSize,

    // Danger
    clearProgress,
    deleteAccount,
  } = useSettings();

  if (localLoading || !user) {
    return (
      <main className="min-h-screen bg-[#0A0A0F] p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        <div className="space-y-1.5">
          <div className="h-8 bg-white/5 rounded-lg w-1/4 animate-pulse" />
          <div className="h-4 bg-white/5 rounded-lg w-1/2 animate-pulse mt-1" />
        </div>
        <SettingsSkeleton />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0A0A0F] p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      
      {/* Page header titles (rendered inside Settings tab layouts dynamically if needed, but let's keep it here globally) */}
      <div className="space-y-1.5 border-b border-white/5 pb-6 text-white select-none">
        <h1 className="text-3xl font-black tracking-tight">
          Settings ⚙️
        </h1>
        <p className="text-sm text-white/50 leading-relaxed font-medium">
          Customize your PlacePilot credentials, learning metrics, target companies, and theme layouts.
        </p>
      </div>

      {/* Tabbed Layout wrapper */}
      <SettingsLayout activeTab={activeTab} setActiveTab={setActiveTab}>
        <AnimatePresence mode="wait">
          
          {/* Profile tab view */}
          {activeTab === "profile" && (
            <motion.div
              key="tab-profile"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <ProfileSettings
                name={profileName}
                setName={setProfileName}
                phone={profilePhone}
                setPhone={setProfilePhone}
                college={profileCollege}
                setCollege={setProfileCollege}
                year={profileYear}
                setYear={setProfileYear}
                branch={profileBranch}
                setBranch={setProfileBranch}
                gpa={profileGpa}
                setGpa={setProfileGpa}
                skills={profileSkills}
                setSkills={setProfileSkills}
                onSave={saveProfile}
                isLoading={isLoading}
                userEmail={user.email}
              />
            </motion.div>
          )}

          {/* Targets tab view */}
          {activeTab === "targets" && (
            <motion.div
              key="tab-targets"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <TargetSettings
                companies={targetCompanies}
                setCompanies={setTargetCompanies}
                role={targetRole}
                setRole={setTargetRole}
                onSave={executeTargetsUpdate}
                isLoading={isLoading}
                showModal={showTargetModal}
                setShowModal={setShowTargetModal}
              />
            </motion.div>
          )}

          {/* Notifications tab view */}
          {activeTab === "notifications" && (
            <motion.div
              key="tab-notifications"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <NotificationSettings
                streakReminder={notifStreak}
                setStreakReminder={setNotifStreak}
                streakTime={notifStreakTime}
                setStreakTime={setNotifStreakTime}
                assessmentReminder={notifAssessment}
                setAssessmentReminder={setNotifAssessment}
                weeklyReport={notifWeekly}
                setWeeklyReport={setNotifWeekly}
                featureUpdates={notifFeatures}
                setFeatureUpdates={setNotifFeatures}
                patternUpdates={notifPatterns}
                setPatternUpdates={setNotifPatterns}
              />
            </motion.div>
          )}

          {/* Security tab view */}
          {activeTab === "security" && (
            <motion.div
              key="tab-security"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <SecuritySettings
                currPass={currPassword}
                setCurrPass={setCurrPassword}
                newPass={newPassword}
                setNewPass={setNewPassword}
                confPass={confPassword}
                setConfPass={setConfPassword}
                onSavePassword={savePassword}
                isLoading={isLoading}
                twoFactor={twoFactor}
                setTwoFactor={setTwoFactor}
                activeSessions={activeSessions}
                onRevokeSession={revokeSession}
              />
            </motion.div>
          )}

          {/* Appearance tab view */}
          {activeTab === "appearance" && (
            <motion.div
              key="tab-appearance"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <AppearanceSettings
                showStreakTopbar={showStreakTopbar}
                setShowStreakTopbar={setShowStreakTopbar}
                showXpTopbar={showXpTopbar}
                setShowXpTopbar={setShowXpTopbar}
                compactSidebar={compactSidebar}
                setCompactSidebar={setCompactSidebar}
                showTasksReminder={showTasksReminder}
                setShowTasksReminder={setShowTasksReminder}
                fontSize={fontSize}
                setFontSize={setFontSize}
              />
            </motion.div>
          )}

          {/* Danger zone tab view */}
          {activeTab === "danger" && (
            <motion.div
              key="tab-danger"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <DangerZone
                onClearProgress={clearProgress}
                onDeleteAccount={deleteAccount}
                isLoading={isLoading}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </SettingsLayout>

    </main>
  );
}
