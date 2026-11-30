"use client";

import React, { useState } from "react";
import { X, ShieldCheck, Users, Mail, Bell, AlertTriangle, Send, CheckCircle2, Megaphone } from "lucide-react";
import { NotificationLog } from "../lib/types";

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: "bn" | "en";
  announcement: string;
  onUpdateAnnouncement: (announcement: string) => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  lang,
  announcement,
  onUpdateAnnouncement
}) => {
  const [broadcastText, setBroadcastText] = useState(announcement);
  const [broadcastSuccess, setBroadcastSuccess] = useState(false);

  if (!isOpen) return null;

  // Real-time simulated statistics
  const stats = {
    totalUsers: 14820,
    activeToday: 3240,
    emailsSent: 28940,
    pushSent: 54120,
    failedEmails: 12,
  };

  const recentLogs: NotificationLog[] = [
    { id: "1", prayerName: "ফজর", time: "04:30 AM", type: "email", status: "delivered", recipient: "user****@gmail.com" },
    { id: "2", prayerName: "ফজর", time: "04:30 AM", type: "push", status: "delivered", recipient: "Device_Pixel8" },
    { id: "3", prayerName: "যোহর", time: "12:15 PM", type: "email", status: "delivered", recipient: "supportalahsanai@gmail.com" },
    { id: "4", prayerName: "আসর", time: "04:00 PM", type: "email", status: "delivered", recipient: "member****@gmail.com" },
    { id: "5", prayerName: "মাগরিব", time: "05:45 PM", type: "email", status: "failed", recipient: "bounced****@yahoo.com" },
  ];

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateAnnouncement(broadcastText);
    setBroadcastSuccess(true);
    setTimeout(() => setBroadcastSuccess(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/75 backdrop-blur-md animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-emerald-100 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold">
              {lang === "bn" ? "অ্যাডমিন ড্যাশবোর্ড ও সিস্টেম পরিচালনা" : "Admin Dashboard & Control Center"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-emerald-200 hover:text-white hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Key Metric Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
              <span className="text-xs text-emerald-800 font-medium flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-emerald-600" />
                {lang === "bn" ? "মোট নিবন্ধিত গ্রাহক" : "Total Users"}
              </span>
              <p className="text-2xl font-extrabold text-emerald-950 mt-1 font-mono">
                {stats.totalUsers.toLocaleString()}
              </p>
            </div>

            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
              <span className="text-xs text-emerald-800 font-medium flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-emerald-600" />
                {lang === "bn" ? "আজ সক্রিয় ব্যবহারকারী" : "Active Today"}
              </span>
              <p className="text-2xl font-extrabold text-emerald-950 mt-1 font-mono">
                {stats.activeToday.toLocaleString()}
              </p>
            </div>

            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
              <span className="text-xs text-emerald-800 font-medium flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-emerald-600" />
                {lang === "bn" ? "প্রেরিত ইমেইল সংখ্যা" : "Emails Dispatched"}
              </span>
              <p className="text-2xl font-extrabold text-emerald-950 mt-1 font-mono">
                {stats.emailsSent.toLocaleString()}
              </p>
            </div>

            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
              <span className="text-xs text-emerald-800 font-medium flex items-center gap-1">
                <Bell className="w-3.5 h-3.5 text-emerald-600" />
                {lang === "bn" ? "পুশ নোটিফিকেশন" : "Push Sent"}
              </span>
              <p className="text-2xl font-extrabold text-emerald-950 mt-1 font-mono">
                {stats.pushSent.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Broadcast Announcement to All Users */}
          <div className="bg-gradient-to-r from-amber-50 to-amber-100/60 p-5 rounded-2xl border border-amber-200">
            <div className="flex items-center space-x-2 mb-2">
              <Megaphone className="w-4 h-4 text-amber-700" />
              <h4 className="text-sm font-bold text-amber-950">
                {lang === "bn" ? "সকল গ্রাহকের জন্য সাধারণ ঘোষণা (System Announcement)" : "Broadcast System Announcement"}
              </h4>
            </div>
            <form onSubmit={handleBroadcast} className="space-y-3">
              <input
                type="text"
                value={broadcastText}
                onChange={(e) => setBroadcastText(e.target.value)}
                placeholder={lang === "bn" ? "জরুরি ঘোষণা লিখুন (যেমন: রমজানের চাঁদ দেখা গেছে, আগামীকাল প্রথম রোজা)..." : "Write announcement..."}
                className="w-full px-4 py-2 text-sm border border-amber-300 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <div className="flex items-center justify-between">
                <p className="text-xs text-amber-800">
                  {lang === "bn" ? "এটি অ্যাপের শীর্ষে সব ব্যবহারকারীর স্ক্রিনে প্রদর্শিত হবে।" : "Will be shown on the hero banner for all users."}
                </p>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs flex items-center space-x-1.5 shadow-sm transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{lang === "bn" ? "প্রচার করুন" : "Broadcast"}</span>
                </button>
              </div>
            </form>
            {broadcastSuccess && (
              <p className="text-xs text-emerald-700 font-semibold mt-2 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {lang === "bn" ? "ঘোষণা সফলভাবে আপডেট করা হয়েছে!" : "Announcement updated!"}
              </p>
            )}
          </div>

          {/* Recent Notification Dispatch Logs */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center justify-between">
              <span>{lang === "bn" ? "সাম্প্রতিক সতর্কবার্তা পাঠানোর লগ" : "Recent Dispatch Logs"}</span>
              <span className="text-xs font-normal text-gray-500">
                {lang === "bn" ? "ব্যর্থ ইমেইল:" : "Failed:"} {stats.failedEmails}
              </span>
            </h4>
            <div className="border border-gray-200 rounded-2xl overflow-hidden text-xs">
              <table className="w-full text-left">
                <thead className="bg-gray-50 text-gray-700 border-b">
                  <tr>
                    <th className="p-3">{lang === "bn" ? "ওয়াক্ত" : "Waqt"}</th>
                    <th className="p-3">{lang === "bn" ? "সময়" : "Time"}</th>
                    <th className="p-3">{lang === "bn" ? "মাধ্যম" : "Channel"}</th>
                    <th className="p-3">{lang === "bn" ? "প্রাপক" : "Recipient"}</th>
                    <th className="p-3 text-right">{lang === "bn" ? "অবস্থা" : "Status"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {recentLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50/50">
                      <td className="p-3 font-semibold text-emerald-950">{log.prayerName}</td>
                      <td className="p-3 font-mono text-gray-600">{log.time}</td>
                      <td className="p-3 capitalize">{log.type}</td>
                      <td className="p-3 font-mono text-gray-700">{log.recipient}</td>
                      <td className="p-3 text-right">
                        {log.status === "delivered" ? (
                          <span className="inline-flex items-center text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                            Delivered
                          </span>
                        ) : (
                          <span className="inline-flex items-center text-red-700 font-semibold bg-red-50 px-2 py-0.5 rounded-full">
                            Failed (Retry Queue)
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
