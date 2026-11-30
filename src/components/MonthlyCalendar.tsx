"use client";

import React, { useState } from "react";
import { Calendar as CalendarIcon, Printer, ChevronLeft, ChevronRight, Download } from "lucide-react";
import { District } from "../data/bangladeshDistricts";
import { UserPreferences } from "../lib/types";
import { calculatePrayerTimes, formatTime } from "../lib/prayerCalculator";

interface MonthlyCalendarProps {
  currentDistrict: District;
  prefs: UserPreferences;
  lang: "bn" | "en";
}

export const MonthlyCalendar: React.FC<MonthlyCalendarProps> = ({
  currentDistrict,
  prefs,
  lang
}) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // Generate all days in month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];

  for (let d = 1; d <= daysInMonth; d++) {
    const dayDate = new Date(year, month, d);
    const times = calculatePrayerTimes(dayDate, prefs);
    days.push({
      day: d,
      date: dayDate,
      times,
      isToday:
        d === new Date().getDate() &&
        month === new Date().getMonth() &&
        year === new Date().getFullYear(),
    });
  }

  const monthName = currentDate.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
    month: "long",
    year: "numeric"
  });

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-emerald-100">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-gray-100">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold mb-1">
              <CalendarIcon className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "স্থায়ী মাসিক সময়সূচি" : "Monthly Timetable"}</span>
            </div>
            <h3 className="text-2xl font-extrabold text-emerald-950">
              {monthName} — {lang === "bn" ? currentDistrict.nameBn : currentDistrict.nameEn}
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              {lang === "bn" ? "হানাফী মাযহাব ও ইসলামিক ফাউন্ডেশন বাংলাদেশ মান অনুযায়ী গণনাকৃত" : "Calculated according to Islamic Foundation Bangladesh standards"}
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <div className="flex items-center border rounded-xl overflow-hidden shadow-sm">
              <button
                onClick={handlePrevMonth}
                className="p-2 hover:bg-gray-100 text-gray-700 transition-colors"
                title="পূর্ববর্তী মাস"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextMonth}
                className="p-2 hover:bg-gray-100 text-gray-700 transition-colors"
                title="পরবর্তী মাস"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={handlePrint}
              className="px-3 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-xs flex items-center space-x-1.5 shadow-sm transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "প্রিন্ট করুন" : "Print"}</span>
            </button>
          </div>
        </div>

        {/* Timetable */}
        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-emerald-900 text-white font-semibold text-center">
                <th className="py-3 px-2 sm:px-3 rounded-tl-xl">{lang === "bn" ? "তারিখ" : "Date"}</th>
                <th className="py-3 px-2 sm:px-3 bg-emerald-950/50">{lang === "bn" ? "সেহরি শেষ" : "Sehri"}</th>
                <th className="py-3 px-2 sm:px-3">{lang === "bn" ? "ফজর" : "Fajr"}</th>
                <th className="py-3 px-2 sm:px-3">{lang === "bn" ? "সূর্যোদয়" : "Sunrise"}</th>
                <th className="py-3 px-2 sm:px-3">{lang === "bn" ? "যোহর" : "Dhuhr"}</th>
                <th className="py-3 px-2 sm:px-3">{lang === "bn" ? "আসর" : "Asr"}</th>
                <th className="py-3 px-2 sm:px-3 bg-amber-600">{lang === "bn" ? "মাগরিব (ইফতার)" : "Maghrib (Iftar)"}</th>
                <th className="py-3 px-2 sm:px-3 rounded-tr-xl">{lang === "bn" ? "এশা" : "Isha"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-center">
              {days.map((item) => {
                const p = item.times.prayers;
                const fajr = p.find((x) => x.id === "fajr")?.timeFormatted || "";
                const dhuhr = p.find((x) => x.id === "dhuhr")?.timeFormatted || "";
                const asr = p.find((x) => x.id === "asr")?.timeFormatted || "";
                const maghrib = p.find((x) => x.id === "maghrib")?.timeFormatted || "";
                const isha = p.find((x) => x.id === "isha")?.timeFormatted || "";
                const sehri = formatTime(item.times.sehriEndTime, lang);
                const sunrise = formatTime(item.times.sunriseTime, lang);

                return (
                  <tr
                    key={item.day}
                    className={`transition-colors font-mono ${
                      item.isToday
                        ? "bg-amber-100/70 font-bold text-amber-950"
                        : item.day % 2 === 0
                        ? "bg-emerald-50/20 hover:bg-emerald-50/50"
                        : "hover:bg-emerald-50/40"
                    }`}
                  >
                    <td className="py-2.5 px-2 font-sans font-medium">
                      {item.date.toLocaleDateString(lang === "bn" ? "bn-BD" : "en-US", {
                        day: "numeric",
                        weekday: "short"
                      })}
                      {item.isToday && (
                        <span className="block text-[10px] text-amber-700 font-bold">
                          {lang === "bn" ? "(আজ)" : "(Today)"}
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-2 font-semibold text-emerald-800">{sehri}</td>
                    <td className="py-2.5 px-2 text-gray-800">{fajr}</td>
                    <td className="py-2.5 px-2 text-gray-600">{sunrise}</td>
                    <td className="py-2.5 px-2 text-gray-800">{dhuhr}</td>
                    <td className="py-2.5 px-2 text-gray-800">{asr}</td>
                    <td className="py-2.5 px-2 font-bold text-amber-800 bg-amber-50/50">{maghrib}</td>
                    <td className="py-2.5 px-2 text-gray-800">{isha}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
