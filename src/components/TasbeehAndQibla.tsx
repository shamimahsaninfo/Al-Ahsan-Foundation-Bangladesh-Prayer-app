"use client";

import React, { useState } from "react";
import { Compass, RotateCcw, Volume2, Sparkles, Navigation2 } from "lucide-react";
import { playIslamicChime } from "../lib/audioNotification";

interface TasbeehAndQiblaProps {
  qiblaAngle: number;
  districtName: string;
  lang: "bn" | "en";
}

export const TasbeehAndQibla: React.FC<TasbeehAndQiblaProps> = ({
  qiblaAngle,
  districtName,
  lang
}) => {
  const [tasbeehCount, setTasbeehCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [selectedZikr, setSelectedZikr] = useState("সুবহানাল্লাহ");

  const zikrPresets = [
    { ar: "سُبْحَانَ اللَّهِ", bn: "সুবহানাল্লাহ", en: "SubhanAllah", target: 33 },
    { ar: "الْحَمْدُ لِلَّهِ", bn: "আলহামদুলিল্লাহ", en: "Alhamdulillah", target: 33 },
    { ar: "اللَّهُ أَكْبَرُ", bn: "আল্লাহু আকবার", en: "Allahu Akbar", target: 34 },
    { ar: "أَسْتَغْفِرُ اللَّهَ", bn: "আস্তাগফিরুল্লাহ", en: "Astaghfirullah", target: 100 },
    { ar: "لَا إِلٰهَ إِلَّا اللَّهُ", bn: "লা ইলাহা ইল্লাল্লাহ", en: "La ilaha illallah", target: 100 },
  ];

  const handleTap = () => {
    const next = tasbeehCount + 1;
    setTotalCount(totalCount + 1);

    if (typeof window !== "undefined" && "vibrate" in navigator) {
      try {
        navigator.vibrate(20);
      } catch (e) {}
    }

    if (next >= target) {
      playIslamicChime();
      setTasbeehCount(0);
    } else {
      setTasbeehCount(next);
    }
  };

  const handleReset = () => {
    setTasbeehCount(0);
  };

  const toBn = (num: number) => {
    if (lang === "en") return `${num}`;
    const bnDigits: { [k: string]: string } = {
      "0": "০", "1": "১", "2": "২", "3": "৩", "4": "৪",
      "5": "৫", "6": "৬", "7": "৭", "8": "৮", "9": "৯"
    };
    return `${num}`.replace(/[0-9]/g, (w) => bnDigits[w] || w);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Digital Tasbeeh Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <h3 className="text-xl font-extrabold text-emerald-950">
                  {lang === "bn" ? "ডিজিটাল তাসবীহ" : "Digital Tasbeeh"}
                </h3>
              </div>
              <button
                onClick={handleReset}
                className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                title="কাউন্টার রিসেট"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

            {/* Zikr Presets */}
            <div className="flex flex-wrap gap-1.5 mt-4">
              {zikrPresets.map((z) => (
                <button
                  key={z.bn}
                  onClick={() => {
                    setSelectedZikr(z.bn);
                    setTarget(z.target);
                    setTasbeehCount(0);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedZikr === z.bn
                      ? "bg-emerald-800 text-amber-300 shadow-sm"
                      : "bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                  }`}
                >
                  {lang === "bn" ? z.bn : z.en} ({toBn(z.target)})
                </button>
              ))}
            </div>

            {/* Arabic Name */}
            <div className="text-center my-6">
              <p className="text-2xl font-serif text-emerald-900 font-bold">
                {zikrPresets.find((z) => z.bn === selectedZikr)?.ar || selectedZikr}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {lang === "bn" ? "টার্গেট:" : "Target:"} {toBn(target)} | {lang === "bn" ? "মোট পঠিত:" : "Total:"} {toBn(totalCount)}
              </p>
            </div>
          </div>

          {/* Big Tap Button */}
          <div className="flex justify-center my-4">
            <button
              onClick={handleTap}
              className="w-44 h-44 rounded-full bg-gradient-to-tr from-emerald-800 via-emerald-700 to-teal-600 text-white shadow-2xl flex flex-col items-center justify-center border-4 border-amber-400/40 transform active:scale-95 transition-transform hover:shadow-emerald-900/30"
            >
              <span className="text-5xl font-extrabold font-mono text-amber-300">
                {toBn(tasbeehCount)}
              </span>
              <span className="text-xs text-emerald-100 mt-2 font-medium uppercase tracking-wider">
                {lang === "bn" ? "স্পর্শ করুন (ট্যাপ)" : "Tap to Count"}
              </span>
            </button>
          </div>

          <div className="text-center text-xs text-gray-400">
            {lang === "bn" ? "প্রতি ক্লিকে ভাইব্রেশন ও পূর্ণ হলে হালকা আওয়াজ হবে" : "Vibrates on tap, chimes on completion"}
          </div>
        </div>

        {/* Qibla Direction Compass Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-100 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center space-x-2">
                <Compass className="w-5 h-5 text-amber-500" />
                <h3 className="text-xl font-extrabold text-emerald-950">
                  {lang === "bn" ? "কিবলা দিক নির্দেশক" : "Qibla Direction"}
                </h3>
              </div>
              <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                {toBn(qiblaAngle)}° ({lang === "bn" ? "পশ্চিম-উত্তর" : "WNW"})
              </span>
            </div>

            <p className="text-xs text-gray-500 mt-3">
              {lang === "bn"
                ? `${districtName} থেকে পবিত্র কাবা শরীফের সঠিক দিকনির্দেশনা:`
                : `Accurate direction to Holy Kaaba from ${districtName}:`}
            </p>
          </div>

          {/* Compass Visual */}
          <div className="flex justify-center my-6">
            <div className="relative w-56 h-56 rounded-full border-4 border-dashed border-emerald-300 flex items-center justify-center bg-emerald-50/50 shadow-inner">
              {/* Cardinal directions */}
              <span className="absolute top-2 text-xs font-bold text-gray-500">N (উত্তর)</span>
              <span className="absolute bottom-2 text-xs font-bold text-gray-500">S (দক্ষিণ)</span>
              <span className="absolute left-2 text-xs font-bold text-gray-500">W (পশ্চিম)</span>
              <span className="absolute right-2 text-xs font-bold text-gray-500">E (পূর্ব)</span>

              {/* Kaaba marker */}
              <div
                className="absolute inset-0 flex items-center justify-center"
                style={{ transform: `rotate(${qiblaAngle}deg)` }}
              >
                <div className="w-full flex justify-end items-center pr-3">
                  <div className="flex items-center space-x-1">
                    <Navigation2 className="w-7 h-7 text-amber-500 fill-amber-500 transform rotate-90" />
                    <span className="text-lg">🕋</span>
                  </div>
                </div>
              </div>

              {/* Center Pivot */}
              <div className="w-12 h-12 rounded-full bg-emerald-900 border-2 border-amber-400 flex items-center justify-center text-amber-300 text-xs font-bold shadow-md z-10">
                {toBn(qiblaAngle)}°
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-50/80 rounded-xl border border-emerald-100 text-xs text-gray-600 space-y-1">
            <p>
              📍 <span className="font-semibold text-emerald-900">{lang === "bn" ? "দূরত্ব:" : "Distance:"}</span> {lang === "bn" ? "মক্কা শরীফ হতে প্রায় ৫,১০০ কিলোমিটার" : "Approx. 5,100 km from Makkah"}
            </p>
            <p>
              🧭 <span className="font-semibold text-emerald-900">{lang === "bn" ? "পদ্ধতি:" : "Tip:"}</span> {lang === "bn" ? "বাংলাদেশ হতে কিবলার দিক পশ্চিম হতে সামান্য উত্তর দিকে।" : "From Bangladesh, face roughly 278° (West-Northwest)."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
