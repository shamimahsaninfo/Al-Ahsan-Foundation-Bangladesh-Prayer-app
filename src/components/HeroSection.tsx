"use client";

import React, { useEffect, useState } from "react";
import { Clock, Sunrise, Sunset, Moon, Sparkles, Bell, Calendar as CalendarIcon, Star } from "lucide-react";
import { PrayerItem, PrayerName } from "../lib/types";
import { formatTime, getApproximateHijriDate } from "../lib/prayerCalculator";
import { District } from "../data/bangladeshDistricts";

interface HeroSectionProps {
  currentDistrict: District;
  prayers: PrayerItem[];
  nextPrayer: PrayerName | "none";
  nextPrayerTime: Date | null;
  currentPrayer: PrayerName | "none";
  sehriEndTime: Date;
  iftarTime: Date;
  sunriseTime: Date;
  ishraqTime: Date;
  tahajjudTime: Date;
  lang: "bn" | "en";
  leadTimeMinutes: number;
  onOpenReminderModal: () => void;
  systemAnnouncement?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  currentDistrict,
  prayers,
  nextPrayer,
  nextPrayerTime,
  currentPrayer,
  sehriEndTime,
  iftarTime,
  sunriseTime,
  ishraqTime,
  tahajjudTime,
  lang,
  leadTimeMinutes,
  onOpenReminderModal,
  systemAnnouncement
}) => {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    if (!nextPrayerTime) return;

    const updateCountdown = () => {
      const now = new Date();
      const diff = nextPrayerTime.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [nextPrayerTime]);

  const hijri = getApproximateHijriDate(new Date(), lang);

  const nextPrayerItem = prayers.find((p) => p.id === nextPrayer);
  const currentPrayerItem = prayers.find((p) => p.id === currentPrayer);

  const padZero = (n: number) => n.toString().padStart(2, "0");

  const toBanglaDigits = (numStr: string) => {
    if (lang !== "bn") return numStr;
    const bnNums = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return numStr.replace(/\d/g, (d) => bnNums[parseInt(d, 10)]);
  };

  const todayStr = new Date().toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-sky-50/70 via-white to-white text-slate-800 pt-8 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Decorative celestial background stars */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <Star className="absolute top-8 left-10 w-5 h-5 text-sky-400 fill-sky-200 animate-celestial" />
        <Star className="absolute top-20 right-16 w-4 h-4 text-sky-400 fill-sky-200 animate-celestial delay-200" />
        <Sparkles className="absolute top-1/2 left-8 w-6 h-6 text-cyan-400 animate-pulse" />
        <Star className="absolute bottom-12 right-24 w-5 h-5 text-sky-400 fill-sky-200 animate-celestial delay-500" />
      </div>

      {/* Welcome banner */}
      <div className="max-w-4xl mx-auto mb-6 bg-white border border-sky-200 text-sky-900 px-5 py-3 rounded-2xl text-center text-sm font-semibold flex items-center justify-center space-x-2 shadow-sm animate-drop-down">
        <Sparkles className="w-4 h-4 text-sky-500 animate-spin shrink-0" />
        <span>
          {systemAnnouncement ||
            (lang === "bn"
              ? "আলহামদুলিল্লাহ! আল-আহসান ফাউন্ডেশন বাংলাদেশ—স্মার্ট সালাহ রিমাইন্ডার ও নামাজের সময়সূচিতে স্বাগতম।"
              : "Welcome to Al-Ahsan Foundation Bangladesh - Smart Salah Reminder.")}
        </span>
      </div>

      {/* Date & District Bar */}
      <div className="max-w-5xl mx-auto animate-drop-down delay-100">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left border-b border-sky-100 pb-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-sky-100/60 text-sky-600">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="inline-flex items-center space-x-1.5 px-3 py-0.5 rounded-full bg-sky-50 text-sky-700 text-xs font-bold border border-sky-200 mb-0.5">
                <span>{hijri}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">{todayStr}</p>
            </div>
          </div>

          <div className="text-center sm:text-right">
            <span className="text-xs text-slate-400 font-medium">
              {lang === "bn" ? "নির্বাচিত জেলা:" : "Selected District:"}
            </span>
            <h2 className="text-lg font-bold text-sky-600 flex items-center justify-center sm:justify-end gap-1.5">
              <span>{lang === "bn" ? currentDistrict.nameBn : currentDistrict.nameEn}</span>
              <span className="text-xs px-2 py-0.5 bg-sky-50 text-sky-700 rounded-md border border-sky-200 font-normal">
                {lang === "bn" ? currentDistrict.divisionBn : currentDistrict.divisionEn}
              </span>
            </h2>
          </div>
        </div>

        {/* Hero Card: Next Prayer Countdown */}
        <div className="bg-white rounded-3xl border border-sky-100 p-6 sm:p-8 shadow-xl shadow-sky-100/60 relative overflow-hidden animate-drop-down delay-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left: Next Prayer & Countdown */}
            <div>
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold tracking-wide mb-3">
                <Clock className="w-3.5 h-3.5 text-sky-600" />
                <span>{lang === "bn" ? "পরবর্তী ওয়াক্তের কাউন্টডাউন" : "Next Prayer Countdown"}</span>
              </div>

              <div>
                <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 flex items-center gap-3">
                  {nextPrayerItem ? (lang === "bn" ? nextPrayerItem.nameBn : nextPrayerItem.nameEn) : "---"}
                  {nextPrayerItem && (
                    <span className="text-xl sm:text-2xl text-sky-600 font-serif">
                      ({nextPrayerItem.arabic})
                    </span>
                  )}
                </h3>
                <p className="text-slate-500 text-sm mt-1">
                  {lang === "bn" ? "ওয়াক্ত শুরু হবে:" : "Starts at:"}{" "}
                  <span className="font-bold text-sky-700">
                    {nextPrayerTime ? formatTime(nextPrayerTime, lang) : "--:--"}
                  </span>
                </p>
              </div>

              {/* Countdown Digits in Crisp Sky-Blue Cards */}
              <div className="mt-5 flex items-center space-x-3">
                <div className="bg-gradient-to-b from-sky-500 to-sky-600 text-white border border-sky-400 rounded-2xl px-4 py-3 text-center min-w-[72px] shadow-lg shadow-sky-200">
                  <span className="text-2xl sm:text-3xl font-extrabold block font-mono">
                    {toBanglaDigits(padZero(timeLeft.hours))}
                  </span>
                  <span className="text-[10px] sm:text-xs text-sky-100 font-medium uppercase">
                    {lang === "bn" ? "ঘণ্টা" : "Hours"}
                  </span>
                </div>
                <span className="text-2xl font-bold text-sky-400">:</span>
                <div className="bg-gradient-to-b from-sky-500 to-sky-600 text-white border border-sky-400 rounded-2xl px-4 py-3 text-center min-w-[72px] shadow-lg shadow-sky-200">
                  <span className="text-2xl sm:text-3xl font-extrabold block font-mono">
                    {toBanglaDigits(padZero(timeLeft.minutes))}
                  </span>
                  <span className="text-[10px] sm:text-xs text-sky-100 font-medium uppercase">
                    {lang === "bn" ? "মিনিট" : "Minutes"}
                  </span>
                </div>
                <span className="text-2xl font-bold text-sky-400">:</span>
                <div className="bg-gradient-to-b from-sky-500 to-sky-600 text-white border border-sky-400 rounded-2xl px-4 py-3 text-center min-w-[72px] shadow-lg shadow-sky-200">
                  <span className="text-2xl sm:text-3xl font-extrabold block font-mono">
                    {toBanglaDigits(padZero(timeLeft.seconds))}
                  </span>
                  <span className="text-[10px] sm:text-xs text-sky-100 font-medium uppercase">
                    {lang === "bn" ? "সেকেন্ড" : "Seconds"}
                  </span>
                </div>
              </div>

              {/* 30-min Alarm indicator */}
              <div className="mt-5 flex items-center space-x-2 text-xs text-slate-600 bg-sky-50/80 p-2.5 rounded-xl border border-sky-100 w-fit">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-sky-500 animate-ping"></span>
                <span className="font-semibold text-sky-900">
                  {lang === "bn"
                    ? `প্রতিটি নামাজের ${leadTimeMinutes || 30} মিনিট আগে স্বয়ংক্রিয় অ্যালার্ম বাজবে`
                    : `Alarm sounds ${leadTimeMinutes || 30} minutes before every Salah`}
                </span>
                <button
                  onClick={onOpenReminderModal}
                  className="text-sky-600 underline font-bold ml-1 hover:text-sky-700"
                >
                  {lang === "bn" ? "পরিবর্তন" : "Change"}
                </button>
              </div>
            </div>

            {/* Right: Current Waqt & Key Islamic Times */}
            <div className="bg-slate-50/80 rounded-2xl p-5 border border-sky-100 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <span className="text-xs sm:text-sm text-slate-500 font-semibold">
                  {lang === "bn" ? "বর্তমান সময় ও ওয়াক্ত" : "Current Salah & Time"}
                </span>
                <span className="px-3 py-1 rounded-full bg-sky-500 text-white text-xs font-bold shadow-sm shadow-sky-200">
                  {currentPrayerItem
                    ? (lang === "bn" ? currentPrayerItem.nameBn : currentPrayerItem.nameEn)
                    : (lang === "bn" ? "অপেক্ষমান" : "Waiting")}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-white p-3 rounded-xl border border-sky-100 shadow-sm">
                  <span className="text-xs text-sky-600 font-semibold flex items-center gap-1.5 mb-1">
                    <Moon className="w-3.5 h-3.5 text-sky-500" />
                    {lang === "bn" ? "সেহরি শেষ" : "Sehri Ends"}
                  </span>
                  <p className="text-base font-extrabold text-slate-900 font-mono">
                    {formatTime(sehriEndTime, lang)}
                  </p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-sky-100 shadow-sm">
                  <span className="text-xs text-sky-600 font-semibold flex items-center gap-1.5 mb-1">
                    <Sunset className="w-3.5 h-3.5 text-sky-500" />
                    {lang === "bn" ? "ইফতারের সময়" : "Iftar Time"}
                  </span>
                  <p className="text-base font-extrabold text-sky-600 font-mono">
                    {formatTime(iftarTime, lang)}
                  </p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-sky-100 shadow-sm">
                  <span className="text-xs text-slate-500 font-semibold flex items-center gap-1.5 mb-1">
                    <Sunrise className="w-3.5 h-3.5 text-sky-400" />
                    {lang === "bn" ? "সূর্যোদয়" : "Sunrise"}
                  </span>
                  <p className="text-sm font-bold text-slate-800 font-mono">
                    {formatTime(sunriseTime, lang)}
                  </p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-sky-100 shadow-sm">
                  <span className="text-xs text-slate-500 font-semibold flex items-center gap-1.5 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-500" />
                    {lang === "bn" ? "ইশরাক শুরু" : "Ishraq"}
                  </span>
                  <p className="text-sm font-bold text-slate-800 font-mono">
                    {formatTime(ishraqTime, lang)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
