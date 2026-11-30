export type PrayerName = "fajr" | "dhuhr" | "asr" | "maghrib" | "isha";

export interface PrayerItem {
  id: PrayerName | "sunrise" | "sunset" | "tahajjud" | "ishraq" | "sehri";
  nameBn: string;
  nameEn: string;
  arabic: string;
  time: Date;
  timeFormatted: string;
  isCurrent: boolean;
  isNext: boolean;
  reminderEnabled: boolean;
}

export interface UserPreferences {
  districtId: string;
  customLat?: number;
  customLng?: number;
  useGps: boolean;
  madhab: "hanafi" | "shafi";
  calculationMethod: "Karachi" | "MuslimWorldLeague" | "UmmAlQura" | "Egyptian" | "NorthAmerica";
  leadTimeMinutes: 15 | 30 | 60; // 60 is standard as per spec
  remindersEnabled: boolean;
  soundEnabled: boolean;
  emailAlertsEnabled: boolean;
  pushNotificationsEnabled: boolean;
  perPrayerReminders: {
    fajr: boolean;
    dhuhr: boolean;
    asr: boolean;
    maghrib: boolean;
    isha: boolean;
  };
  language: "bn" | "en";
}

export interface UserProfile {
  isLoggedIn: boolean;
  name: string;
  email: string;
  avatarUrl?: string;
  createdAt?: string;
}

export interface NotificationLog {
  id: string;
  prayerName: string;
  time: string;
  type: "email" | "push" | "browser";
  status: "sent" | "delivered" | "failed";
  recipient: string;
}
