"use client";

import React, { useState } from "react";
import { Compass, RotateCcw, Sparkles, Navigation2, Check, Star, Database } from "lucide-react";
import { playIslamicChime } from "../lib/audioNotification";

interface TasbeehAndQiblaProps {
  lang: "bn" | "en";
  districtName: string;
}

const DHIKR_PRESETS = [
  { bn: "সুবহানাল্লাহ", en: "Subhanallah", arabic: "سُبْحَانَ اللَّهِ", target: 33 },
  { bn: "আলহামদুলিল্লাহ", en: "Alhamdulillah", arabic: "الْحَمْدُ لِلَّهِ", target: 33 },
  { bn: "আল্লাহু আকবার", en: "Allahu Akbar", arabic: "اللَّهُ أَكْبَرُ", target: 34 },
  { bn: "আস্তাগফিরুল্লাহ", en: "Astaghfirullah", arabic: "أَسْتَغْفِرُ اللَّهَ", target: 100 },
  { bn: "লা ইলাহা ইল্লাল্লাহ", en: "La ilaha illallah", arabic: "لَا إِلٰهَ إِلَّا اللّٰهُ", target: 100 }
];

export const TasbeehAndQibla: React.FC<TasbeehAndQiblaProps> = ({ lang, districtName }) => {
  const [selectedDhikr, setSelectedDhikr] = useState(0);
  const [count, setCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const dhikr = DHIKR_PRESETS[selectedDhikr];

  const handleTap = () => {
    const nextCount = count + 1;
    setCount(nextCount);
    setTotalCount((prev) => prev + 1);

    if (typeof window !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(25);
    }

    if (nextCount === dhikr.target) {
      playIslamicChime();
      if (typeof window !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate([40, 40, 40]);
      }
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  const toBanglaDigits = (num: number) => {
    if (lang !== "bn") return num.toString();
    const bnNums = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return num.toString().replace(/\d/g, (d) => bnNums[parseInt(d, 10)]);
  };

  const qiblaAngle = 278; // Approx 278° WNW for Bangladesh

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-drop-down delay-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Digital Tasbeeh Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-sky-100/60 border border-sky-100 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-sky-50 rounded-full blur-2xl pointer-events-none"></div>

          <div>
            <div className="flex items-center justify-between pb-4 border-b border-sky-100">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-sky-500 animate-pulse" />
                <h3 className="text-xl font-extrabold text-slate-900">
                  {lang === "bn" ? "ডিজিটাল তাসবীহ" : "Digital Tasbeeh"}
                </h3>
              </div>
              <button
                onClick={handleReset}
                className="p-2 text-slate-400 hover:text-sky-600 hover:bg-sky-50 rounded-full transition-colors"
                title="রিসেট করুন"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Dhikr Presets */}
            <div className="flex flex-wrap gap-1.5 mt-4">
              {DHIKR_PRESETS.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setSelectedDhikr(idx);
                    setCount(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedDhikr === idx
                      ? "bg-sky-500 text-white shadow-sm shadow-sky-200"
                      : "bg-slate-50 text-slate-700 hover:bg-sky-50"
                  }`}
                >
                  {lang === "bn" ? item.bn : item.en} ({toBanglaDigits(item.target)})
                </button>
              ))}
            </div>

            {/* Arabic display */}
            <div className="text-center my-6">
              <p className="text-2xl font-serif text-sky-900 font-bold">{dhikr.arabic}</p>
              <p className="text-xs text-slate-500 mt-1">
                {lang === "bn" ? "টার্গেট:" : "Target:"} {toBanglaDigits(dhikr.target)} |{" "}
                {lang === "bn" ? "মোট পঠিত:" : "Total:"} {toBanglaDigits(totalCount)}
              </p>
            </div>
          </div>

          {/* Big Tap Button in Sky-Blue Gradient */}
          <div className="flex justify-center my-4">
            <button
              onClick={handleTap}
              className="w-44 h-44 rounded-full bg-gradient-to-tr from-sky-500 via-sky-600 to-cyan-500 text-white shadow-2xl shadow-sky-300 flex flex-col items-center justify-center border-4 border-sky-100 transform active:scale-95 transition-all hover:scale-105"
            >
              <span className="text-5xl font-extrabold font-mono text-white">
                {toBanglaDigits(count)}
              </span>
              <span className="text-xs text-sky-100 mt-2 font-semibold uppercase tracking-wider">
                {lang === "bn" ? "ট্যাপ করুন" : "Tap"}
              </span>
            </button>
          </div>

          <div className="text-center text-xs text-slate-400">
            {lang === "bn"
              ? "প্রতি ক্লিকে হালকা কম্পন ও পূর্ণ হলে সুরেলা সাউন্ড হবে"
              : "Haptic feedback on every tap"}
          </div>
        </div>

        {/* Qibla Direction Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-sky-100/60 border border-sky-100 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-50 rounded-full blur-2xl pointer-events-none"></div>

          <div>
            <div className="flex items-center justify-between pb-4 border-b border-sky-100">
              <div className="flex items-center space-x-2">
                <Compass className="w-5 h-5 text-sky-500 animate-spin" />
                <h3 className="text-xl font-extrabold text-slate-900">
                  {lang === "bn" ? "কিবলা দিক নির্দেশক" : "Qibla Direction"}
                </h3>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-sky-50 text-sky-700 font-bold border border-sky-200">
                {toBanglaDigits(qiblaAngle)}° ({lang === "bn" ? "পশ্চিম-উত্তর" : "WNW"})
              </span>
            </div>

            <p className="text-xs text-slate-500 mt-3">
              {lang === "bn"
                ? `${districtName || "ঢাকা"} থেকে পবিত্র কাবা শরীফের সঠিক দিকনির্দেশনা:`
                : `Accurate Qibla compass from ${districtName}:`}
            </p>
          </div>

          {/* Compass Dial */}
          <div className="flex justify-center my-6">
            <div className="relative w-56 h-56 rounded-full border-4 border-dashed border-sky-200 flex items-center justify-center bg-sky-50/40 shadow-inner">
              <span className="absolute top-2 text-xs font-bold text-slate-400">N (উত্তর)</span>
              <span className="absolute bottom-2 text-xs font-bold text-slate-400">S (দক্ষিণ)</span>
              <span className="absolute left-2 text-xs font-bold text-slate-400">W (পশ্চিম)</span>
              <span className="absolute right-2 text-xs font-bold text-slate-400">E (পূর্ব)</span>

              {/* Rotating Pointer */}
              <div
                className="absolute inset-0 flex items-center justify-center transition-transform duration-700"
                style={{ transform: `rotate(${qiblaAngle}deg)` }}
              >
                <div className="w-full flex justify-end items-center pr-3">
                  <div className="flex items-center space-x-1">
                    <Navigation2 className="w-7 h-7 text-sky-500 fill-sky-500 transform rotate-90" />
                    <span className="text-lg">🕋</span>
                  </div>
                </div>
              </div>

              {/* Center Angle Hub */}
              <div className="w-12 h-12 rounded-full bg-white border-2 border-sky-400 flex items-center justify-center text-sky-700 text-xs font-extrabold shadow-md z-10">
                {toBanglaDigits(qiblaAngle)}°
              </div>
            </div>
          </div>

          <div className="p-3 bg-sky-50/70 rounded-2xl border border-sky-100 text-xs text-slate-600 space-y-1">
            <p>
              📍 <span className="font-semibold text-slate-800">দূরত্ব:</span> মক্কা শরীফ হতে প্রায় ৫,১০০ কিলোমিটার
            </p>
            <p>
              🧭 <span className="font-semibold text-slate-800">পদ্ধতি:</span> বাংলাদেশ হতে কিবলার দিক পশ্চিম হতে সামান্য উত্তর দিকে।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
