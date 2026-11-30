"use client";

import React, { useState } from "react";
import { Bell, Mail, Smartphone, Volume2, ShieldAlert, CheckCircle, Send, Sparkles, Database, Square } from "lucide-react";
import { UserPreferences, UserProfile } from "../lib/types";
import { playIslamicChime, requestNotificationPermission, sendBrowserNotification, startContinuousAlarm, stopContinuousAlarm } from "../lib/audioNotification";

interface OneHourAlertSpotlightProps {
  prefs: UserPreferences;
  onUpdatePrefs: (updated: Partial<UserPreferences>) => void;
  userProfile: UserProfile;
  lang: "bn" | "en";
  nextPrayerName: string;
}

export const OneHourAlertSpotlight: React.FC<OneHourAlertSpotlightProps> = ({
  prefs,
  onUpdatePrefs,
  userProfile,
  lang,
  nextPrayerName
}) => {
  const [testSent, setTestSent] = useState(false);
  const [alarmRinging, setAlarmRinging] = useState(false);
  const [showEmailPreview, setShowEmailPreview] = useState(false);

  const handleTestAlarm = async () => {
    setAlarmRinging(true);
    startContinuousAlarm();

    const hasPerm = await requestNotificationPermission();
    if (hasPerm) {
      sendBrowserNotification(
        lang === "bn" ? "🕌 নামাজের ৩০ মিনিট অ্যালার্ম" : "🕌 30-min Salah Alarm",
        lang === "bn"
          ? `${nextPrayerName || "নামাজের"} ওয়াক্ত হতে আর ৩০ মিনিট বাকি। ওজু ও প্রস্তুতির জন্য অ্যালার্ম বাজছে।`
          : `30 minutes remaining until ${nextPrayerName || "Salah"}. Prepare for prayer.`
      );
    }
  };

  const handleStopAlarm = () => {
    stopContinuousAlarm();
    setAlarmRinging(false);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-drop-down delay-400">
      <div className="bg-gradient-to-r from-sky-50/80 via-white to-cyan-50/80 rounded-3xl p-6 sm:p-8 text-slate-800 shadow-xl shadow-sky-100/60 border border-sky-200 relative overflow-hidden">
        {/* Background glow and subtle stars */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-200/30 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-sky-100 pb-6 mb-6">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5 text-sky-600 animate-pulse" />
                <span>{lang === "bn" ? "স্মার্ট অ্যালার্ম সিস্টেম" : "Smart Alarm System"}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {lang === "bn"
                  ? "নামাজের ৩০ মিনিট আগে স্বয়ংক্রিয় অ্যালার্ম ও সতর্কতা"
                  : "Automatic Alarm 30 Minutes Before Prayer"}
              </h3>
              <p className="text-slate-600 text-sm mt-1 max-w-xl leading-relaxed">
                {lang === "bn"
                  ? "নামাজের ঠিক ৩০ মিনিট আগে মোবাইলে ও ব্রাউজারে স্বয়ংক্রিয় অ্যালার্ম টোন বাজবে এবং জিমেইলে অ্যালার্ট পাঠানো হবে, যেন সময়মতো প্রস্তুতি ও ওজু সম্পন্ন করা যায়।"
                  : "An alarm rings 30 minutes in advance with browser notifications and Gmail alerts for peace of mind."}
              </p>
            </div>

            {/* Quick action buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {alarmRinging ? (
                <button
                  onClick={handleStopAlarm}
                  className="px-4 py-2.5 rounded-2xl bg-red-500 hover:bg-red-600 text-white font-bold text-sm shadow-md flex items-center space-x-2 transition-all transform active:scale-95 animate-bounce"
                >
                  <Square className="w-4 h-4 fill-white" />
                  <span>{lang === "bn" ? "অ্যালার্ম বন্ধ করুন" : "Stop Alarm"}</span>
                </button>
              ) : (
                <button
                  onClick={handleTestAlarm}
                  className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-white font-bold text-sm shadow-md shadow-sky-200 flex items-center space-x-2 transition-all transform active:scale-95"
                >
                  <Bell className="w-4 h-4 fill-white animate-alarm" />
                  <span>{lang === "bn" ? "টেস্ট অ্যালার্ম বাজান" : "Test 30-min Alarm"}</span>
                </button>
              )}

              <button
                onClick={() => setShowEmailPreview(!showEmailPreview)}
                className="px-4 py-2.5 rounded-2xl bg-white hover:bg-sky-50 text-sky-700 font-semibold text-sm border border-sky-200 flex items-center space-x-2 transition-all shadow-sm"
              >
                <Mail className="w-4 h-4 text-sky-500" />
                <span>{lang === "bn" ? "ইমেইল নমুনা" : "Email Preview"}</span>
              </button>
            </div>
          </div>

          {/* Email Preview Dropdown Card */}
          {showEmailPreview && (
            <div className="mb-6 p-5 rounded-2xl bg-white border border-sky-200 shadow-md animate-drop-down">
              <div className="flex items-center justify-between border-b border-sky-100 pb-2 mb-3">
                <span className="text-xs font-bold text-sky-700 flex items-center gap-1.5">
                  <Mail className="w-4 h-4" />
                  <span>{lang === "bn" ? "জিমেইল অ্যালার্টের নমুনা" : "Gmail Alert Sample"}</span>
                </span>
                <span className="text-[11px] text-slate-400">supportalahsanai@gmail.com</span>
              </div>
              <div className="text-xs text-slate-700 space-y-1.5">
                <p className="font-bold text-slate-900">
                  বিষয়: 🕌 নামাজের আর ৩০ মিনিট বাকি — আল-আহসান ফাউন্ডেশন বাংলাদেশ
                </p>
                <p className="text-slate-600 leading-relaxed">
                  আসসালামু আলাইকুম ওয়া রাহমাতুল্লাহ! আপনার নির্বাচিত এলাকা (ঢাকা)-তে আর ৩০ মিনিট পর{" "}
                  <strong>{nextPrayerName || "আসরের"}</strong> ওয়াক্ত শুরু হবে। অনুগ্রহ করে সময়মতো ওজু
                  করে জামাতের জন্য প্রস্তুতি গ্রহণ করুন।
                </p>
                <p className="text-sky-600 text-[11px] font-mono mt-2">
                  — আল-আহসান ফাউন্ডেশন বাংলাদেশ স্মার্ট সালাহ সার্ভিস
                </p>
              </div>
            </div>
          )}

          {/* Three Feature Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Advance Time Selector */}
            <div className="bg-white rounded-2xl p-4 border border-sky-100 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs text-slate-500 font-bold block mb-2">
                  {lang === "bn" ? "অ্যালার্মের সময় নির্ধারণ:" : "Alarm Lead Time:"}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    onClick={() => onUpdatePrefs({ leadTimeMinutes: 30 })}
                    className={`py-2 px-1 text-center rounded-xl text-xs font-bold transition-all ${
                      prefs.leadTimeMinutes === 30
                        ? "bg-sky-500 text-white shadow-md shadow-sky-200"
                        : "bg-slate-50 text-slate-700 hover:bg-sky-50"
                    }`}
                  >
                    {lang === "bn" ? "৩০ মিনিট" : "30 mins"}
                  </button>
                  <button
                    onClick={() => onUpdatePrefs({ leadTimeMinutes: 15 })}
                    className={`py-2 px-1 text-center rounded-xl text-xs font-bold transition-all ${
                      prefs.leadTimeMinutes === 15
                        ? "bg-sky-500 text-white shadow-md shadow-sky-200"
                        : "bg-slate-50 text-slate-700 hover:bg-sky-50"
                    }`}
                  >
                    {lang === "bn" ? "১৫ মিনিট" : "15 mins"}
                  </button>
                  <button
                    onClick={() => onUpdatePrefs({ leadTimeMinutes: 60 })}
                    className={`py-2 px-1 text-center rounded-xl text-xs font-bold transition-all ${
                      prefs.leadTimeMinutes === 60
                        ? "bg-sky-500 text-white shadow-md shadow-sky-200"
                        : "bg-slate-50 text-slate-700 hover:bg-sky-50"
                    }`}
                  >
                    {lang === "bn" ? "৬০ মিনিট" : "60 mins"}
                  </button>
                </div>
              </div>
              <p className="text-[11px] text-sky-600 font-medium mt-2">
                {lang === "bn" ? "ডিফল্ট: আধা ঘণ্টা (৩০ মিনিট) আগে" : "Default: 30 minutes before"}
              </p>
            </div>

            {/* Email / Gmail Alert */}
            <div className="bg-white rounded-2xl p-4 border border-sky-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-700 font-bold flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-sky-500" />
                    <span>{lang === "bn" ? "Gmail ইমেইল অ্যালার্ট" : "Gmail Email Alert"}</span>
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      className="sr-only peer"
                      checked={prefs.emailAlertsEnabled}
                      onChange={(e) => onUpdatePrefs({ emailAlertsEnabled: e.target.checked })}
                    />
                    <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-sky-500"></div>
                  </label>
                </div>
                <p className="text-[11px] text-slate-500 truncate">
                  {userProfile.email || "supportalahsanai@gmail.com"}
                </p>
              </div>
              <span className="text-[10px] font-bold mt-2 px-2 py-0.5 rounded-full inline-block w-fit bg-sky-50 text-sky-700 border border-sky-200">
                {prefs.emailAlertsEnabled ? "সক্রিয়" : "বন্ধ"}
              </span>
            </div>

            {/* Supabase Storage Sync */}
            <div className="bg-white rounded-2xl p-4 border border-sky-100 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-700 font-bold flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5 text-sky-500" />
                    <span>{lang === "bn" ? "সুপাবেজ স্টোরেজ" : "Supabase Sync"}</span>
                  </span>
                  <span className="text-xs px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold rounded-full border border-emerald-200">
                    Active
                  </span>
                </div>
                <p className="text-[11px] text-slate-500">
                  {lang === "bn"
                    ? "আপনার সেটিংস ও অ্যালার্ম ডেটা ক্লাউডে সংরক্ষিত"
                    : "Preferences & alarms synced in cloud database"}
                </p>
              </div>
              <span className="text-[10px] font-bold mt-2 px-2 py-0.5 rounded-full inline-block w-fit bg-sky-50 text-sky-700 border border-sky-200">
                {userProfile.isLoggedIn ? userProfile.email : "লোকাল ও ক্লাউড সিঙ্ক"}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
