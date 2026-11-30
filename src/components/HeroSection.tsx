"use client";

import React, { useEffect, useState } from "react";
import { Clock, Sunrise, Sunset, Moon, Sparkles, Bell, Calendar as CalendarIcon, Compass } from "lucide-react";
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

  const [currentTimeStr, setCurrentTimeStr] = useState<string>("");

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      setCurrentTimeStr(formatTime(now, lang));

      if (!nextPrayerTime) return;
      const diff = nextPrayerTime.getTime() - now.getTime();

      if (diff > 0) {
        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeLeft({ hours: h, minutes: m, seconds: s });
      } else {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [nextPrayerTime, lang]);

  const prayerNamesMap: Record<PrayerName, { bn: string; en: string; ar: string }> = {
    fajr: { bn: "ফজর", en: "Fajr", ar: "الفجر" },
    dhuhr: { bn: "যোহর", en: "Dhuhr", ar: "الظهر" },
    asr: { bn: "আসর", en: "Asr", ar: "العصر" },
    maghrib: { bn: "মাগরিব", en: "Maghrib", ar: "المغرب" },
    isha: { bn: "এশা", en: "Isha", ar: "العشاء" },
  };

  const nextPrayerObj = nextPrayer !== "none" ? prayerNamesMap[nextPrayer] : null;
  const currentPrayerObj = currentPrayer !== "none" ? prayerNamesMap[currentPrayer] : null;

  const toBn = (num: number | string) => {
    if (lang === "en") return `${num}`.padStart(2, "0");
    const bnDigits: { [k: string]: string } = {
      "0": "০", "1": "১", "2": "২", "3": "৩", "4": "৪",
      "5": "৫", "6": "৬", "7": "৭", "8": "৮", "9": "৯"
    };
    return `${num}`.padStart(2, "0").replace(/[0-9]/g, (w) => bnDigits[w] || w);
  };

  const todayGregorian = new Date().toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
  });

  const hijriDateStr = getApproximateHijriDate(new Date(), lang);

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-emerald-900 via-emerald-800 to-emerald-950 text-white pt-6 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Subtle Islamic geometric glow effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fbbf24_1px,transparent_1px)] [background-size:16px_16px]"></div>

      {/* Admin system announcement banner */}
      {systemAnnouncement && (
        <div className="max-w-4xl mx-auto mb-6 bg-amber-500/20 border border-amber-400/40 text-amber-200 px-4 py-2.5 rounded-xl text-center text-sm font-medium flex items-center justify-center space-x-2 animate-pulse">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{systemAnnouncement}</span>
        </div>
      )}

      <div className="max-w-5xl mx-auto">
        {/* Header bar with location & dates */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left border-b border-emerald-700/60 pb-4 mb-6">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-800/80 text-amber-300 text-xs font-semibold mb-1">
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>{hijriDateStr}</span>
            </div>
            <p className="text-xs sm:text-sm text-emerald-200">{todayGregorian}</p>
          </div>

          <div className="text-center sm:text-right">
            <span className="text-xs text-emerald-300">
              {lang === "bn" ? "নির্বাচিত জেলা:" : "Selected District:"}
            </span>
            <h2 className="text-lg font-bold text-amber-300">
              {lang === "bn" ? currentDistrict.nameBn : currentDistrict.nameEn}
            </h2>
          </div>
        </div>

        {/* Main Countdown & Waqt Card */}
        <div className="bg-emerald-800/60 backdrop-blur-md rounded-2xl border border-emerald-600/40 p-6 sm:p-8 shadow-2xl relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left: Next Prayer Countdown */}
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-3">
                <Clock className="w-3.5 h-3.5" />
                <span>
                  {lang === "bn" ? "পরবর্তী নামাজ" : "Next Prayer"}
                </span>
              </div>

              {nextPrayerObj && (
                <div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-white flex items-center gap-3">
                    {lang === "bn" ? nextPrayerObj.bn : nextPrayerObj.en}
                    <span className="text-xl sm:text-2xl text-amber-300 font-serif">({nextPrayerObj.ar})</span>
                  </h3>
                  <p className="text-emerald-200 text-sm mt-1">
                    {lang === "bn" ? "শুরু হবে:" : "Starts at:"}{" "}
                    <span className="font-semibold text-white">
                      {nextPrayerTime ? formatTime(nextPrayerTime, lang) : "--:--"}
                    </span>
                  </p>
                </div>
              )}

              {/* Countdown Digits */}
              <div className="mt-5 flex items-center space-x-3">
                <div className="bg-emerald-950/80 border border-emerald-700/60 rounded-xl px-4 py-3 text-center min-w-[70px]">
                  <span className="text-2xl sm:text-3xl font-extrabold text-amber-400 block font-mono">
                    {toBn(timeLeft.hours)}
                  </span>
                  <span className="text-[10px] sm:text-xs text-emerald-300 uppercase">
                    {lang === "bn" ? "ঘণ্টা" : "Hours"}
                  </span>
                </div>
                <span className="text-2xl font-bold text-amber-400">:</span>
                <div className="bg-emerald-950/80 border border-emerald-700/60 rounded-xl px-4 py-3 text-center min-w-[70px]">
                  <span className="text-2xl sm:text-3xl font-extrabold text-amber-400 block font-mono">
                    {toBn(timeLeft.minutes)}
                  </span>
                  <span className="text-[10px] sm:text-xs text-emerald-300 uppercase">
                    {lang === "bn" ? "মিনিট" : "Mins"}
                  </span>
                </div>
                <span className="text-2xl font-bold text-amber-400">:</span>
                <div className="bg-emerald-950/80 border border-emerald-700/60 rounded-xl px-4 py-3 text-center min-w-[70px]">
                  <span className="text-2xl sm:text-3xl font-extrabold text-amber-400 block font-mono">
                    {toBn(timeLeft.seconds)}
                  </span>
                  <span className="text-[10px] sm:text-xs text-emerald-300 uppercase">
                    {lang === "bn" ? "সেকেন্ড" : "Secs"}
                  </span>
                </div>
              </div>

              {/* 1 Hour Reminder Quick Notice */}
              <div className="mt-5 flex items-center space-x-2 text-xs text-emerald-200">
                <span className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                <span>
                  {lang === "bn"
                    ? `প্রতিটি নামাজের ${toBn(leadTimeMinutes)} মিনিট আগে সতর্কবার্তা নির্ধারিত রয়েছে`
                    : `Reminder is active ${leadTimeMinutes} minutes before each Waqt`}
                </span>
                <button
                  onClick={onOpenReminderModal}
                  className="text-amber-300 underline font-semibold ml-1 hover:text-amber-200"
                >
                  {lang === "bn" ? "পরিবর্তন" : "Change"}
                </button>
              </div>
            </div>

            {/* Right: Current Waqt & Special Times */}
            <div className="bg-emerald-900/80 rounded-xl p-5 border border-emerald-700/50 space-y-4">
              <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
                <span className="text-xs sm:text-sm text-emerald-200 font-medium">
                  {lang === "bn" ? "বর্তমান সময় ও ওয়াক্ত" : "Current Waqt"}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-emerald-700/60 text-amber-300 text-xs font-semibold">
                  {currentPrayerObj ? (lang === "bn" ? currentPrayerObj.bn : currentPrayerObj.en) : (lang === "bn" ? "ওয়াক্ত পরিবর্তনের সময়" : "Transition")}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-emerald-950/40 p-3 rounded-lg border border-emerald-800/40">
                  <span className="text-xs text-emerald-300 flex items-center gap-1.5 mb-1">
                    <Moon className="w-3.5 h-3.5 text-amber-400" />
                    {lang === "bn" ? "সেহরি শেষ" : "Sehri Ends"}
                  </span>
                  <p className="text-base font-bold text-white font-mono">
                    {formatTime(sehriEndTime, lang)}
                  </p>
                </div>

                <div className="bg-emerald-950/40 p-3 rounded-lg border border-emerald-800/40">
                  <span className="text-xs text-emerald-300 flex items-center gap-1.5 mb-1">
                    <Sunset className="w-3.5 h-3.5 text-amber-400" />
                    {lang === "bn" ? "ইফতারের সময়" : "Iftar Time"}
                  </span>
                  <p className="text-base font-bold text-amber-300 font-mono">
                    {formatTime(iftarTime, lang)}
                  </p>
                </div>

                <div className="bg-emerald-950/40 p-3 rounded-lg border border-emerald-800/40">
                  <span className="text-xs text-emerald-300 flex items-center gap-1.5 mb-1">
                    <Sunrise className="w-3.5 h-3.5 text-amber-400" />
                    {lang === "bn" ? "সূর্যোদয়" : "Sunrise"}
                  </span>
                  <p className="text-sm font-semibold text-white font-mono">
                    {formatTime(sunriseTime, lang)}
                  </p>
                </div>

                <div className="bg-emerald-950/40 p-3 rounded-lg border border-emerald-800/40">
                  <span className="text-xs text-emerald-300 flex items-center gap-1.5 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    {lang === "bn" ? "ইশরাক শুরু" : "Ishraq"}
                  </span>
                  <p className="text-sm font-semibold text-white font-mono">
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
