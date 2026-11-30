import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Al-Ahsan Foundation Bangladesh - Smart Salah Reminder | নামাজের সময়সূচি ও রিমাইন্ডার",
  description: "আল-আহসান ফাউন্ডেশন বাংলাদেশ - নামাজের ১ ঘণ্টা আগে প্রস্তুতিমূলক সতর্কবার্তা ও দেশের ৬৪ জেলার সঠিক নামাজের সময়সূচি।",
  keywords: ["Prayer times", "Bangladesh prayer app", "Salah reminder", "Al Ahsan Foundation", "নামাজের সময়সূচি", "দেওয়ানগঞ্জ", "ঢাকা"],
  authors: [{ name: "Al-Ahsan Foundation Bangladesh", url: "https://alahsanfoundationbangladeshprayeraa.vercel.app" }],
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: "#064e3b",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="bn">
      <body className="min-h-screen flex flex-col justify-between antialiased selection:bg-amber-400 selection:text-emerald-950">
        {children}
      </body>
    </html>
  );
}
