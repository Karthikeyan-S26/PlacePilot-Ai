'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Shield, LayoutDashboard, Users, BarChart3, Settings, LogOut, Menu, X, Bell } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [adminUser, setAdminUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Exclude /admin/login from layout auth guards
    if (pathname === '/admin/login') {
      setLoading(false);
      return;
    }

    const token = localStorage.getItem('placepilot_admin_token');
    const userStr = localStorage.getItem('placepilot_admin_user');

    if (!token || !userStr) {
      router.push('/admin/login?expired=true');
    } else {
      setAdminUser(JSON.parse(userStr));
      setLoading(false);
    }
  }, [pathname, router]);

  const handleLogout = () => {
    localStorage.removeItem('placepilot_admin_token');
    localStorage.removeItem('placepilot_admin_user');
    router.push('/admin/login');
  };

  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0A0A0F] text-white flex flex-col justify-center items-center gap-4">
        <Shield className="w-12 h-12 text-[#00D4AA] animate-pulse" />
        <p className="text-gray-400 text-sm tracking-wider font-semibold animate-pulse">
          Validating Security Session...
        </p>
      </div>
    );
  }

  const menuItems = [
    { label: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Students Directory', path: '/admin/students', icon: Users },
    { label: 'Placement Analytics', path: '/admin/analytics', icon: BarChart3 },
    { label: 'Portal Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0F] text-white flex overflow-hidden">
      {/* Sidebar Navigation */}
      <aside
        className={`bg-[#12121A] border-r border-white/10 flex flex-col h-screen fixed lg:sticky top-0 z-40 transition-all duration-300 ${
          sidebarOpen ? 'w-64' : 'w-0 lg:w-20'
        } overflow-hidden shrink-0`}
      >
        {/* Brand Banner */}
        <div className="h-16 flex items-center px-5 border-b border-white/10 gap-3">
          <Shield className="w-6 h-6 text-[#00D4AA] shrink-0" />
          {sidebarOpen && (
            <span className="font-extrabold tracking-wide bg-gradient-to-r from-white to-[#00D4AA] bg-clip-text text-transparent">
              PlacePilot Admin
            </span>
          )}
        </div>

        {/* User Card */}
        {sidebarOpen && adminUser && (
          <div className="m-4 p-4 rounded-xl bg-[#08080C] border border-white/5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#00D4AA]/25 text-[#00D4AA] border border-[#00D4AA]/30 flex items-center justify-center font-bold text-lg">
              {adminUser.name.charAt(0)}
            </div>
            <div className="overflow-hidden">
              <h4 className="text-sm font-semibold truncate text-white">{adminUser.name}</h4>
              <p className="text-[10px] text-gray-500 font-medium tracking-wide uppercase">
                {adminUser.role.replace('_', ' ')}
              </p>
            </div>
          </div>
        )}

        {/* Nav Links */}
        <nav className="flex-1 px-3 space-y-1.5 mt-2">
          {menuItems.map((item) => {
            const isActive = pathname === item.path || pathname?.startsWith(item.path + '/');
            const Icon = item.icon;

            return (
              <Link key={item.path} href={item.path}>
                <div
                  className={`flex items-center gap-3.5 px-4 py-3.5 rounded-xl cursor-pointer font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-[#00D4AA]/10 text-[#00D4AA] border-l-4 border-[#00D4AA] pl-3.5'
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  {sidebarOpen && <span>{item.label}</span>}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer Logout */}
        <div className="p-3 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-gray-400 hover:bg-[#FF6B6B]/10 hover:text-[#FF6B6B] transition-all duration-200"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {sidebarOpen && <span className="text-sm font-semibold">Exit Terminal</span>}
          </button>
        </div>
      </aside>

      {/* Main Workspace Panel */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto h-screen relative">
        {/* Topbar */}
        <header className="h-16 bg-[#12121A]/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-6 sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <div className="hidden md:block">
              <h2 className="text-sm font-semibold text-gray-400">
                {adminUser?.college || 'Placement Management'}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Notification Indicator */}
            <div className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white cursor-pointer relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#00D4AA] rounded-full" />
            </div>

            {/* Profile Brief */}
            <div className="flex items-center gap-2.5">
              <div className="text-right hidden sm:block">
                <span className="block text-xs text-gray-500 font-medium">Welcome back,</span>
                <span className="block text-sm font-bold text-white leading-tight">
                  {adminUser?.name.split(' ')[0]} 👋
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Content Sheet */}
        <main className="flex-1 p-6 md:p-8 bg-[#0A0A0F]">
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
