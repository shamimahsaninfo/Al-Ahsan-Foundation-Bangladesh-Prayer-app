"use client";

import React from "react";
import { Heart, MapPin, Mail, Globe, ExternalLink } from "lucide-react";

interface FooterProps {
  lang: "bn" | "en";
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="bg-emerald-950 text-emerald-200 border-t border-emerald-800/60 pt-12 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-emerald-900">
          {/* Col 1: About */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-2xl">🕌</span>
              <h3 className="text-lg font-bold text-white">
                {lang === "bn" ? "আল-আহসান ফাউন্ডেশন বাংলাদেশ" : "Al-Ahsan Foundation Bangladesh"}
              </h3>
            </div>
            <p className="text-xs text-emerald-300 leading-relaxed mb-4">
              {lang === "bn"
                ? "দ্বীনি খেদমত ও আধুনিক প্রযুক্তির সমন্বয়ে মানুষের দৈনন্দিন ইবাদতকে সহজতর করার প্রত্যয়ে নিবেদিত একটি অরাজনৈতিক ইসলামিক প্ল্যাটফর্ম।"
                : "Dedicated to facilitating daily worship through the harmonious blend of Islamic values and modern technology."}
            </p>
            <div className="inline-flex items-center space-x-2 text-xs text-amber-300 font-mono bg-emerald-900/60 px-3 py-1.5 rounded-lg border border-emerald-800">
              <span>Vercel Hosted:</span>
              <a
                href="https://alahsanfoundationbangladeshprayeraa.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-white inline-flex items-center gap-1"
              >
                <span>alahsanfoundation...vercel.app</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Col 2: Features */}
          <div className="space-y-2 text-xs">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
              {lang === "bn" ? "প্রধান বৈশিষ্ট্যসমূহ" : "Core Features"}
            </h4>
            <p>✓ {lang === "bn" ? "নামাজের ১ ঘণ্টা পূর্বে প্রস্তুতিমূলক সতর্কবার্তা" : "1-Hour advance salah preparation alerts"}</p>
            <p>✓ {lang === "bn" ? "বাংলাদেশের ৬৪ জেলার নির্ভুল ইসলামিক ফাউন্ডেশন সময়সূচি" : "Precise times for 64 Bangladesh districts"}</p>
            <p>✓ {lang === "bn" ? "জিমেইল ইমেইল ও মোবাইল পুশ নোটিফিকেশন" : "Gmail and mobile push notifications"}</p>
            <p>✓ {lang === "bn" ? "অফলাইন ডিজিটাল তাসবীহ ও কিবলা কম্পাস" : "Digital Tasbeeh and accurate Qibla compass"}</p>
            <p>✓ {lang === "bn" ? "স্থায়ী বার্ষিক ও মাসিক সময়সূচি ক্যালেন্ডার" : "Permanent annual & monthly calendar"}</p>
          </div>

          {/* Col 3: Contact */}
          <div className="space-y-2 text-xs">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-2">
              {lang === "bn" ? "যোগাযোগ ও ঠিকানা" : "Contact & Location"}
            </h4>
            <p className="flex items-start space-x-2">
              <MapPin className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>
                {lang === "bn"
                  ? "দেওয়ানগঞ্জ, জামালপুর, ময়মনসিংহ বিভাগ, বাংলাদেশ"
                  : "Dewanganj, Jamalpur, Mymensingh, Bangladesh"}
              </span>
            </p>
            <p className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-amber-400 shrink-0" />
              <a href="mailto:supportalahsanai@gmail.com" className="hover:text-amber-300 underline font-mono">
                supportalahsanai@gmail.com
              </a>
            </p>
            <p className="flex items-center space-x-2">
              <Globe className="w-4 h-4 text-amber-400 shrink-0" />
              <a href="https://github.com/shamimahsaninfo/Al-Ahsan-Foundation-Bangladesh-Prayer-app" target="_blank" rel="noreferrer" className="hover:text-amber-300 underline">
                GitHub Repository
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-400 gap-2">
          <p>© {new Date().getFullYear()} Al-Ahsan Foundation Bangladesh. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400 inline" />
            <span>for the Muslim Ummah</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
