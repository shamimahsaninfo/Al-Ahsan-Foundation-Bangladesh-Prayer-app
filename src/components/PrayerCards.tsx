"use client";

import React from "react";
import { Bell, BellOff, CheckCircle2, Clock } from "lucide-react";
import { PrayerItem, PrayerName } from "../lib/types";

interface PrayerCardsProps {
  prayers: PrayerItem[];
  lang: "bn" | "en";
  onTogglePrayerReminder: (id: PrayerName) => void;
}

export const PrayerCards: React.FC<PrayerCardsProps> = ({
  prayers,
  lang,
  onTogglePrayerReminder
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-10">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {prayers.map((prayer) => {
          const isCurrent = prayer.isCurrent;
          const isNext = prayer.isNext;

          let cardBorder = "border-emerald-100 bg-white shadow-sm hover:shadow-md";
          if (isCurrent) {
            cardBorder = "border-2 border-amber-400 bg-amber-50/70 shadow-lg ring-2 ring-amber-400/20";
          } else if (isNext) {
            cardBorder = "border-2 border-emerald-600 bg-emerald-50/70 shadow-md";
          }

          return (
            <div
              key={prayer.id}
              className={`rounded-2xl p-4 sm:p-5 transition-all duration-200 border flex flex-col justify-between ${cardBorder}`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-serif text-emerald-800/80 font-bold">
                    {prayer.arabic}
                  </span>
                  <button
                    onClick={() => onTogglePrayerReminder(prayer.id as PrayerName)}
                    className={`p-1.5 rounded-full transition-colors ${
                      prayer.reminderEnabled
                        ? "text-emerald-700 hover:bg-emerald-100 bg-emerald-50"
                        : "text-gray-400 hover:bg-gray-100 bg-gray-50"
                    }`}
                    title={
                      prayer.reminderEnabled
                        ? (lang === "bn" ? "রিমাইন্ডার সক্রিয়" : "Reminder active")
                        : (lang === "bn" ? "রিমাইন্ডার বন্ধ" : "Reminder off")
                    }
                  >
                    {prayer.reminderEnabled ? (
                      <Bell className="w-3.5 h-3.5 fill-emerald-600 text-emerald-700" />
                    ) : (
                      <BellOff className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <h4 className="text-base sm:text-lg font-bold text-gray-900 leading-tight">
                  {lang === "bn" ? prayer.nameBn : prayer.nameEn}
                </h4>

                <div className="mt-2">
                  <span className="text-lg sm:text-xl font-extrabold text-emerald-900 font-mono tracking-tight">
                    {prayer.timeFormatted}
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-2 border-t border-gray-100">
                {isCurrent && (
                  <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-amber-700 bg-amber-200/60 px-2 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-ping"></span>
                    <span>{lang === "bn" ? "বর্তমান ওয়াক্ত" : "Current Waqt"}</span>
                  </span>
                )}
                {isNext && (
                  <span className="inline-flex items-center space-x-1 text-[11px] font-bold text-emerald-800 bg-emerald-200/60 px-2 py-0.5 rounded-full">
                    <Clock className="w-3 h-3 text-emerald-700" />
                    <span>{lang === "bn" ? "পরবর্তী ওয়াক্ত" : "Next Waqt"}</span>
                  </span>
                )}
                {!isCurrent && !isNext && (
                  <span className="text-[11px] text-gray-500 font-medium">
                    {prayer.reminderEnabled
                      ? (lang === "bn" ? "১ ঘণ্টা আগে অ্যালার্ট" : "1h alert active")
                      : (lang === "bn" ? "অ্যালার্ট বন্ধ" : "Alert off")}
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
