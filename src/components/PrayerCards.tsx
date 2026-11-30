"use client";

import React from "react";
import { Bell, BellOff, Clock, Sparkles } from "lucide-react";
import { PrayerItem } from "../lib/types";

interface PrayerCardsProps {
  prayers: PrayerItem[];
  onToggleReminder: (prayerId: string) => void;
  lang: "bn" | "en";
}

export const PrayerCards: React.FC<PrayerCardsProps> = ({
  prayers,
  onToggleReminder,
  lang
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10 animate-drop-down delay-300">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {prayers.map((prayer) => {
          const isHighlighted = prayer.isNext || prayer.isCurrent;

          return (
            <div
              key={prayer.id}
              className={`rounded-3xl p-4 sm:p-5 transition-all duration-300 border flex flex-col justify-between ${
                prayer.isCurrent
                  ? "border-2 border-sky-500 bg-sky-50/60 shadow-lg shadow-sky-100 ring-2 ring-sky-300/30 scale-[1.02]"
                  : prayer.isNext
                  ? "border-2 border-cyan-400 bg-white shadow-md shadow-cyan-100"
                  : "border-sky-100 bg-white shadow-sm hover:shadow-md hover:border-sky-200"
              }`}
            >
              <div>
                {/* Header: Arabic Name & Notification Toggle */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-serif text-sky-800 font-bold">
                    {prayer.arabic}
                  </span>
                  <button
                    onClick={() => onToggleReminder(prayer.id)}
                    className={`p-1.5 rounded-full transition-colors ${
                      prayer.reminderEnabled
                        ? "text-sky-600 hover:bg-sky-100 bg-sky-50"
                        : "text-slate-300 hover:bg-slate-100"
                    }`}
                    title={prayer.reminderEnabled ? "অ্যালার্ম চালু রয়েছে" : "অ্যালার্ম বন্ধ"}
                  >
                    {prayer.reminderEnabled ? (
                      <Bell className="w-3.5 h-3.5 fill-sky-500 text-sky-600" />
                    ) : (
                      <BellOff className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Name */}
                <h4 className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
                  {lang === "bn" ? prayer.nameBn : prayer.nameEn}
                </h4>

                {/* Formatted Time */}
                <div className="mt-2">
                  <span className="text-lg sm:text-xl font-extrabold text-sky-900 font-mono tracking-tight">
                    {prayer.timeFormatted}
                  </span>
                </div>
              </div>

              {/* Status Badge */}
              <div className="mt-4 pt-2 border-t border-sky-50">
                {prayer.isCurrent ? (
                  <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-sky-800 bg-sky-200/60 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-600 animate-ping"></span>
                    <span>{lang === "bn" ? "বর্তমান ওয়াক্ত" : "Current"}</span>
                  </span>
                ) : prayer.isNext ? (
                  <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-cyan-800 bg-cyan-100 px-2 py-0.5 rounded-full">
                    <Clock className="w-3 h-3 text-cyan-600" />
                    <span>{lang === "bn" ? "পরবর্তী ওয়াক্ত" : "Next"}</span>
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400 font-medium">
                    {lang === "bn" ? "৩০ মি. আগে অ্যালার্ম" : "30-min alarm"}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
