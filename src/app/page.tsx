"use client";

import React, { useState, useEffect } from "react";
import { BANGLADESH_DISTRICTS, District } from "../data/bangladeshDistricts";
import { UserPreferences, UserProfile, PrayerName } from "../lib/types";
import { calculatePrayerTimes, getDistrictById } from "../lib/prayerCalculator";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection";
import { PrayerCards } from "../components/PrayerCards";
import { OneHourAlertSpotlight } from "../components/OneHourAlertSpotlight";
import { DistrictModal } from "../components/DistrictModal";
import { MonthlyCalendar } from "../components/MonthlyCalendar";
import { TasbeehAndQibla } from "../components/TasbeehAndQibla";
import { DailyDuas } from "../components/DailyDuas";
import { AuthModal } from "../components/AuthModal";
import { AdminPanelModal } from "../components/AdminPanelModal";
import { Footer } from "../components/Footer";
import { playIslamicChime, sendBrowserNotification, startContinuousAlarm } from "../lib/audioNotification";
import { saveUserPrayerSettings } from "../lib/supabase";

export default function Home() {
  const [isClient, setIsClient] = useState(false);

  // User Preferences State - Default lead time is 30 minutes
  const [prefs, setPrefs] = useState<UserPreferences>({
    districtId: "dhaka",
    useGps: false,
    madhab: "hanafi",
    calculationMethod: "Karachi",
    leadTimeMinutes: 30, // 30 minutes advance alarm
    remindersEnabled: true,
    soundEnabled: true,
    emailAlertsEnabled: true,
    pushNotificationsEnabled: true,
    perPrayerReminders: {
      fajr: true,
      dhuhr: true,
      asr: true,
      maghrib: true,
      isha: true,
    },
    language: "bn",
  });

  // User Profile State
  const [userProfile, setUserProfile] = useState<UserProfile>({
    isLoggedIn: true,
    name: "Al-Ahsan Member",
    email: "supportalahsanai@gmail.com",
    avatarUrl: "",
    createdAt: new Date().toISOString(),
  });

  // Modals & Navigation
  const [activeTab, setActiveTab] = useState("home");
  const [isDistrictModalOpen, setIsDistrictModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [systemAnnouncement, setSystemAnnouncement] = useState(
    "আলহামদুলিল্লাহ! আল-আহসান ফাউন্ডেশন বাংলাদেশ স্মার্ট সালাহ ও ৩০ মিনিট আজান অ্যালার্ম সিস্টেমে স্বাগতম।"
  );

  // Load preferences from localStorage on mount
  useEffect(() => {
    setIsClient(true);
    try {
      const savedPrefs = localStorage.getItem("alahsan_prayer_prefs");
      if (savedPrefs) {
        setPrefs((prev) => ({ ...prev, ...JSON.parse(savedPrefs) }));
      }
      const savedUser = localStorage.getItem("alahsan_prayer_user");
      if (savedUser) {
        setUserProfile(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Save preferences
  const updatePrefs = (updated: Partial<UserPreferences>) => {
    setPrefs((prev) => {
      const next = { ...prev, ...updated };
      if (typeof window !== "undefined") {
        try {
          localStorage.setItem("alahsan_prayer_prefs", JSON.stringify(next));
          // Also sync to Supabase if logged in
          if (userProfile.email) {
            saveUserPrayerSettings(userProfile.email, next);
          }
        } catch (e) {}
      }
      return next;
    });
  };

  const handleLogin = (name: string, email: string) => {
    const newProfile: UserProfile = {
      isLoggedIn: true,
      name,
      email,
      createdAt: new Date().toISOString(),
    };
    setUserProfile(newProfile);
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("alahsan_prayer_user", JSON.stringify(newProfile));
        saveUserPrayerSettings(email, prefs);
      } catch (e) {}
    }
  };

  const handleLogout = () => {
    const loggedOut: UserProfile = {
      isLoggedIn: false,
      name: "",
      email: "",
    };
    setUserProfile(loggedOut);
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem("alahsan_prayer_user");
      } catch (e) {}
    }
  };

  const handleTogglePrayerReminder = (id: PrayerName | string) => { const prayerKey = id as PrayerName;
    updatePrefs({
      perPrayerReminders: {
        ...prefs.perPrayerReminders,
        [prayerKey]: !prefs.perPrayerReminders[prayerKey],
      },
    });
  };

  const handleSelectDistrict = (district: District | string) => {
    const id = typeof district === "string" ? district : district.id;
    updatePrefs({ districtId: id, useGps: false });
  };

  const handleUseGps = (lat: number, lng: number) => {
    updatePrefs({ useGps: true, customLat: lat, customLng: lng });
  };

  // Calculations
  const now = new Date();
  const prayerData = calculatePrayerTimes(now, prefs);
  const currentDistrict = getDistrictById(prefs.districtId);

  // Background reminder scheduler check every 30 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      const currentTime = new Date().getTime();
      prayerData.prayers.forEach((prayer) => {
        if (!prayer.reminderEnabled || !prefs.remindersEnabled) return;
        const targetAlertTime = prayer.time.getTime() - prefs.leadTimeMinutes * 60 * 1000;
        const diff = Math.abs(currentTime - targetAlertTime);
        // within 30 seconds
        if (diff < 30000) {
          if (prefs.soundEnabled) startContinuousAlarm();
          if (prefs.pushNotificationsEnabled) {
            sendBrowserNotification(
              prefs.language === "bn"
                ? `🕌 ${prayer.nameBn} নামাজের আর ৩০ মিনিট বাকি`
                : `🕌 30 Minutes until ${prayer.nameEn} Salah`,
              prefs.language === "bn"
                ? `${prayer.nameBn} নামাজের সময় হতে আর ${prefs.leadTimeMinutes} মিনিট বাকি। অনুগ্রহ করে ওজু করে প্রস্তুতি গ্রহণ করুন।`
                : `${prefs.leadTimeMinutes} minutes left until ${prayer.nameEn}. Please prepare for prayer.`
            );
          }
        }
      });
    }, 30000);

    return () => clearInterval(timer);
  }, [prayerData, prefs]);

  const nextPrayerObj = prayerData.prayers.find((p) => p.isNext);
  const nextPrayerName = nextPrayerObj ? (prefs.language === "bn" ? nextPrayerObj.nameBn : nextPrayerObj.nameEn) : "";

  return (
    <div className="flex flex-col min-h-screen bg-white text-slate-800">
      {/* Navigation */}
      <Navbar
        currentDistrict={currentDistrict}
        onOpenDistrictModal={() => setIsDistrictModalOpen(true)}
        lang={prefs.language}
        setLang={(l) => updatePrefs({ language: l })}
        userProfile={userProfile}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
        onOpenAdminModal={() => setIsAdminModalOpen(true)}
        soundEnabled={prefs.soundEnabled}
        setSoundEnabled={(val) => updatePrefs({ soundEnabled: val })}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === "home" && (
          <>
            <HeroSection
              currentDistrict={currentDistrict}
              prayers={prayerData.prayers}
              nextPrayer={prayerData.nextPrayer}
              nextPrayerTime={prayerData.nextPrayerTime}
              currentPrayer={prayerData.currentPrayer}
              sehriEndTime={prayerData.sehriEndTime}
              iftarTime={prayerData.iftarTime}
              sunriseTime={prayerData.sunriseTime}
              ishraqTime={prayerData.ishraqTime}
              tahajjudTime={prayerData.tahajjudTime}
              lang={prefs.language}
              leadTimeMinutes={prefs.leadTimeMinutes}
              onOpenReminderModal={() => setActiveTab("reminders")}
              systemAnnouncement={systemAnnouncement}
            />

            <PrayerCards
              prayers={prayerData.prayers}
              lang={prefs.language}
              onToggleReminder={handleTogglePrayerReminder}
            />

            <OneHourAlertSpotlight
              prefs={prefs}
              onUpdatePrefs={updatePrefs}
              userProfile={userProfile}
              lang={prefs.language}
              nextPrayerName={nextPrayerName}
            />

            <TasbeehAndQibla
              districtName={prefs.language === "bn" ? currentDistrict.nameBn : currentDistrict.nameEn}
              lang={prefs.language}
            />

            <DailyDuas lang={prefs.language} />
          </>
        )}

        {activeTab === "reminders" && (
          <div className="pt-6">
            <OneHourAlertSpotlight
              prefs={prefs}
              onUpdatePrefs={updatePrefs}
              userProfile={userProfile}
              lang={prefs.language}
              nextPrayerName={nextPrayerName}
            />
            <div className="max-w-5xl mx-auto px-4 pb-8">
              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl shadow-sky-100/60 border border-sky-100">
                <h3 className="text-xl font-bold text-slate-900 mb-4">
                  {prefs.language === "bn" ? "ওয়াক্তভিত্তিক সতর্কবার্তা নিয়ন্ত্রণ" : "Individual Prayer Reminders"}
                </h3>
                <div className="space-y-3">
                  {prayerData.prayers.map((prayer) => (
                    <div
                      key={prayer.id}
                      className="flex items-center justify-between p-4 rounded-2xl bg-sky-50/50 border border-sky-100"
                    >
                      <div>
                        <h4 className="font-bold text-slate-900">
                          {prefs.language === "bn" ? prayer.nameBn : prayer.nameEn} ({prayer.arabic})
                        </h4>
                        <p className="text-xs text-sky-700 font-mono font-bold">{prayer.timeFormatted}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={prayer.reminderEnabled}
                          onChange={() => handleTogglePrayerReminder(prayer.id as PrayerName)}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sky-500"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "calendar" && (
          <MonthlyCalendar
            currentDistrict={currentDistrict}
            lang={prefs.language}
          />
        )}

        {activeTab === "tasbeeh" && (
          <TasbeehAndQibla
            districtName={prefs.language === "bn" ? currentDistrict.nameBn : currentDistrict.nameEn}
            lang={prefs.language}
          />
        )}

        {activeTab === "duas" && (
          <DailyDuas lang={prefs.language} />
        )}
      </main>

      {/* Footer */}
      <Footer lang={prefs.language} />

      {/* Modals */}
      <DistrictModal
        isOpen={isDistrictModalOpen}
        onClose={() => setIsDistrictModalOpen(false)}
        selectedDistrict={currentDistrict}
        onSelectDistrict={handleSelectDistrict}
        lang={prefs.language}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        userProfile={userProfile}
        onLogin={handleLogin}
        onLogout={handleLogout}
        lang={prefs.language}
      />

      <AdminPanelModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        lang={prefs.language}
      />
    </div>
  );
}
