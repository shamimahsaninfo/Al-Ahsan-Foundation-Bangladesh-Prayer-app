import { Coordinates, CalculationMethod, PrayerTimes, Madhab, Prayer, Qibla, SunnahTimes } from "adhan";
import { BANGLADESH_DISTRICTS, District } from "../data/bangladeshDistricts";
import { PrayerItem, PrayerName, UserPreferences } from "./types";

export function getDistrictById(id: string): District {
  const found = BANGLADESH_DISTRICTS.find((d) => d.id === id);
  return found || BANGLADESH_DISTRICTS[0]; // fallback to Dhaka
}

export function formatTime(date: Date, lang: "bn" | "en" = "bn"): string {
  let hours = date.getHours();
  const minutes = date.getMinutes();
  const ampm = hours >= 12 ? (lang === "bn" ? "PM" : "PM") : (lang === "bn" ? "AM" : "AM");
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 should be 12
  const minuteStr = minutes < 10 ? `0${minutes}` : `${minutes}`;
  const hourStr = `${hours}`;

  const englishFormatted = `${hourStr}:${minuteStr} ${ampm}`;
  if (lang === "en") return englishFormatted;

  // Bengali numbers map
  const bnDigits: { [key: string]: string } = {
    "0": "০", "1": "১", "2": "২", "3": "৩", "4": "৪",
    "5": "৫", "6": "৬", "7": "৭", "8": "৮", "9": "৯"
  };
  const bnFormatted = englishFormatted.replace(/[0-9]/g, (w) => bnDigits[w] || w);
  return bnFormatted;
}

export function calculatePrayerTimes(
  date: Date,
  prefs: UserPreferences
): {
  prayers: PrayerItem[];
  currentPrayer: PrayerName | "none";
  nextPrayer: PrayerName | "none";
  nextPrayerTime: Date | null;
  sunriseTime: Date;
  sunsetTime: Date;
  sehriEndTime: Date;
  iftarTime: Date;
  ishraqTime: Date;
  tahajjudTime: Date;
  qiblaAngle: number;
} {
  const district = getDistrictById(prefs.districtId);
  const lat = prefs.useGps && prefs.customLat ? prefs.customLat : district.lat;
  const lng = prefs.useGps && prefs.customLng ? prefs.customLng : district.lng;

  const coordinates = new Coordinates(lat, lng);

  let params = CalculationMethod.Karachi(); // Islamic Foundation Bangladesh follows Karachi angles (18 / 18)
  if (prefs.calculationMethod === "MuslimWorldLeague") params = CalculationMethod.MuslimWorldLeague();
  else if (prefs.calculationMethod === "UmmAlQura") params = CalculationMethod.UmmAlQura();
  else if (prefs.calculationMethod === "Egyptian") params = CalculationMethod.Egyptian();
  else if (prefs.calculationMethod === "NorthAmerica") params = CalculationMethod.NorthAmerica();

  if (prefs.madhab === "shafi") {
    params.madhab = Madhab.Shafi;
  } else {
    params.madhab = Madhab.Hanafi; // default in Bangladesh
  }

  const pt = new PrayerTimes(coordinates, date, params);
  const sunnah = new SunnahTimes(pt);

  // Next prayer
  const current = pt.currentPrayer();
  const next = pt.nextPrayer();

  const mapPrayerName = (p: string): PrayerName | "none" => {
    switch (p) {
      case Prayer.Fajr: return "fajr";
      case Prayer.Dhuhr: return "dhuhr";
      case Prayer.Asr: return "asr";
      case Prayer.Maghrib: return "maghrib";
      case Prayer.Isha: return "isha";
      default: return "none";
    }
  };

  const currentP = mapPrayerName(current);
  let nextP = mapPrayerName(next);

  let nextTime: Date | null = null;
  if (nextP === "fajr") nextTime = pt.fajr;
  else if (nextP === "dhuhr") nextTime = pt.dhuhr;
  else if (nextP === "asr") nextTime = pt.asr;
  else if (nextP === "maghrib") nextTime = pt.maghrib;
  else if (nextP === "isha") nextTime = pt.isha;
  else {
    // If today's prayers are all finished, next is tomorrow's Fajr
    const tomorrow = new Date(date);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowPt = new PrayerTimes(coordinates, tomorrow, params);
    nextP = "fajr";
    nextTime = tomorrowPt.fajr;
  }

  // Sehri ends roughly 8-10 minutes before Fajr
  const sehriEnd = new Date(pt.fajr.getTime() - 10 * 60 * 1000);
  // Iftar is at Maghrib
  const iftar = new Date(pt.maghrib.getTime());
  // Ishraq is roughly 15 minutes after sunrise
  const ishraq = new Date(pt.sunrise.getTime() + 15 * 60 * 1000);
  // Tahajjud is recommended in the last third of the night
  const tahajjud = sunnah.lastThirdOfTheNight;

  const prayers: PrayerItem[] = [
    {
      id: "fajr",
      nameBn: "ফজর",
      nameEn: "Fajr",
      arabic: "الفجر",
      time: pt.fajr,
      timeFormatted: formatTime(pt.fajr, prefs.language),
      isCurrent: currentP === "fajr",
      isNext: nextP === "fajr",
      reminderEnabled: prefs.perPrayerReminders.fajr
    },
    {
      id: "dhuhr",
      nameBn: "যোহর",
      nameEn: "Dhuhr",
      arabic: "الظهر",
      time: pt.dhuhr,
      timeFormatted: formatTime(pt.dhuhr, prefs.language),
      isCurrent: currentP === "dhuhr",
      isNext: nextP === "dhuhr",
      reminderEnabled: prefs.perPrayerReminders.dhuhr
    },
    {
      id: "asr",
      nameBn: "আসর",
      nameEn: "Asr",
      arabic: "العصر",
      time: pt.asr,
      timeFormatted: formatTime(pt.asr, prefs.language),
      isCurrent: currentP === "asr",
      isNext: nextP === "asr",
      reminderEnabled: prefs.perPrayerReminders.asr
    },
    {
      id: "maghrib",
      nameBn: "মাগরিব",
      nameEn: "Maghrib",
      arabic: "المغرب",
      time: pt.maghrib,
      timeFormatted: formatTime(pt.maghrib, prefs.language),
      isCurrent: currentP === "maghrib",
      isNext: nextP === "maghrib",
      reminderEnabled: prefs.perPrayerReminders.maghrib
    },
    {
      id: "isha",
      nameBn: "এশা",
      nameEn: "Isha",
      arabic: "العشاء",
      time: pt.isha,
      timeFormatted: formatTime(pt.isha, prefs.language),
      isCurrent: currentP === "isha",
      isNext: nextP === "isha",
      reminderEnabled: prefs.perPrayerReminders.isha
    }
  ];

  const qiblaAngle = Math.round(Qibla(coordinates));

  return {
    prayers,
    currentPrayer: currentP,
    nextPrayer: nextP,
    nextPrayerTime: nextTime,
    sunriseTime: pt.sunrise,
    sunsetTime: pt.maghrib,
    sehriEndTime: sehriEnd,
    iftarTime: iftar,
    ishraqTime: ishraq,
    tahajjudTime: tahajjud,
    qiblaAngle
  };
}

// Approximate Hijri calendar calculation
export function getApproximateHijriDate(date: Date, lang: "bn" | "en" = "bn"): string {
  // Using Intl DateTimeFormat with Islamic calendar
  try {
    const formatter = new Intl.DateTimeFormat(lang === "bn" ? "bn-BD-u-ca-islamic-umalqura" : "en-US-u-ca-islamic-umalqura", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    return formatter.format(date);
  } catch (e) {
    return lang === "bn" ? "১৪৪৮ হিজরি" : "1448 AH";
  }
}
