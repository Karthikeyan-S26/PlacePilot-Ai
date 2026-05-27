'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Filter, Download, ArrowUpDown, ChevronLeft, ChevronRight, Eye, ShieldAlert, Loader2 } from 'lucide-react';
import { api, extractErrorMessage } from '@/lib/api';
import toast, { Toaster } from 'react-hot-toast';

export default function AdminStudentsDirectory() {
  const router = useRouter();
  
  // Data State
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [exportLoading, setExportLoading] = useState(false);

  // Filter States
  const [search, setSearch] = useState('');
  const [company, setCompany] = useState('');
  const [status, setStatus] = useState('');
  const [year, setYear] = useState('');
  const [sortBy, setSortBy] = useState<'score' | 'name' | 'createdAt'>('score');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  
  // Pagination
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchStudents();
  }, [search, company, status, year, sortBy, sortOrder, page]);

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const res = await api.get('/admin/students', {
        params: {
          search: search || undefined,
          company: company || undefined,
          status: status || undefined,
          year: year || undefined,
          sortBy,
          sortOrder,
          page,
          limit: 10,
        },
      });
      setStudents(res.data.data.students);
      setTotalPages(res.data.data.pagination.totalPages);
    } catch (err: any) {
      toast.error('Failed to load students directory: ' + extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleExportCSV = async () => {
    setExportLoading(true);
    try {
      const response = await api.get('/admin/export/students', {
        responseType: 'blob',
      });
      
      const blob = new Blob([response.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `PlacePilot_Cohort_Report_${new Date().toISOString().split('T')[0]}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('CSV Report successfully downloaded!');
    } catch (err: any) {
      toast.error('Export failed: ' + extractErrorMessage(err));
    } finally {
      setExportLoading(false);
    }
  };

  const toggleSort = (field: 'score' | 'name') => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('desc');
    }
    setPage(1);
  };

  const getStatusStyle = (status: string) => {
    switch (status.toUpperCase()) {
      case 'INTERVIEW_READY':
        return 'bg-[#00D4AA]/10 text-[#00D4AA] border-[#00D4AA]/20';
      case 'ACTIVE':
        return 'bg-[#6C63FF]/10 text-[#6C63FF] border-[#6C63FF]/20';
      case 'AT_RISK':
        return 'bg-[#FF6B6B]/10 text-[#FF6B6B] border-[#FF6B6B]/20';
      case 'PLACED':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      default:
        return 'bg-gray-500/10 text-gray-400 border-gray-500/20';
    }
  };

  return (
    <div className="space-y-8">
      <Toaster position="top-right" toastOptions={{ style: { background: '#12121A', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />

      {/* Title + Action Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Cohort Directory</h1>
          <p className="text-gray-400 text-sm mt-1">Review student learning roadmaps, prep scores, and statuses</p>
        </div>
        <button
          onClick={handleExportCSV}
          disabled={exportLoading}
          className="self-start px-4.5 py-3 rounded-xl bg-[#00D4AA] text-[#0A0A0F] font-bold flex items-center gap-2 hover:bg-[#00D4AA]/80 active:scale-[0.98] transition-all duration-200 disabled:opacity-50"
        >
          {exportLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Download className="w-4 h-4" />
          )}
          Export CSV Report
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-[#12121A] border border-white/10 rounded-2xl p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Search */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search candidates..."
            className="w-full bg-[#08080C] border border-white/10 rounded-xl py-2.5 pl-9 pr-4 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#00D4AA]"
          />
        </div>

        {/* Company Dropdown */}
        <div>
          <select
            value={company}
            onChange={(e) => { setCompany(e.target.value); setPage(1); }}
            className="w-full bg-[#08080C] border border-white/10 rounded-xl py-2.5 px-4 text-sm text-gray-400 focus:outline-none focus:border-[#00D4AA]"
          >
            <option value="">All Companies</option>
            <option value="TCS">TCS</option>
            <option value="Infosys">Infosys</option>
            <option value="Zoho">Zoho</option>
            <option value="Amazon">Amazon</option>
            <option value="Google">Google</option>
          </select>
        </div>

        {/* Status Dropdown */}
        <div>
          <select
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(1); }}
            className="w-full bg-[#08080C] border border-white/10 rounded-xl py-2.5 px-4 text-sm text-gray-400 focus:outline-none focus:border-[#00D4AA]"
          >
            <option value="">All Statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="INTERVIEW_READY">Interview Ready</option>
            <option value="AT_RISK">At-Risk</option>
            <option value="PLACED">Placed</option>
          </select>
        </div>

        {/* Year Dropdown */}
        <div>
          <select
            value={year}
            onChange={(e) => { setYear(e.target.value); setPage(1); }}
            className="w-full bg-[#08080C] border border-white/10 rounded-xl py-2.5 px-4 text-sm text-gray-400 focus:outline-none focus:border-[#00D4AA]"
          >
            <option value="">All Years</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
          </select>
        </div>

        {/* Clear Filters */}
        <button
          onClick={() => {
            setSearch('');
            setCompany('');
            setStatus('');
            setYear('');
            setPage(1);
          }}
          className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 px-4 text-sm text-gray-400 hover:text-white hover:bg-white/10 font-bold transition-all duration-200"
        >
          Reset Filters
        </button>
      </div>

      {/* Directory Table */}
      <div className="bg-[#12121A] border border-white/10 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10 text-gray-500 text-xs font-semibold uppercase tracking-wider bg-[#08080C]/40">
                <th className="py-4.5 px-6">Candidate</th>
                <th className="py-4.5 px-6">Academic Spec</th>
                <th className="py-4.5 px-6">Target Corporate</th>
                <th className="py-4.5 px-6 cursor-pointer hover:text-white transition-colors" onClick={() => toggleSort('score')}>
                  <div className="flex items-center gap-1.5">
                    Prep Score
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </div>
                </th>
                <th className="py-4.5 px-6">Streak</th>
                <th className="py-4.5 px-6">Engagement State</th>
                <th className="py-4.5 px-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
              {loading ? (
                [...Array(5)].map((_, idx) => (
                  <tr key={idx} className="animate-pulse">
                    <td className="py-5 px-6" colSpan={7}>
                      <div className="h-4 bg-white/5 rounded w-full" />
                    </td>
                  </tr>
                ))
              ) : students.length === 0 ? (
                <tr>
                  <td className="py-12 px-6 text-center text-gray-500 font-medium" colSpan={7}>
                    <ShieldAlert className="w-8 h-8 text-gray-500 mx-auto mb-2.5" />
                    No candidates found matching the selected directory filters.
                  </td>
                </tr>
              ) : (
                students.map((student) => (
                  <tr key={student.id} className="hover:bg-white/[0.02] transition-colors duration-150">
                    {/* Candidate */}
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-[#00D4AA]/10 text-[#00D4AA] flex items-center justify-center font-bold text-sm shrink-0">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-semibold text-white leading-tight">{student.name}</h4>
                          <span className="text-[11px] text-gray-500">{student.email}</span>
                        </div>
                      </div>
                    </td>

                    {/* Academic */}
                    <td className="py-5 px-6">
                      <div>
                        <span className="font-medium text-white">{student.branch}</span>
                        <span className="block text-[11px] text-gray-500">Year {student.year}</span>
                      </div>
                    </td>

                    {/* Target Corporate */}
                    <td className="py-5 px-6">
                      <div>
                        <span className="inline-block px-2.5 py-1 text-xs font-semibold rounded-lg bg-white/5 border border-white/10 text-white">
                          {student.targetCompany}
                        </span>
                        <span className="block text-[11px] text-gray-500 mt-1">{student.targetRole}</span>
                      </div>
                    </td>

                    {/* Prep Score */}
                    <td className="py-5 px-6">
                      <div className="flex items-center gap-2">
                        <span className={`font-black text-lg ${
                          student.averageScore >= 75 ? 'text-[#00D4AA]' : student.averageScore < 40 ? 'text-[#FF6B6B]' : 'text-orange-400'
                        }`}>
                          {student.averageScore}%
                        </span>
                      </div>
                    </td>

                    {/* Streak */}
                    <td className="py-5 px-6">
                      <span className="text-gray-400 font-medium">{student.streakCount} Days</span>
                    </td>

                    {/* Status State */}
                    <td className="py-5 px-6">
                      <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase border ${getStatusStyle(student.status)}`}>
                        {student.status.replace('_', ' ')}
                      </span>
                    </td>

                    {/* Action */}
                    <td className="py-5 px-6 text-right">
                      <button
                        onClick={() => router.push(`/admin/students/${student.id}`)}
                        className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-[#00D4AA]/10 hover:text-[#00D4AA] text-xs font-bold flex items-center gap-1.5 ml-auto active:scale-[0.98] transition-all duration-200"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Analyze
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="py-4 px-6 border-t border-white/10 flex items-center justify-between bg-[#08080C]/20 shrink-0">
            <span className="text-xs text-gray-500">
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-2">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all duration-200"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-all duration-200"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
