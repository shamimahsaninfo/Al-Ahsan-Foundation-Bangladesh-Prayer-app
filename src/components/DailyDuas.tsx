"use client";

import React, { useState } from "react";
import { BookOpen, Copy, Check, Sparkles, Star } from "lucide-react";

interface DailyDuasProps {
  lang: "bn" | "en";
}

const DUAS_LIST = [
  {
    id: "after-azan",
    titleBn: "আজানের পরের দোয়া",
    titleEn: "Dua After Adhan",
    arabic: "اللَّهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ، وَالصَّلَاةِ الْقَائِمَةِ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ",
    pronounceBn: "আল্লাহুম্মা রব্বা হাযিহিদ দাওয়াতিত তাম্মাহ, ওয়াস সালাতিল কায়িমাহ, আতি মুহাম্মাদানিল ওয়াসীলাতা ওয়াল ফাদীলাহ, ওয়াবআছহু মাক্বামাম মাহমূদানিল্লাযী ওয়াআ'দতাহ।",
    meaningBn: "হে আল্লাহ! এই পরিপূর্ণ আহ্বান এবং প্রতিষ্ঠিত নামাজের রব! আমাদের প্রিয় নবী মুহাম্মদ (সাঃ)-কে দান করুন উসিলা ও মর্যাদা, এবং তাঁকে পৌঁছে দিন প্রশংসিত স্থানে যা আপনি ওয়াদা করেছেন।",
    meaningEn: "O Allah, Lord of this perfect call and established prayer, grant Muhammad the intercession and favor, and raise him to the praised station which You have promised him."
  },
  {
    id: "sayyidul-istighfar",
    titleBn: "সাইয়্যিদুল ইস্তিগফার (শ্রেষ্ঠ ক্ষমা প্রার্থনা)",
    titleEn: "Sayyidul Istighfar",
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ لَكَ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أَنْتَ",
    pronounceBn: "আল্লাহুম্মা আনতা রব্বী, লা ইলাহা ইল্লা আনতা, খালাক্বতানী ওয়া আনা আবদুকা, ওয়া আনা আলা আহদিকা ওয়া ওয়া'দিকা মাসতাত্বা'তু, আউযু বিকা মিন শাররি মা সানা'তু, আবূউ লাকা বিনি'মাতিকা আলাইয়্যা, ওয়া আবূউ লাকা বিযাম্বী, ফাগফির লী, ফাইন্নাহু লা ইয়াগফিরুয যুনূবা ইল্লা আনতা।",
    meaningBn: "হে আল্লাহ! আপনিই আমার প্রতিপালক। আপনি ব্যতীত কোনো সত্য উপাস্য নেই। আপনি আমাকে সৃষ্টি করেছেন এবং আমি আপনার দাস। আমি আপনার অঙ্গীকার ও প্রতিশ্রুতির উপর যথাসাধ্য অবিচল আছি...",
    meaningEn: "O Allah, You are my Lord, there is no god but You. You created me and I am Your servant, and I abide by Your covenant and promise as best I can..."
  },
  {
    id: "enter-mosque",
    titleBn: "মসজিদে প্রবেশের দোয়া",
    titleEn: "Dua for Entering the Mosque",
    arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
    pronounceBn: "আল্লাহুম্মাফ তাহলী আবওয়াবা রহমাতিক।",
    meaningBn: "হে আল্লাহ! আমার জন্য আপনার রহমতের দরজাসমূহ উন্মুক্ত করে দিন।",
    meaningEn: "O Allah, open the doors of Your mercy for me."
  },
  {
    id: "exit-mosque",
    titleBn: "মসজিদ হতে বের হওয়ার দোয়া",
    titleEn: "Dua for Leaving the Mosque",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
    pronounceBn: "আল্লাহুম্মা ইন্নী আসআলুকা মিন ফাদ্বলিক।",
    meaningBn: "হে আল্লাহ! নিশ্চয়ই আমি আপনার নিকট আপনার অনুগ্রহ ও বরকত প্রার্থনা করছি।",
    meaningEn: "O Allah, I ask You of Your bounty."
  }
];

export const DailyDuas: React.FC<DailyDuasProps> = ({ lang }) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2500);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-drop-down delay-500">
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-sky-100/60 border border-sky-100">
        <div className="flex items-center space-x-2 pb-6 border-b border-sky-100">
          <BookOpen className="w-5 h-5 text-sky-600" />
          <h3 className="text-2xl font-extrabold text-slate-900">
            {lang === "bn" ? "প্রয়োজনীয় দোয়া ও জিকির" : "Essential Daily Duas"}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {DUAS_LIST.map((dua) => (
            <div
              key={dua.id}
              className="bg-sky-50/40 rounded-2xl p-5 border border-sky-100 flex flex-col justify-between hover:shadow-md hover:border-sky-200 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-bold text-sky-950 text-base">
                    {lang === "bn" ? dua.titleBn : dua.titleEn}
                  </h4>
                  <button
                    onClick={() => handleCopy(dua.id, `${dua.arabic}\n${dua.meaningBn}`)}
                    className="p-1.5 text-slate-400 hover:text-sky-600 rounded-lg hover:bg-sky-100 transition-colors"
                    title="কপি করুন"
                  >
                    {copiedId === dua.id ? (
                      <Check className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Arabic */}
                <p className="text-lg font-serif text-right text-sky-900 leading-relaxed font-semibold mb-3" dir="rtl">
                  {dua.arabic}
                </p>

                {/* Pronunciation */}
                {lang === "bn" && (
                  <p className="text-xs text-slate-700 italic mb-2">
                    <span className="font-semibold text-sky-700">উচ্চারণ:</span> {dua.pronounceBn}
                  </p>
                )}

                {/* Meaning */}
                <p className="text-xs text-slate-600">
                  <span className="font-semibold text-sky-700">
                    {lang === "bn" ? "অর্থ:" : "Meaning:"}
                  </span>{" "}
                  {lang === "bn" ? dua.meaningBn : dua.meaningEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
