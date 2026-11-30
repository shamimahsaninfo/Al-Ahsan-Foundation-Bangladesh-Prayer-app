"use client";

import React, { useState, useMemo } from "react";
import { X, Search, MapPin, Check, Compass } from "lucide-react";
import { BANGLADESH_DISTRICTS, District } from "../data/bangladeshDistricts";

interface DistrictModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDistrict: District;
  onSelectDistrict: (district: District) => void;
  lang: "bn" | "en";
}

export const DistrictModal: React.FC<DistrictModalProps> = ({
  isOpen,
  onClose,
  selectedDistrict,
  onSelectDistrict,
  lang
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDivision, setSelectedDivision] = useState<string>("All");

  const divisions = [
    "All",
    "Dhaka",
    "Chittagong",
    "Rajshahi",
    "Khulna",
    "Barisal",
    "Sylhet",
    "Rangpur",
    "Mymensingh"
  ];

  const filteredDistricts = useMemo(() => {
    return BANGLADESH_DISTRICTS.filter((d) => {
      const matchesSearch =
        d.nameBn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.id.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDivision =
        selectedDivision === "All" || d.divisionEn.toLowerCase() === selectedDivision.toLowerCase();

      return matchesSearch && matchesDivision;
    });
  }, [searchQuery, selectedDivision]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-sky-100 flex flex-col max-h-[85vh] overflow-hidden animate-drop-down">
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-sky-500 to-cyan-500 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5" />
            <h3 className="text-lg font-bold">
              {lang === "bn" ? "বাংলাদেশের ৬৪ জেলা নির্বাচন" : "Select Bangladesh District"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Division Filter */}
        <div className="p-4 border-b border-sky-100 bg-sky-50/30 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-sky-500 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder={lang === "bn" ? "জেলার নাম দিয়ে খুঁজুন (যেমন: ঢাকা, দেওয়ানগঞ্জ)..." : "Search district..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-sky-200 focus:outline-none focus:ring-2 focus:ring-sky-400 bg-white text-sm"
            />
          </div>

          {/* Division Chips */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
            {divisions.map((div) => (
              <button
                key={div}
                onClick={() => setSelectedDivision(div)}
                className={`px-3 py-1.5 rounded-full whitespace-nowrap font-medium transition-colors ${
                  selectedDivision === div
                    ? "bg-sky-500 text-white shadow-sm shadow-sky-200 font-bold"
                    : "bg-white text-slate-600 hover:bg-sky-50 border border-sky-100"
                }`}
              >
                {div === "All" ? (lang === "bn" ? "সব বিভাগ" : "All") : div}
              </button>
            ))}
          </div>
        </div>

        {/* District Grid */}
        <div className="p-4 overflow-y-auto flex-1 grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {filteredDistricts.map((d) => {
            const isSelected = selectedDistrict.id === d.id;
            return (
              <button
                key={d.id}
                onClick={() => {
                  onSelectDistrict(d);
                  onClose();
                }}
                className={`flex items-center justify-between p-3 rounded-2xl text-left border transition-all ${
                  isSelected
                    ? "bg-sky-500 text-white border-sky-500 shadow-md shadow-sky-200"
                    : "bg-white hover:bg-sky-50/70 border-sky-100 text-slate-800"
                }`}
              >
                <div>
                  <h4 className="font-bold text-sm">
                    {lang === "bn" ? d.nameBn : d.nameEn}
                  </h4>
                  <p className={`text-[11px] ${isSelected ? "text-sky-100" : "text-slate-400"}`}>
                    {lang === "bn" ? d.divisionBn : d.divisionEn} বিভাগ
                  </p>
                </div>
                {isSelected && <Check className="w-4 h-4 text-white" />}
              </button>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-sky-100 bg-sky-50/30 flex items-center justify-between text-xs text-slate-500">
          <span>মোট ৬৪ জেলা অন্তর্ভুক্ত রয়েছে</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-sky-500 text-white hover:bg-sky-600 font-semibold"
          >
            {lang === "bn" ? "ঠিক আছে" : "Done"}
          </button>
        </div>
      </div>
    </div>
  );
};
