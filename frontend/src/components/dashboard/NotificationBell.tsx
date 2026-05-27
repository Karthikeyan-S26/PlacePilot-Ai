'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, AlertTriangle, CheckCircle, ShieldAlert, Loader2 } from 'lucide-react';
import { api, extractErrorMessage } from '@/lib/api';

export default function NotificationBell() {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetchNotifications();

    // Setup an interval to check for nudges every 30 seconds
    const interval = setInterval(fetchNotifications, 30000);

    // Setup click outside handler
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      clearInterval(interval);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await api.get('/notifications');
      const list = response.data.data;
      setNotifications(list);
      setUnreadCount(list.filter((n: any) => !n.read).length);
    } catch (error) {
      console.warn('Failed to retrieve student notifications:', extractErrorMessage(error));
    }
  };

  const handleMarkAsRead = async (id: string) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
    } catch (error) {
      console.error('Failed to mark notification as read:', error);
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Trigger Bell */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-primary/40 text-white/80 hover:text-white flex items-center justify-center relative active:scale-95 transition-all duration-200"
      >
        <Bell className="w-5 h-5" />
        <AnimatePresence>
          {unreadCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-1 -right-1 bg-rose-500 text-white font-black text-[9px] min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center border border-[#0A0A0F]"
            >
              {unreadCount}
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* Dropdown Container */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-3.5 w-80 bg-[#12121A] border border-white/10 rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-[#08080C]/40">
              <h4 className="text-sm font-bold text-white">Notifications</h4>
              {unreadCount > 0 && (
                <span className="text-[10px] font-bold text-primary tracking-wide uppercase bg-primary/10 px-2 py-0.5 rounded border border-primary/20">
                  {unreadCount} New Nudges
                </span>
              )}
            </div>

            <div className="max-h-72 overflow-y-auto divide-y divide-white/5">
              {loading ? (
                <div className="py-8 flex justify-center text-gray-500">
                  <Loader2 className="w-5 h-5 animate-spin" />
                </div>
              ) : notifications.length === 0 ? (
                <div className="py-8 text-center text-xs text-gray-500 font-medium px-4">
                  No notifications or advisor nudges on record.
                </div>
              ) : (
                notifications.map((notif) => {
                  const isNudge = notif.type === 'NUDGE';
                  return (
                    <div
                      key={notif.id}
                      onClick={() => !notif.read && handleMarkAsRead(notif.id)}
                      className={`p-4 flex gap-3 cursor-pointer hover:bg-white/[0.02] transition-colors ${
                        !notif.read ? 'bg-[#6C63FF]/5' : ''
                      }`}
                    >
                      <div className={`p-1.5 rounded-lg border h-8 w-8 flex items-center justify-center shrink-0 ${
                        isNudge ? 'bg-amber-500/10 border-amber-500/20 text-amber-500' : 'bg-[#00D4AA]/10 border-[#00D4AA]/20 text-[#00D4AA]'
                      }`}>
                        {isNudge ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 overflow-hidden">
                        <h5 className={`text-xs font-semibold truncate ${notif.read ? 'text-gray-400' : 'text-white'}`}>
                          {notif.title}
                        </h5>
                        <p className="text-[11px] text-gray-500 leading-relaxed mt-1">{notif.message}</p>
                        <span className="block text-[9px] text-gray-600 mt-2 font-medium">
                          {new Date(notif.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
