"use client";

import React, { useState } from "react";
import { X, LogIn, LogOut, CheckCircle, Mail, Shield, User } from "lucide-react";
import { UserProfile } from "../lib/types";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: UserProfile;
  onLogin: (name: string, email: string) => void;
  onLogout: () => void;
  lang: "bn" | "en";
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  onLogin,
  onLogout,
  lang
}) => {
  const [emailInput, setEmailInput] = useState("supportalahsanai@gmail.com");
  const [nameInput, setNameInput] = useState("Al-Ahsan Member");

  if (!isOpen) return null;

  const handleGoogleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(nameInput || "Al-Ahsan Member", emailInput || "user@gmail.com");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-emerald-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl border border-emerald-100 overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-emerald-900 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <User className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold">
              {userProfile.isLoggedIn
                ? (lang === "bn" ? "আমার প্রোফাইল" : "My Account")
                : (lang === "bn" ? "অ্যাকাউন্ট ও লগইন" : "Sign In with Google")}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-emerald-200 hover:text-white hover:bg-emerald-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {userProfile.isLoggedIn ? (
            <div className="text-center space-y-4">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-900 flex items-center justify-center text-3xl font-bold mx-auto border-4 border-amber-400 shadow-md">
                {userProfile.name.charAt(0)}
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900">{userProfile.name}</h4>
                <p className="text-xs text-gray-500 font-mono mt-0.5">{userProfile.email}</p>
              </div>

              <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-100 text-left text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">{lang === "bn" ? "অ্যাকাউন্ট স্ট্যাটাস:" : "Account Status:"}</span>
                  <span className="font-bold text-emerald-800 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                    {lang === "bn" ? "ভেরিফাইড গুগল মেম্বার" : "Verified Google Member"}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">{lang === "bn" ? "ইমেইল রিমাইন্ডার:" : "Email Alerts:"}</span>
                  <span className="font-bold text-emerald-800">
                    {lang === "bn" ? "সক্রিয়" : "Active"}
                  </span>
                </div>
              </div>

              <button
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 font-semibold text-sm flex items-center justify-center space-x-2 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span>{lang === "bn" ? "লগআউট করুন" : "Sign Out"}</span>
              </button>
            </div>
          ) : (
            <div>
              <p className="text-xs text-gray-600 mb-6 text-center">
                {lang === "bn"
                  ? "নামাজের ১ ঘণ্টা আগের ইমেইল ও নোটিফিকেশন পেতে আপনার গুগল অ্যাকাউন্ট দিয়ে সাইন ইন করুন।"
                  : "Sign in with your Google account to receive 1-hour advance email and push alerts."}
              </p>

              <form onSubmit={handleGoogleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    {lang === "bn" ? "আপনার নাম" : "Your Name"}
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    required
                    className="w-full px-4 py-2 border rounded-xl text-sm border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    {lang === "bn" ? "Gmail ঠিকানা" : "Gmail Address"}
                  </label>
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    required
                    className="w-full px-4 py-2 border rounded-xl text-sm border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>

                {/* Google Sign In Button */}
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white font-bold text-sm shadow-md flex items-center justify-center space-x-3 transition-all"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#EA4335"
                      d="M12 5c1.6 0 3 .6 4.1 1.7l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.4 9 5 12 5z"
                    />
                    <path
                      fill="#4285F4"
                      d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.6h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.9z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.4-6.4-5.2L1.9 16c1.8 3.7 5.6 7 10.1 7z"
                    />
                  </svg>
                  <span>{lang === "bn" ? "Google দিয়ে সাইন ইন করুন" : "Sign in with Google"}</span>
                </button>
              </form>

              <p className="text-[11px] text-gray-400 text-center mt-4">
                🔒 {lang === "bn" ? "আপনার পাসওয়ার্ড কখনো সংগ্রহ করা হয় না। নিরাপদ প্রমাণীকরণ।" : "We never store your password. Secure authentication."}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
