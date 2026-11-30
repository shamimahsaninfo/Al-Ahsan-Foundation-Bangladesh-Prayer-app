"use client";

import React, { useState } from "react";
import { Calendar as CalendarIcon, Printer, ChevronLeft, ChevronRight, MapPin } from "lucide-react";
import { District } from "../data/bangladeshDistricts";
import { calculatePrayerTimes, formatTime } from "../lib/prayerCalculator";

interface MonthlyCalendarProps {
  currentDistrict: District;
  lang: "bn" | "en";
}

export const MonthlyCalendar: React.FC<MonthlyCalendarProps> = ({ currentDistrict, lang }) => {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthNamesBn = [
    "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
    "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
  ];

  const monthName = lang === "bn" ? monthNamesBn[month] : currentDate.toLocaleDateString("en-US", { month: "long" });

  const rows = [];
  for (let day = 1; day <= daysInMonth; day++) {
    const dayDate = new Date(year, month, day, 12, 0, 0);
    const times = calculatePrayerTimes(dayDate, {
      districtId: currentDistrict.id,
      useGps: false,
      madhab: "hanafi",
      calculationMethod: "Karachi",
      leadTimeMinutes: 30,
      remindersEnabled: true,
      soundEnabled: true,
      emailAlertsEnabled: true,
      pushNotificationsEnabled: true,
      perPrayerReminders: { fajr: true, dhuhr: true, asr: true, maghrib: true, isha: true },
      language: lang,
    });
    rows.push({
      day,
      date: dayDate,
      times
    });
  }

  const toBanglaDigits = (num: number) => {
    if (lang !== "bn") return num.toString();
    const bnNums = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return num.toString().replace(/\d/g, (d) => bnNums[parseInt(d, 10)]);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-drop-down delay-400">
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-sky-100/60 border border-sky-100">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between pb-6 border-b border-sky-100 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-sky-50 text-sky-600 border border-sky-200">
              <CalendarIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {monthName} {toBanglaDigits(year)} - {lang === "bn" ? "নামাজের ক্যালেন্ডার" : "Prayer Calendar"}
              </h3>
              <p className="text-xs text-sky-600 font-semibold flex items-center gap-1 mt-0.5">
                <MapPin className="w-3.5 h-3.5" />
                {lang === "bn" ? currentDistrict.nameBn : currentDistrict.nameEn} জেলা
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
              className="p-2 rounded-xl border border-sky-200 hover:bg-sky-50 text-sky-700"
              title="পূর্ববর্তী মাস"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
              className="p-2 rounded-xl border border-sky-200 hover:bg-sky-50 text-sky-700"
              title="পরবর্তী মাস"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-700 font-bold text-xs flex items-center space-x-1.5 border border-sky-200"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{lang === "bn" ? "প্রিন্ট" : "Print"}</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto mt-6">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead>
              <tr className="bg-sky-50/70 text-sky-900 font-bold border-b border-sky-200">
                <th className="py-3 px-3 rounded-l-xl">{lang === "bn" ? "তারিখ" : "Date"}</th>
                <th className="py-3 px-3">{lang === "bn" ? "সেহরি শেষ" : "Sehri"}</th>
                <th className="py-3 px-3">{lang === "bn" ? "ফজর" : "Fajr"}</th>
                <th className="py-3 px-3">{lang === "bn" ? "যোহর" : "Dhuhr"}</th>
                <th className="py-3 px-3">{lang === "bn" ? "আসর" : "Asr"}</th>
                <th className="py-3 px-3">{lang === "bn" ? "মাগরিব / ইফতার" : "Maghrib"}</th>
                <th className="py-3 px-3 rounded-r-xl">{lang === "bn" ? "এশা" : "Isha"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-sky-50">
              {rows.map(({ day, times }) => {
                const isToday =
                  new Date().getDate() === day &&
                  new Date().getMonth() === month &&
                  new Date().getFullYear() === year;

                const fajr = times.prayers.find((p) => p.id === "fajr")?.timeFormatted || "--:--";
                const dhuhr = times.prayers.find((p) => p.id === "dhuhr")?.timeFormatted || "--:--";
                const asr = times.prayers.find((p) => p.id === "asr")?.timeFormatted || "--:--";
                const maghrib = times.prayers.find((p) => p.id === "maghrib")?.timeFormatted || "--:--";
                const isha = times.prayers.find((p) => p.id === "isha")?.timeFormatted || "--:--";

                return (
                  <tr
                    key={day}
                    className={`transition-colors font-mono ${
                      isToday
                        ? "bg-sky-100/70 font-bold text-sky-950"
                        : "hover:bg-sky-50/40 text-slate-700"
                    }`}
                  >
                    <td className="py-2.5 px-3 font-sans font-medium">
                      {toBanglaDigits(day)} {monthName.substring(0, 3)}
                    </td>
                    <td className="py-2.5 px-3 text-slate-500">{formatTime(times.sehriEndTime, lang)}</td>
                    <td className="py-2.5 px-3">{fajr}</td>
                    <td className="py-2.5 px-3">{dhuhr}</td>
                    <td className="py-2.5 px-3">{asr}</td>
                    <td className="py-2.5 px-3 text-sky-700 font-bold">{maghrib}</td>
                    <td className="py-2.5 px-3">{isha}</td>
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
