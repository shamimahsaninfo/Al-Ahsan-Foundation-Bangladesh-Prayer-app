"use client";

import React, { useState } from "react";
import { MapPin, Globe, Bell, User, Volume2, VolumeX, ShieldCheck, Moon, Sun } from "lucide-react";
import { District } from "../data/bangladeshDistricts";
import { UserProfile } from "../lib/types";
import { playIslamicChime } from "../lib/audioNotification";

interface NavbarProps {
  currentDistrict: District;
  onOpenDistrictModal: () => void;
  lang: "bn" | "en";
  setLang: (lang: "bn" | "en") => void;
  userProfile: UserProfile;
  onOpenAuthModal: () => void;
  onOpenAdminModal: () => void;
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentDistrict,
  onOpenDistrictModal,
  lang,
  setLang,
  userProfile,
  onOpenAuthModal,
  onOpenAdminModal,
  soundEnabled,
  setSoundEnabled,
  activeTab,
  setActiveTab
}) => {
  return (
    <header className="sticky top-0 z-40 bg-emerald-900/95 backdrop-blur-md text-white border-b border-emerald-700/50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab("home")}>
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-amber-200 flex items-center justify-center text-emerald-950 font-bold shadow-inner">
              <span className="text-xl">🕌</span>
            </div>
            <div>
              <h1 className="text-base sm:text-lg font-bold tracking-tight text-white leading-tight">
                {lang === "bn" ? "আল-আহসান ফাউন্ডেশন" : "Al-Ahsan Foundation"}
              </h1>
              <p className="text-xs text-emerald-300 font-medium">
                {lang === "bn" ? "স্মার্ট সালাহ রিমাইন্ডার" : "Smart Salah Reminder"}
              </p>
            </div>
          </div>

          {/* Nav Tabs (Desktop) */}
          <nav className="hidden md:flex items-center space-x-1 text-sm font-medium">
            <button
              onClick={() => setActiveTab("home")}
              className={`px-3 py-2 rounded-lg transition-colors ${
                activeTab === "home" ? "bg-emerald-800 text-amber-300" : "text-emerald-100 hover:bg-emerald-800/60"
              }`}
            >
              {lang === "bn" ? "আজকের নামাজ" : "Today's Prayer"}
            </button>
            <button
              onClick={() => setActiveTab("calendar")}
              className={`px-3 py-2 rounded-lg transition-colors ${
                activeTab === "calendar" ? "bg-emerald-800 text-amber-300" : "text-emerald-100 hover:bg-emerald-800/60"
              }`}
            >
              {lang === "bn" ? "মাসিক ক্যালেন্ডার" : "Monthly Timetable"}
            </button>
            <button
              onClick={() => setActiveTab("reminders")}
              className={`px-3 py-2 rounded-lg transition-colors ${
                activeTab === "reminders" ? "bg-emerald-800 text-amber-300" : "text-emerald-100 hover:bg-emerald-800/60"
              }`}
            >
              {lang === "bn" ? "১ ঘণ্টা সতর্কতা" : "1h Reminder"}
            </button>
            <button
              onClick={() => setActiveTab("tasbeeh")}
              className={`px-3 py-2 rounded-lg transition-colors ${
                activeTab === "tasbeeh" ? "bg-emerald-800 text-amber-300" : "text-emerald-100 hover:bg-emerald-800/60"
              }`}
            >
              {lang === "bn" ? "তাসবীহ ও কিবলা" : "Tasbeeh & Qibla"}
            </button>
            <button
              onClick={() => setActiveTab("duas")}
              className={`px-3 py-2 rounded-lg transition-colors ${
                activeTab === "duas" ? "bg-emerald-800 text-amber-300" : "text-emerald-100 hover:bg-emerald-800/60"
              }`}
            >
              {lang === "bn" ? "দোয়া ও জিকির" : "Duas"}
            </button>
          </nav>

          {/* Quick Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Location Selector */}
            <button
              onClick={onOpenDistrictModal}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-full bg-emerald-800/80 hover:bg-emerald-800 border border-emerald-600/50 text-xs sm:text-sm text-emerald-100 transition-all shadow-sm"
              title="লোকেশন পরিবর্তন করুন"
            >
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span className="max-w-[90px] sm:max-w-none truncate font-medium">
                {lang === "bn" ? currentDistrict.nameBn : currentDistrict.nameEn}
              </span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) playIslamicChime();
              }}
              className="p-2 rounded-full hover:bg-emerald-800/80 text-emerald-200 transition-colors"
              title={soundEnabled ? "সাউন্ড বন্ধ করুন" : "সাউন্ড চালু করুন"}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-amber-300" /> : <VolumeX className="w-4 h-4 text-emerald-400" />}
            </button>

            {/* Language Switch */}
            <button
              onClick={() => setLang(lang === "bn" ? "en" : "bn")}
              className="px-2 py-1 rounded text-xs font-semibold bg-emerald-950/60 hover:bg-emerald-950 border border-emerald-700 text-amber-300 transition-colors"
              title="ভাষা পরিবর্তন"
            >
              {lang === "bn" ? "EN" : "বাং"}
            </button>

            {/* Admin Dashboard shortcut */}
            <button
              onClick={onOpenAdminModal}
              className="hidden lg:flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-950 text-xs font-medium text-emerald-300 border border-emerald-700/80 transition-all"
              title="অ্যাডমিন ড্যাশবোর্ড"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{lang === "bn" ? "অ্যাডমিন" : "Admin"}</span>
            </button>

            {/* Google User Avatar / Login */}
            <button
              onClick={onOpenAuthModal}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 text-emerald-950 hover:from-amber-400 hover:to-amber-300 text-xs sm:text-sm font-semibold transition-all shadow-sm"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {userProfile.isLoggedIn
                  ? (lang === "bn" ? userProfile.name.split(" ")[0] : userProfile.name.split(" ")[0])
                  : (lang === "bn" ? "লগইন" : "Sign In")}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Bar */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-emerald-800/80 text-xs font-medium">
          <button
            onClick={() => setActiveTab("home")}
            className={`py-1 px-2 rounded ${activeTab === "home" ? "text-amber-300 font-bold" : "text-emerald-200"}`}
          >
            {lang === "bn" ? "নামাজ" : "Salah"}
          </button>
          <button
            onClick={() => setActiveTab("reminders")}
            className={`py-1 px-2 rounded ${activeTab === "reminders" ? "text-amber-300 font-bold" : "text-emerald-200"}`}
          >
            {lang === "bn" ? "সতর্কতা" : "Alerts"}
          </button>
          <button
            onClick={() => setActiveTab("calendar")}
            className={`py-1 px-2 rounded ${activeTab === "calendar" ? "text-amber-300 font-bold" : "text-emerald-200"}`}
          >
            {lang === "bn" ? "ক্যালেন্ডার" : "Calendar"}
          </button>
          <button
            onClick={() => setActiveTab("tasbeeh")}
            className={`py-1 px-2 rounded ${activeTab === "tasbeeh" ? "text-amber-300 font-bold" : "text-emerald-200"}`}
          >
            {lang === "bn" ? "তাসবীহ" : "Tasbeeh"}
          </button>
          <button
            onClick={() => setActiveTab("duas")}
            className={`py-1 px-2 rounded ${activeTab === "duas" ? "text-amber-300 font-bold" : "text-emerald-200"}`}
          >
            {lang === "bn" ? "দোয়া" : "Duas"}
          </button>
        </div>
      </div>
    </header>
  );
};
