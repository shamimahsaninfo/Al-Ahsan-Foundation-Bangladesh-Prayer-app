"use client";

import React from "react";
import { Heart, Mail, Phone, Globe, Shield, Sparkles } from "lucide-react";

interface FooterProps {
  lang: "bn" | "en";
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  return (
    <footer className="bg-white border-t border-sky-100 text-slate-600 mt-16 py-12 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-sky-50">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-sky-500 to-cyan-400 flex items-center justify-center text-white font-bold text-sm shadow-md shadow-sky-200">
                আ
              </div>
              <span className="font-extrabold text-slate-900 text-base">
                আল-আহসান ফাউন্ডেশন বাংলাদেশ
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              {lang === "bn"
                ? "বাংলাদেশের ধর্মপ্রাণ মুসলিমদের জন্য ইসলামিক ফাউন্ডেশনের সময় ও সর্বাধুনিক জ্যোতির্বিজ্ঞান ফর্মুলার সমন্বয়ে নির্ভরযোগ্য স্মার্ট সালাহ ও আজান অ্যালার্ম অ্যাপ্লিকেশন।"
                : "A modern, reliable prayer times and advance salah reminder application for Bangladesh."}
            </p>
          </div>

          {/* Quick links */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900">
              {lang === "bn" ? "প্রয়োজনীয় সেবা" : "Features"}
            </h4>
            <ul className="text-xs space-y-2 text-slate-600">
              <li>• ৬৪ জেলার সঠিক ওয়াক্ত</li>
              <li>• নামাজের ৩০ মিনিট পূর্বে স্বয়ংক্রিয় অ্যালার্ম</li>
              <li>• কিবলা কম্পাস ও ডিজিটাল তাসবীহ</li>
              <li>• প্রয়োজনীয় দৈনন্দিন দোয়া ও জিকির</li>
              <li>• সুপাবেজ (Supabase) ক্লাউড সিঙ্ক</li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-900">
              {lang === "bn" ? "যোগাযোগ ও সহায়তা" : "Contact & Support"}
            </h4>
            <div className="text-xs space-y-2 text-slate-600">
              <p className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-sky-500" />
                <span>supportalahsanai@gmail.com</span>
              </p>
              <p className="flex items-center space-x-2">
                <Globe className="w-3.5 h-3.5 text-sky-500" />
                <span>alahsanfoundationbangladeshprayeraa.vercel.app</span>
              </p>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-[11px] font-semibold border border-sky-200 mt-2">
                <Shield className="w-3 h-3 text-sky-600" />
                <span>১০০% ইসলামিক ফাউন্ডেশন বাংলাদেশ নির্ভুল হিসাব</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
          <p>© {new Date().getFullYear()} Al-Ahsan Foundation Bangladesh. সর্বস্বত্ব সংরক্ষিত।</p>
          <p className="flex items-center space-x-1 text-slate-500">
            <span>নির্মিত হয়েছে মুসলিম উম্মাহর খেদমতে</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
          </p>
        </div>
      </div>
    </footer>
  );
};
