"use client";

import React, { useState } from "react";
import { X, Search, MapPin, Navigation, Check } from "lucide-react";
import { BANGLADESH_DISTRICTS, District } from "../data/bangladeshDistricts";

interface DistrictModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDistrictId: string;
  onSelectDistrict: (districtId: string) => void;
  onUseGps: (lat: number, lng: number) => void;
  lang: "bn" | "en";
}

export const DistrictModal: React.FC<DistrictModalProps> = ({
  isOpen,
  onClose,
  selectedDistrictId,
  onSelectDistrict,
  onUseGps,
  lang
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDivision, setSelectedDivision] = useState<string>("all");
  const [isGpsLoading, setIsGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);

  if (!isOpen) return null;

  const divisions = [
    { id: "all", bn: "সকল", en: "All" },
    { id: "ঢাকা", bn: "ঢাকা", en: "Dhaka" },
    { id: "ময়মনসিংহ", bn: "ময়মনসিংহ", en: "Mymensingh" },
    { id: "চট্টগ্রাম", bn: "চট্টগ্রাম", en: "Chattogram" },
    { id: "সিলেট", bn: "সিলেট", en: "Sylhet" },
    { id: "রাজশাহী", bn: "রাজশাহী", en: "Rajshahi" },
    { id: "রংপুর", bn: "রংপুর", en: "Rangpur" },
    { id: "খুলনা", bn: "খুলনা", en: "Khulna" },
    { id: "বরিশাল", bn: "বরিশাল", en: "Barishal" },
  ];

  const filteredDistricts = BANGLADESH_DISTRICTS.filter((d) => {
    const matchesSearch =
      d.nameBn.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.nameEn.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDivision =
      selectedDivision === "all" || d.divisionBn === selectedDivision;
    return matchesSearch && matchesDivision;
  });

  const handleGpsDetect = () => {
    if (!navigator.geolocation) {
      setGpsError(lang === "bn" ? "আপনার ব্রাউজার লোকেশন সাপোর্ট করে না" : "Geolocation not supported");
      return;
    }

    setIsGpsLoading(true);
    setGpsError(null);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setIsGpsLoading(false);
        onUseGps(pos.coords.latitude, pos.coords.longitude);
        onClose();
      },
      (err) => {
        setIsGpsLoading(false);
        setGpsError(
          lang === "bn"
            ? "লোকেশন সনাক্ত করা সম্ভব হয়নি। অনুগ্রহ করে পারমিশন দিন।"
            : "Could not detect location. Please grant permission."
        );
      },
      { timeout: 10000 }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-emerald-100 overflow-hidden">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold">
              {lang === "bn" ? "জেলা বা অবস্থান নির্বাচন করুন" : "Select District or Location"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-emerald-200 hover:text-white hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* GPS Quick Action */}
        <div className="p-4 bg-emerald-50 border-b border-emerald-100">
          <button
            onClick={handleGpsDetect}
            disabled={isGpsLoading}
            className="w-full py-2.5 px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold text-sm flex items-center justify-center space-x-2 transition-all shadow-sm"
          >
            <Navigation className={`w-4 h-4 text-amber-300 ${isGpsLoading ? "animate-spin" : ""}`} />
            <span>
              {isGpsLoading
                ? (lang === "bn" ? "সনাক্ত করা হচ্ছে..." : "Detecting...")
                : (lang === "bn" ? "আমার বর্তমান GPS অবস্থান স্বয়ংক্রিয়ভাবে নিন" : "Auto-detect my current GPS location")}
            </span>
          </button>
          {gpsError && <p className="text-xs text-red-600 mt-2 text-center">{gpsError}</p>}
        </div>

        {/* Search & Divisions */}
        <div className="p-4 border-b border-gray-100 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={lang === "bn" ? "জেলার নাম দিয়ে খুঁজুন (যেমন: ঢাকা, দেওয়ানগঞ্জ, চট্টগ্রাম)..." : "Search district..."}
              className="w-full pl-9 pr-4 py-2 border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-emerald-600 border-gray-200"
            />
          </div>

          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
            {divisions.map((div) => (
              <button
                key={div.id}
                onClick={() => setSelectedDivision(div.id)}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap font-medium transition-colors ${
                  selectedDivision === div.id
                    ? "bg-emerald-800 text-amber-300 shadow-sm"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {lang === "bn" ? div.bn : div.en}
              </button>
            ))}
          </div>
        </div>

        {/* District Grid */}
        <div className="p-4 overflow-y-auto flex-1 grid grid-cols-2 sm:grid-cols-3 gap-2">
          {filteredDistricts.map((d) => {
            const isSelected = selectedDistrictId === d.id;
            return (
              <button
                key={d.id}
                onClick={() => {
                  onSelectDistrict(d.id);
                  onClose();
                }}
                className={`p-3 rounded-xl text-left border transition-all flex items-center justify-between ${
                  isSelected
                    ? "border-emerald-700 bg-emerald-50 text-emerald-950 font-bold shadow-sm"
                    : "border-gray-200 hover:border-emerald-400 hover:bg-emerald-50/40 text-gray-800"
                }`}
              >
                <div>
                  <p className="text-sm font-semibold">{lang === "bn" ? d.nameBn : d.nameEn}</p>
                  <p className="text-[11px] text-gray-500">{lang === "bn" ? d.divisionBn : d.divisionEn}</p>
                </div>
                {isSelected && <Check className="w-4 h-4 text-emerald-700 shrink-0" />}
              </button>
            );
          })}
          {filteredDistricts.length === 0 && (
            <div className="col-span-full py-8 text-center text-gray-500 text-sm">
              {lang === "bn" ? "কোনো জেলা খুঁজে পাওয়া যায়নি।" : "No districts found."}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
