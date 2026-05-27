'use client';

import React, { useState, useEffect } from 'react';
import { Shield, Mail, Bell, HardDrive, ShieldCheck, MailWarning, Loader2, Save, UserCheck, Briefcase } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

export default function AdminSettings() {
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'recruiters' | 'data'>('profile');
  const [saving, setSaving] = useState(false);
  const [collegeName, setCollegeName] = useState('PlacePilot Institute of Technology');
  const [domainWhitelist, setDomainWhitelist] = useState('placepilot.ai, college.edu');
  const [emailDigest, setEmailDigest] = useState('weekly');
  const [alertsAtRisk, setAlertsAtRisk] = useState(true);
  const [alertsNewStudent, setAlertsNewStudent] = useState(true);

  // Recruiter approvals state
  const [recruiters, setRecruiters] = useState<any[]>([]);
  const [loadingRecruiters, setLoadingRecruiters] = useState(false);

  const fetchRecruiters = async () => {
    setLoadingRecruiters(true);
    const token = localStorage.getItem('adminToken');
    try {
      const response = await fetch('http://localhost:5000/api/admin/recruiters', {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setRecruiters(data.data);
      }
    } catch (err) {
      console.error(err);
      toast.error('Failed to sync recruiter directory');
    } finally {
      setLoadingRecruiters(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'recruiters') {
      fetchRecruiters();
    }
  }, [activeTab]);

  const handleUpdateRecruiterStatus = async (id: string, status: string) => {
    const token = localStorage.getItem('adminToken');
    try {
      const response = await fetch(`http://localhost:5000/api/admin/recruiters/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        toast.success(`Recruiter status updated to ${status}`);
        fetchRecruiters();
      } else {
        throw new Error(data.message);
      }
    } catch (err: any) {
      toast.error(err.message || 'Failed to update recruiter status');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success('System configurations successfully saved!');
    }, 1000);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <Toaster position="top-right" toastOptions={{ style: { background: '#12121A', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />

      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">System Settings</h1>
        <p className="text-gray-400 text-sm mt-1">Configure placement portal configurations, email whitelists, and digests</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Left Settings Tabs */}
        <div className="space-y-1.5 shrink-0 md:col-span-1">
          {[
            { id: 'profile', label: 'Institution Profile', icon: Shield },
            { id: 'notifications', label: 'Notification Alerts', icon: Bell },
            { id: 'recruiters', label: 'Recruiter Approvals', icon: UserCheck },
            { id: 'data', label: 'Data Management', icon: HardDrive },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider text-left transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-[#00D4AA]/10 text-[#00D4AA] border-l-4 border-[#00D4AA] pl-3'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Settings Pane */}
        <div className="md:col-span-3">
          <form onSubmit={handleSaveSettings} className="bg-[#12121A] border border-white/10 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
            {/* PROFILE SETTINGS */}
            {activeTab === 'profile' && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Institutional Identification</h3>
                  <p className="text-xs text-gray-500">Public profile configurations visible across students</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      College Name
                    </label>
                    <input
                      type="text"
                      required
                      value={collegeName}
                      onChange={(e) => setCollegeName(e.target.value)}
                      className="w-full bg-[#08080C] border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00D4AA] transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Approved Email Domains
                    </label>
                    <input
                      type="text"
                      required
                      value={domainWhitelist}
                      onChange={(e) => setDomainWhitelist(e.target.value)}
                      placeholder="college.edu, placepilot.ai"
                      className="w-full bg-[#08080C] border border-white/10 rounded-xl py-3 px-4 text-sm text-white focus:outline-none focus:border-[#00D4AA] transition-all"
                    />
                    <p className="text-[10px] text-gray-500 mt-2">
                      Only students registering with emails ending in these domains will be approved automatically. Separate with commas.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* NOTIFICATION SETTINGS */}
            {activeTab === 'notifications' && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Alert Subscriptions</h3>
                  <p className="text-xs text-gray-500">Configure email digests and push alert triggers</p>
                </div>

                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                      Digest Frequency
                    </label>
                    <select
                      value={emailDigest}
                      onChange={(e) => setEmailDigest(e.target.value)}
                      className="w-full bg-[#08080C] border border-white/10 rounded-xl py-3 px-4 text-sm text-gray-400 focus:outline-none focus:border-[#00D4AA]"
                    >
                      <option value="daily">Daily Briefing (Every morning)</option>
                      <option value="weekly">Weekly Summary (Every Monday)</option>
                      <option value="never">Never Send Digests</option>
                    </select>
                  </div>

                  <div className="space-y-3.5 mt-2">
                    <label className="flex items-center gap-3 cursor-pointer p-4 bg-[#08080C] rounded-xl border border-white/5 select-none hover:border-[#00D4AA]/20 transition-all">
                      <input
                        type="checkbox"
                        checked={alertsAtRisk}
                        onChange={() => setAlertsAtRisk(!alertsAtRisk)}
                        className="w-4.5 h-4.5 accent-[#00D4AA]"
                      />
                      <div>
                        <span className="block text-xs font-bold text-white">At-Risk Alerts</span>
                        <span className="block text-[10px] text-gray-500 mt-0.5">Send instant push notification when score falls below 40%</span>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 cursor-pointer p-4 bg-[#08080C] rounded-xl border border-white/5 select-none hover:border-[#00D4AA]/20 transition-all">
                      <input
                        type="checkbox"
                        checked={alertsNewStudent}
                        onChange={() => setAlertsNewStudent(!alertsNewStudent)}
                        className="w-4.5 h-4.5 accent-[#00D4AA]"
                      />
                      <div>
                        <span className="block text-xs font-bold text-white">New Enrollment Alerts</span>
                        <span className="block text-[10px] text-gray-500 mt-0.5">Alert placement desk on new student register check-ins</span>
                      </div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* DATA MANAGEMENT */}
            {activeTab === 'data' && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Roster Records</h3>
                  <p className="text-xs text-gray-500">Initiate bulk operations and data backup queries</p>
                </div>

                <div className="space-y-4">
                  <div className="p-4.5 rounded-xl bg-[#FF6B6B]/5 border border-[#FF6B6B]/25 text-[#FF6B6B]">
                    <div className="flex gap-2 items-start">
                      <MailWarning className="w-5 h-5 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold">Request Database Cleanse</h4>
                        <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">
                          To delete student records or request bulk cohort resets, contact security whitelists at <span className="underline">security@placepilot.ai</span>. Only placement heads have access to purge operations.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* RECRUITER APPROVALS */}
            {activeTab === 'recruiters' && (
              <div className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">Recruiter Access Controls</h3>
                  <p className="text-xs text-gray-500">Authorize or revoke recruiter profiles requesting talent lookup clearances</p>
                </div>

                {loadingRecruiters ? (
                  <div className="flex flex-col items-center justify-center p-8 gap-2">
                    <Loader2 className="w-6 h-6 animate-spin text-[#00D4AA]" />
                    <p className="text-xs text-gray-500">Syncing recruiter registrations...</p>
                  </div>
                ) : recruiters.length === 0 ? (
                  <p className="text-gray-400 text-xs py-4 text-center">No recruiter clearance requests found.</p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-white/10 text-gray-400 font-bold">
                          <th className="py-2">Recruiter</th>
                          <th className="py-2">Company</th>
                          <th className="py-2">Email</th>
                          <th className="py-2">Status</th>
                          <th className="py-2 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {recruiters.map((r) => (
                          <tr key={r.id} className="text-white">
                            <td className="py-3 font-semibold">{r.name}</td>
                            <td className="py-3 text-gray-400">{r.company} ({r.designation})</td>
                            <td className="py-3 text-gray-400">{r.email}</td>
                            <td className="py-3">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                r.status === 'APPROVED' ? 'bg-emerald-500/10 text-emerald-400' :
                                r.status === 'PENDING' ? 'bg-amber-500/10 text-amber-400' : 'bg-rose-500/10 text-rose-400'
                              }`}>
                                {r.status}
                              </span>
                            </td>
                            <td className="py-3 text-right space-x-1.5">
                              {r.status === 'PENDING' ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateRecruiterStatus(r.id, 'APPROVED')}
                                    className="px-2.5 py-1 rounded bg-[#00D4AA] text-[#0A0A0F] font-bold hover:bg-[#00D4AA]/80 active:scale-95 transition-all cursor-pointer border-none"
                                  >
                                    Approve
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleUpdateRecruiterStatus(r.id, 'REJECTED')}
                                    className="px-2.5 py-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold active:scale-95 transition-all cursor-pointer border-none"
                                  >
                                    Reject
                                  </button>
                                </>
                              ) : r.status === 'APPROVED' ? (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateRecruiterStatus(r.id, 'REVOKED')}
                                  className="px-2.5 py-1 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold active:scale-95 transition-all cursor-pointer border-none"
                                >
                                  Revoke
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => handleUpdateRecruiterStatus(r.id, 'APPROVED')}
                                  className="px-2.5 py-1 rounded bg-[#00D4AA]/20 hover:bg-[#00D4AA]/30 text-[#00D4AA] font-bold active:scale-95 transition-all cursor-pointer border-none"
                                >
                                  Re-Approve
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* Save Button */}
            {activeTab !== 'data' && activeTab !== 'recruiters' && (
              <div className="flex justify-end pt-4 border-t border-white/10">
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-3.5 rounded-xl bg-[#00D4AA] text-[#0A0A0F] font-bold hover:bg-[#00D4AA]/80 flex items-center gap-1.5 active:scale-[0.98] transition-all duration-200 disabled:opacity-50"
                >
                  {saving ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4" />
                  )}
                  Save Portal Settings
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
