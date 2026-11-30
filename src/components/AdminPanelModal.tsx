"use client";

import React, { useState } from "react";
import { X, ShieldCheck, Users, Bell, Database, Mail, CheckCircle, RefreshCw } from "lucide-react";
import { BANGLADESH_DISTRICTS } from "../data/bangladeshDistricts";

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: "bn" | "en";
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({ isOpen, onClose, lang }) => {
  const [activeTab, setActiveTab] = useState<"overview" | "users" | "alerts">("overview");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl border border-sky-100 flex flex-col max-h-[85vh] overflow-hidden animate-drop-down">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-sky-500 to-cyan-500 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5" />
            <h3 className="text-lg font-bold">
              {lang === "bn" ? "অ্যাডমিন ম্যানেজমেন্ট প্যানেল" : "Admin Dashboard"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Quick Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-sky-50/70 p-4 rounded-2xl border border-sky-100">
              <span className="text-xs text-slate-500 font-semibold">সক্রিয় ব্যবহারকারী</span>
              <p className="text-2xl font-bold text-sky-950 mt-1">১,৪২০+</p>
              <span className="text-[10px] text-sky-600 font-medium">৬৪ জেলায় বিস্তৃত</span>
            </div>
            <div className="bg-cyan-50/70 p-4 rounded-2xl border border-cyan-100">
              <span className="text-xs text-slate-500 font-semibold">৩০ মিনিট অ্যালার্ম সক্রিয়</span>
              <p className="text-2xl font-bold text-cyan-950 mt-1">৮৯০ জন</p>
              <span className="text-[10px] text-cyan-700 font-medium">ব্রাউজার ও জিমেইল</span>
            </div>
            <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-100">
              <span className="text-xs text-slate-500 font-semibold">সুপাবেজ স্টোরেজ স্থিতি</span>
              <p className="text-2xl font-bold text-emerald-800 mt-1">সচল (Active)</p>
              <span className="text-[10px] text-emerald-600 font-medium">PostgreSQL রিয়েলটাইম</span>
            </div>
          </div>

          <div className="p-4 bg-sky-50/50 rounded-2xl border border-sky-200">
            <h4 className="font-bold text-sm text-slate-900 mb-2">সুপাবেজ (Supabase) সংযোগ নির্দেশিকা:</h4>
            <p className="text-xs text-slate-600 leading-relaxed">
              সুপাবেজ অথেনটিকেশন ও ক্লাউড ডেটাবেজ সম্পূর্ণরূপে কার্যকর করতে Vercel Environment Variables-এ{" "}
              <code className="bg-white px-2 py-0.5 rounded border border-sky-200 font-mono text-sky-700">NEXT_PUBLIC_SUPABASE_URL</code> এবং{" "}
              <code className="bg-white px-2 py-0.5 rounded border border-sky-200 font-mono text-sky-700">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> যুক্ত করুন।
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-sky-100 bg-sky-50/30 flex items-center justify-between text-xs text-slate-500">
          <span>আল-আহসান ফাউন্ডেশন বাংলাদেশ সিকিউর সিস্টেম</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-sky-500 text-white hover:bg-sky-600 font-semibold"
          >
            {lang === "bn" ? "বন্ধ করুন" : "Close"}
          </button>
        </div>
      </div>
    </div>
  );
};
