"use client";

import React, { useState } from "react";
import { Bell, Mail, Smartphone, Volume2, ShieldAlert, CheckCircle, Send, Sparkles } from "lucide-react";
import { UserPreferences, UserProfile } from "../lib/types";
import { playIslamicChime, requestNotificationPermission, sendBrowserNotification } from "../lib/audioNotification";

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
  const [showEmailPreview, setShowEmailPreview] = useState(false);

  const handleTestNotification = async () => {
    const hasPerm = await requestNotificationPermission();
    if (hasPerm) {
      sendBrowserNotification(
        lang === "bn" ? "🕌 নামাজের প্রস্তুতি নিন" : "🕌 Prepare for Prayer",
        lang === "bn"
          ? `${nextPrayerName || "নামাজের"} সময় হতে আর ১ ঘণ্টা বাকি। ওজু ও নামাজের প্রস্তুতি নিন।`
          : `About 1 hour left until ${nextPrayerName || "Salah"}. Please prepare for prayer.`
      );
    } else {
      playIslamicChime();
    }
    setTestSent(true);
    setTimeout(() => setTestSent(false), 4000);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-emerald-600/40 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-400/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative z-10">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-emerald-700/60 pb-6 mb-6">
            <div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-xs font-bold mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {lang === "bn" ? "অ্যাপের মূল বৈশিষ্ট্য" : "Core Highlight Feature"}
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                {lang === "bn" ? "১ ঘণ্টা আগে প্রস্তুতিমূলক সতর্কবার্তা" : "1-Hour Advance Salah Preparation Alert"}
              </h3>
              <p className="text-emerald-200 text-sm mt-1 max-w-xl">
                {lang === "bn"
                  ? "নামাজের ঠিক ৬০ মিনিট আগে মোবাইলে পুশ নোটিফিকেশন এবং জিমেইল-এ ইমেইল পাঠানো হয়, যেন সময়মতো ওজু ও নামাজের প্রস্তুতি নেওয়া যায়।"
                  : "Receive push notifications and Gmail alerts exactly 60 minutes before each prayer to prepare for salah on time."}
              </p>
            </div>

            {/* Quick test button */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleTestNotification}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-emerald-950 font-bold text-sm shadow-md flex items-center space-x-2 transition-all transform active:scale-95"
              >
                <Bell className="w-4 h-4 fill-emerald-950" />
                <span>{lang === "bn" ? "টেস্ট অ্যালার্ট পাঠান" : "Send Test Alert"}</span>
              </button>

              <button
                onClick={() => setShowEmailPreview(!showEmailPreview)}
                className="px-4 py-2.5 rounded-xl bg-emerald-700/70 hover:bg-emerald-700 text-white font-medium text-sm border border-emerald-500/50 flex items-center space-x-2 transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>{showEmailPreview ? (lang === "bn" ? "নমুনা লুকান" : "Hide Email") : (lang === "bn" ? "ইমেইল নমুনা দেখুন" : "View Email Sample")}</span>
              </button>
            </div>
          </div>

          {/* Test sent alert badge */}
          {testSent && (
            <div className="mb-6 bg-emerald-500/30 border border-emerald-400 text-emerald-100 p-3 rounded-xl flex items-center space-x-2 text-sm animate-bounce">
              <CheckCircle className="w-4 h-4 text-emerald-300" />
              <span>
                {lang === "bn"
                  ? "সতর্কবার্তা পরীক্ষামূলকভাবে পাঠানো হয়েছে এবং সাউন্ড বাজানো হয়েছে!"
                  : "Test alert dispatched with sound notification!"}
              </span>
            </div>
          )}

          {/* Settings Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Setting 1: Lead Time */}
            <div className="bg-emerald-950/60 rounded-2xl p-4 border border-emerald-700/50">
              <span className="text-xs text-emerald-300 font-semibold block mb-2">
                {lang === "bn" ? "সতর্কবার্তা পাঠানোর সময়:" : "Advance Alert Lead Time:"}
              </span>
              <div className="grid grid-cols-3 gap-1.5">
                {[60, 30, 15].map((mins) => (
                  <button
                    key={mins}
                    onClick={() => onUpdatePrefs({ leadTimeMinutes: mins as 60 | 30 | 15 })}
                    className={`py-2 px-1 text-center rounded-xl text-xs font-bold transition-all ${
                      prefs.leadTimeMinutes === mins
                        ? "bg-amber-400 text-emerald-950 shadow-md ring-2 ring-amber-300/40"
                        : "bg-emerald-900/80 text-emerald-200 hover:bg-emerald-800"
                    }`}
                  >
                    {lang === "bn" ? `${mins === 60 ? "৬০" : mins === 30 ? "৩০" : "১৫"} মিনিট` : `${mins} min`}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-emerald-300/80 mt-2">
                {lang === "bn"
                  ? "ডিফল্ট: ১ ঘণ্টা (৬০ মিনিট) আগে"
                  : "Standard: 1 hour (60 mins) before"}
              </p>
            </div>

            {/* Setting 2: Gmail Alert Toggle */}
            <div className="bg-emerald-950/60 rounded-2xl p-4 border border-emerald-700/50 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-emerald-300 font-semibold flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-amber-400" />
                    {lang === "bn" ? "Gmail ইমেইল অ্যালার্ট" : "Gmail Email Alert"}
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prefs.emailAlertsEnabled}
                      onChange={(e) => onUpdatePrefs({ emailAlertsEnabled: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-emerald-900 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-400"></div>
                  </label>
                </div>
                <p className="text-[11px] text-emerald-300">
                  {userProfile.isLoggedIn
                    ? `${userProfile.email}`
                    : (lang === "bn" ? "লগইন করা ইমেইলে সরাসরি বার্তা যাবে" : "Sends to your connected Gmail")}
                </p>
              </div>
              <span className={`text-[10px] font-bold mt-2 px-2 py-0.5 rounded-full inline-block w-fit ${prefs.emailAlertsEnabled ? "bg-emerald-500/20 text-emerald-300" : "bg-gray-800 text-gray-400"}`}>
                {prefs.emailAlertsEnabled ? (lang === "bn" ? "সক্রিয়" : "Enabled") : (lang === "bn" ? "নিষ্ক্রিয়" : "Disabled")}
              </span>
            </div>

            {/* Setting 3: Push Notification Toggle */}
            <div className="bg-emerald-950/60 rounded-2xl p-4 border border-emerald-700/50 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-emerald-300 font-semibold flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-amber-400" />
                    {lang === "bn" ? "মোবাইল ও ওয়েব পুশ" : "Mobile & Web Push"}
                  </span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={prefs.pushNotificationsEnabled}
                      onChange={(e) => onUpdatePrefs({ pushNotificationsEnabled: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-emerald-900 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-amber-400"></div>
                  </label>
                </div>
                <p className="text-[11px] text-emerald-300">
                  {lang === "bn" ? "ব্রাউজার ও ফোনের স্ক্রিনে সরাসরি অ্যালার্ট" : "Direct on-screen push alert"}
                </p>
              </div>
              <span className={`text-[10px] font-bold mt-2 px-2 py-0.5 rounded-full inline-block w-fit ${prefs.pushNotificationsEnabled ? "bg-emerald-500/20 text-emerald-300" : "bg-gray-800 text-gray-400"}`}>
                {prefs.pushNotificationsEnabled ? (lang === "bn" ? "সক্রিয়" : "Enabled") : (lang === "bn" ? "নিষ্ক্রিয়" : "Disabled")}
              </span>
            </div>
          </div>

          {/* Email Preview Drawer (as exact from README specification) */}
          {showEmailPreview && (
            <div className="mt-6 bg-white text-gray-800 rounded-2xl p-6 shadow-2xl border-2 border-amber-400">
              <div className="flex items-center justify-between border-b pb-3 mb-4">
                <div className="flex items-center space-x-2">
                  <Mail className="w-5 h-5 text-amber-600" />
                  <span className="font-bold text-gray-900 text-sm">
                    {lang === "bn" ? "জিমেইল সতর্কবার্তার নমুনা (Email Preview)" : "Gmail Alert Sample"}
                  </span>
                </div>
                <span className="text-xs text-gray-500 font-mono">sender: alerts@alahsanfoundation.org</span>
              </div>

              <div className="space-y-3 text-sm">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                  Subject: <span className="text-gray-900">ফজরের নামাজের প্রস্তুতি নিন</span>
                </p>
                <div className="bg-emerald-50/70 p-4 rounded-xl border border-emerald-200">
                  <p className="font-semibold text-emerald-900 mb-2">আসসালামু আলাইকুম।</p>
                  <p className="text-gray-700 leading-relaxed mb-2">
                    ফজরের নামাজের সময় হতে আর <span className="font-bold text-emerald-950">এক ঘণ্টা বাকি</span>। অনুগ্রহ করে নামাজের প্রস্তুতি গ্রহণ করুন।
                  </p>
                  <p className="text-gray-600 text-xs italic">
                    আল্লাহ আমাদের সবাইকে সময়মতো নামাজ আদায় করার তাওফিক দান করুন।
                  </p>
                  <hr className="my-3 border-emerald-200" />
                  <p className="text-[11px] text-gray-500 font-medium">
                    Smart Salah Reminder System | Al-Ahsan Foundation Bangladesh
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
