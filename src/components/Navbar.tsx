"use client";

import React, { useState } from "react";
import { MapPin, Globe, Bell, User, Volume2, VolumeX, ShieldCheck, Moon, Sun, Sparkles } from "lucide-react";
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
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md text-slate-800 border-b border-sky-100 shadow-sm transition-all animate-drop-down">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group" 
            onClick={() => setActiveTab("home")}
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-cyan-400 flex items-center justify-center text-white font-bold shadow-md shadow-sky-200 transition-transform group-hover:scale-105">
              <span className="text-xl">🕌</span>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h1 className="text-base sm:text-lg font-bold tracking-tight text-slate-900 leading-tight">
                  {lang === "bn" ? "আল-আহসান ফাউন্ডেশন" : "Al-Ahsan Foundation"}
                </h1>
                <Sparkles className="w-4 h-4 text-sky-500 animate-celestial" />
              </div>
              <p className="text-xs text-sky-600 font-medium">
                {lang === "bn" ? "স্মার্ট সালাহ রিমাইন্ডার" : "Smart Salah Reminder"}
              </p>
            </div>
          </div>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center space-x-1 text-sm font-medium">
            <button
              onClick={() => setActiveTab("home")}
              className={`px-3 py-2 rounded-xl transition-all ${
                activeTab === "home"
                  ? "bg-sky-50 text-sky-700 font-bold border border-sky-200 shadow-sm"
                  : "text-slate-600 hover:text-sky-600 hover:bg-slate-50"
              }`}
            >
              {lang === "bn" ? "আজকের নামাজ" : "Today's Prayers"}
            </button>
            <button
              onClick={() => setActiveTab("calendar")}
              className={`px-3 py-2 rounded-xl transition-all ${
                activeTab === "calendar"
                  ? "bg-sky-50 text-sky-700 font-bold border border-sky-200 shadow-sm"
                  : "text-slate-600 hover:text-sky-600 hover:bg-slate-50"
              }`}
            >
              {lang === "bn" ? "মাসিক ক্যালেন্ডার" : "Calendar"}
            </button>
            <button
              onClick={() => setActiveTab("alert")}
              className={`px-3 py-2 rounded-xl transition-all ${
                activeTab === "alert"
                  ? "bg-sky-50 text-sky-700 font-bold border border-sky-200 shadow-sm"
                  : "text-slate-600 hover:text-sky-600 hover:bg-slate-50"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
                {lang === "bn" ? "৩০ মিনিট অ্যালার্ম" : "30-min Alarm"}
              </span>
            </button>
            <button
              onClick={() => setActiveTab("tasbeeh")}
              className={`px-3 py-2 rounded-xl transition-all ${
                activeTab === "tasbeeh"
                  ? "bg-sky-50 text-sky-700 font-bold border border-sky-200 shadow-sm"
                  : "text-slate-600 hover:text-sky-600 hover:bg-slate-50"
              }`}
            >
              {lang === "bn" ? "তাসবীহ ও কিবলা" : "Tasbeeh & Qibla"}
            </button>
            <button
              onClick={() => setActiveTab("duas")}
              className={`px-3 py-2 rounded-xl transition-all ${
                activeTab === "duas"
                  ? "bg-sky-50 text-sky-700 font-bold border border-sky-200 shadow-sm"
                  : "text-slate-600 hover:text-sky-600 hover:bg-slate-50"
              }`}
            >
              {lang === "bn" ? "দোয়া ও জিকির" : "Duas & Azkar"}
            </button>
          </nav>

          {/* Action Tools */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* District Selector Pill */}
            <button
              onClick={onOpenDistrictModal}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-sky-50 border border-sky-200 text-xs sm:text-sm text-sky-800 transition-all shadow-sm hover:border-sky-300"
              title={lang === "bn" ? "জেলা পরিবর্তন করুন" : "Change District"}
            >
              <MapPin className="w-3.5 h-3.5 text-sky-500" />
              <span className="max-w-[95px] sm:max-w-none truncate font-semibold">
                {lang === "bn" ? currentDistrict.nameBn : currentDistrict.nameEn}
              </span>
            </button>

            {/* Sound Toggle */}
            <button
              onClick={() => {
                const nextVal = !soundEnabled;
                setSoundEnabled(nextVal);
                if (nextVal) playIslamicChime();
              }}
              className="p-2 rounded-full hover:bg-sky-50 text-slate-500 hover:text-sky-600 border border-transparent hover:border-sky-100 transition-colors"
              title={soundEnabled ? "শব্দ বন্ধ করুন" : "শব্দ চালু করুন"}
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4 text-sky-600" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === "bn" ? "en" : "bn")}
              className="px-2.5 py-1 rounded-lg text-xs font-bold bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-700 transition-colors"
              title="Change Language"
            >
              {lang === "bn" ? "EN" : "বাং"}
            </button>

            {/* Google / Account Button */}
            <button
              onClick={onOpenAuthModal}
              className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-sky-500 to-cyan-500 text-white hover:from-sky-600 hover:to-cyan-600 text-xs sm:text-sm font-semibold transition-all shadow-md shadow-sky-200 active:scale-95"
            >
              {userProfile.isLoggedIn ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                  <span className="max-w-[85px] sm:max-w-[120px] truncate">{userProfile.name}</span>
                </>
              ) : (
                <>
                  <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
                  </svg>
                  <span>{lang === "bn" ? "Google লগইন" : "Sign In"}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Tabs */}
        <div className="flex md:hidden items-center justify-around py-2 border-t border-sky-100 text-xs font-semibold">
          <button
            onClick={() => setActiveTab("home")}
            className={`py-1.5 px-2.5 rounded-lg transition-colors ${
              activeTab === "home" ? "bg-sky-50 text-sky-600 font-bold" : "text-slate-600"
            }`}
          >
            {lang === "bn" ? "নামাজ" : "Prayer"}
          </button>
          <button
            onClick={() => setActiveTab("alert")}
            className={`py-1.5 px-2.5 rounded-lg transition-colors ${
              activeTab === "alert" ? "bg-sky-50 text-sky-600 font-bold" : "text-slate-600"
            }`}
          >
            {lang === "bn" ? "৩০ মি. অ্যালার্ম" : "Alarm"}
          </button>
          <button
            onClick={() => setActiveTab("calendar")}
            className={`py-1.5 px-2.5 rounded-lg transition-colors ${
              activeTab === "calendar" ? "bg-sky-50 text-sky-600 font-bold" : "text-slate-600"
            }`}
          >
            {lang === "bn" ? "ক্যালেন্ডার" : "Calendar"}
          </button>
          <button
            onClick={() => setActiveTab("tasbeeh")}
            className={`py-1.5 px-2.5 rounded-lg transition-colors ${
              activeTab === "tasbeeh" ? "bg-sky-50 text-sky-600 font-bold" : "text-slate-600"
            }`}
          >
            {lang === "bn" ? "কিবলা" : "Qibla"}
          </button>
          <button
            onClick={() => setActiveTab("duas")}
            className={`py-1.5 px-2.5 rounded-lg transition-colors ${
              activeTab === "duas" ? "bg-sky-50 text-sky-600 font-bold" : "text-slate-600"
            }`}
          >
            {lang === "bn" ? "দোয়া" : "Duas"}
          </button>
        </div>
      </div>
    </header>
  );
};
