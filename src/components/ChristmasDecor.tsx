"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sparkles, Calendar, Clock, ArrowRight, X, MapPin } from "lucide-react";

/**
 * Single switch to revert all Christmas & New Year decorations, hero announcements,
 * and popup modal once the festival season is over.
 */
export const FESTIVAL_SEASON_ENABLED = true;

/**
 * Festive hanging golden ornaments, pine boughs, holly berries, and Star of Bethlehem overlay.
 * Pass `size="large"` on the Home page for bigger, bolder Christmas decorations.
 */
export const ChristmasHeroDecor: React.FC<{ size?: "normal" | "large" }> = ({
  size = "normal",
}) => {
  if (!FESTIVAL_SEASON_ENABLED) return null;

  const isLarge = size === "large";

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-[5]"
      aria-hidden="true"
    >
      {/* Top festive gold, pine & crimson shimmer bar */}
      <div
        className={`absolute top-0 inset-x-0 ${
          isLarge ? "h-2.5" : "h-1.5"
        } bg-gradient-to-r from-[#14532D] via-[#FDE047] to-[#7F1D1D] opacity-95 shadow-[0_2px_16px_rgba(253,224,71,0.45)]`}
      />

      {/* Warm golden bokeh lights */}
      <div className="absolute top-8 left-[14%] w-3 h-3 rounded-full bg-[#FDE68A] opacity-75 blur-[1px] animate-pulse" />
      <div className="absolute top-20 left-[26%] w-2.5 h-2.5 rounded-full bg-[#FDE68A] opacity-55 animate-pulse" />
      <div className="absolute top-12 left-[46%] w-2.5 h-2.5 rounded-full bg-[#FDE68A] opacity-50 blur-[1px] animate-pulse" />
      <div className="absolute top-12 right-[26%] w-3 h-3 rounded-full bg-[#FDE68A] opacity-65 blur-[1px] animate-pulse" />
      <div className="absolute top-24 right-[14%] w-2.5 h-2.5 rounded-full bg-[#FDE68A] opacity-55 animate-pulse" />
      {isLarge && (
        <>
          <div className="absolute bottom-16 left-[8%] w-3 h-3 rounded-full bg-[#FDE68A] opacity-45 blur-[1px] animate-pulse" />
          <div className="absolute bottom-24 right-[10%] w-3.5 h-3.5 rounded-full bg-[#FDE68A] opacity-50 blur-[1px] animate-pulse" />
        </>
      )}

      {/* Left corner pine bough & hanging golden/crimson baubles */}
      <svg
        className={`absolute top-0 left-0 ${
          isLarge
            ? "w-64 sm:w-96 md:w-[460px] lg:w-[540px]"
            : "w-48 sm:w-64 md:w-80"
        } h-auto opacity-95 drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]`}
        viewBox="0 0 340 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Lush layered pine boughs */}
        <path
          d="M0 0 C75 14, 145 34, 225 10 C175 40, 110 58, 0 54 Z"
          fill="#14532D"
          fillOpacity="0.92"
        />
        <path
          d="M0 16 C62 34, 120 60, 175 44 C128 70, 70 84, 0 80 Z"
          fill="#166534"
          fillOpacity="0.85"
        />
        <path
          d="M0 36 C42 52, 85 74, 122 64 C88 86, 45 98, 0 96 Z"
          fill="#15803D"
          fillOpacity="0.7"
        />
        {/* Golden garland curve */}
        <path
          d="M0 24 Q85 65 185 18"
          stroke="#FDE047"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          strokeOpacity="0.75"
          fill="none"
        />

        {/* Holly berry clusters */}
        <circle cx="72" cy="32" r="5.5" fill="#DC2626" />
        <circle cx="81" cy="36" r="5" fill="#B91C1C" />
        <circle cx="75" cy="42" r="5" fill="#EF4444" />

        <circle cx="136" cy="24" r="4.5" fill="#DC2626" />
        <circle cx="143" cy="28" r="4" fill="#EF4444" />

        {/* Hanging String 1 (Large Gold Ornament) */}
        <line
          x1="44"
          y1="0"
          x2="44"
          y2="112"
          stroke="#FDE047"
          strokeWidth="1.6"
          strokeOpacity="0.9"
        />
        <rect x="38" y="109" width="12" height="6" rx="1.5" fill="#FDE047" />
        <circle
          cx="44"
          cy="135"
          r="22"
          fill="url(#goldBallLeft1)"
          stroke="#FEF08A"
          strokeWidth="1.5"
        />
        <path
          d="M25 135 Q44 124 63 135"
          stroke="#FEF9C3"
          strokeWidth="1.3"
          strokeOpacity="0.7"
          fill="none"
        />

        {/* Hanging String 2 (Crimson Ornament) */}
        <line
          x1="104"
          y1="0"
          x2="104"
          y2="78"
          stroke="#FDE047"
          strokeWidth="1.5"
          strokeOpacity="0.9"
        />
        <rect x="99" y="75" width="10" height="5" rx="1.5" fill="#FDE047" />
        <circle
          cx="104"
          cy="97"
          r="17"
          fill="url(#crimsonBallLeft2)"
          stroke="#FDE047"
          strokeWidth="1.4"
        />

        {/* Hanging String 3 (Emerald & Gold Ornament) */}
        <line
          x1="158"
          y1="0"
          x2="158"
          y2="52"
          stroke="#FDE047"
          strokeWidth="1.3"
          strokeOpacity="0.85"
        />
        <rect x="154" y="50" width="8" height="4" rx="1" fill="#FDE047" />
        <circle
          cx="158"
          cy="66"
          r="13"
          fill="url(#goldBallLeft1)"
          stroke="#FEF08A"
          strokeWidth="1.2"
        />

        <defs>
          <radialGradient
            id="goldBallLeft1"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(37 127) rotate(45) scale(32)"
          >
            <stop stopColor="#FEF9C3" />
            <stop offset="0.45" stopColor="#EAB308" />
            <stop offset="1" stopColor="#713F12" />
          </radialGradient>
          <radialGradient
            id="crimsonBallLeft2"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(98 90) rotate(45) scale(26)"
          >
            <stop stopColor="#FCA5A5" />
            <stop offset="0.4" stopColor="#DC2626" />
            <stop offset="1" stopColor="#7F1D1D" />
          </radialGradient>
        </defs>
      </svg>

      {/* Right corner pine bough, Large Star of Bethlehem & hanging baubles */}
      <svg
        className={`absolute top-0 right-0 ${
          isLarge
            ? "w-72 sm:w-[400px] md:w-[490px] lg:w-[580px]"
            : "w-52 sm:w-72 md:w-88"
        } h-auto opacity-95 drop-shadow-[0_6px_16px_rgba(0,0,0,0.45)]`}
        viewBox="0 0 360 250"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Lush layered pine boughs */}
        <path
          d="M360 0 C285 14, 215 34, 135 10 C185 40, 250 58, 360 54 Z"
          fill="#14532D"
          fillOpacity="0.92"
        />
        <path
          d="M360 16 C298 34, 240 60, 185 44 C232 70, 290 84, 360 80 Z"
          fill="#166534"
          fillOpacity="0.85"
        />
        <path
          d="M360 36 C318 52, 275 74, 238 64 C272 86, 315 98, 360 96 Z"
          fill="#15803D"
          fillOpacity="0.7"
        />
        <path
          d="M360 24 Q275 65 175 18"
          stroke="#FDE047"
          strokeWidth="1.6"
          strokeDasharray="4 4"
          strokeOpacity="0.75"
          fill="none"
        />

        {/* Holly berries */}
        <circle cx="288" cy="32" r="5.5" fill="#DC2626" />
        <circle cx="279" cy="36" r="5" fill="#B91C1C" />
        <circle cx="285" cy="42" r="5" fill="#EF4444" />

        {/* Hanging String 1 (Large Gold Ornament) */}
        <line
          x1="312"
          y1="0"
          x2="312"
          y2="106"
          stroke="#FDE047"
          strokeWidth="1.6"
          strokeOpacity="0.9"
        />
        <rect x="306" y="103" width="12" height="6" rx="1.5" fill="#FDE047" />
        <circle
          cx="312"
          cy="129"
          r="21"
          fill="url(#goldBallRight1)"
          stroke="#FEF08A"
          strokeWidth="1.5"
        />

        {/* Hanging String 2 (Crimson Ornament) */}
        <line
          x1="262"
          y1="0"
          x2="262"
          y2="70"
          stroke="#FDE047"
          strokeWidth="1.5"
          strokeOpacity="0.9"
        />
        <rect x="257" y="68" width="10" height="5" rx="1.5" fill="#FDE047" />
        <circle
          cx="262"
          cy="89"
          r="16"
          fill="url(#crimsonBallRight2)"
          stroke="#FDE047"
          strokeWidth="1.4"
        />

        {/* Radiant Star of Bethlehem */}
        <line
          x1="200"
          y1="0"
          x2="200"
          y2="54"
          stroke="#FDE047"
          strokeWidth="1.4"
          strokeOpacity="0.85"
        />
        <circle cx="200" cy="82" r="42" fill="url(#starGlowRight)" />
        <path
          d="M200 36 L206 72 L240 82 L206 92 L200 134 L194 92 L160 82 L194 72 Z"
          fill="#FEF08A"
        />
        <path
          d="M200 54 L203.5 76 L224 82 L203.5 88 L200 112 L196.5 88 L176 82 L196.5 76 Z"
          fill="#FFFFFF"
        />

        <defs>
          <radialGradient
            id="goldBallRight1"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(305 121) rotate(45) scale(30)"
          >
            <stop stopColor="#FEF9C3" />
            <stop offset="0.45" stopColor="#EAB308" />
            <stop offset="1" stopColor="#713F12" />
          </radialGradient>
          <radialGradient
            id="crimsonBallRight2"
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(256 82) rotate(45) scale(24)"
          >
            <stop stopColor="#FCA5A5" />
            <stop offset="0.4" stopColor="#DC2626" />
            <stop offset="1" stopColor="#7F1D1D" />
          </radialGradient>
          <radialGradient id="starGlowRight" cx="0.5" cy="0.5" r="0.5">
            <stop stopColor="#FDE047" stopOpacity="0.7" />
            <stop offset="1" stopColor="#FDE047" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};

/**
 * In-Hero Christmas & New Year Services announcement card + automatic / on-demand
 * Festive Popup Modal. Sits directly inside the Hero Banner without changing the
 * page's section structure, and can be disabled with FESTIVAL_SEASON_ENABLED = false.
 */
export const ChristmasHeroAnnouncements: React.FC<{ isEn?: boolean }> = ({
  isEn = false,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const prefix = isEn ? "/en" : "";

  useEffect(() => {
    if (!FESTIVAL_SEASON_ENABLED) return;
    try {
      const seen = sessionStorage.getItem("vec_christmas_2026_popup_seen");
      if (!seen) {
        const timer = setTimeout(() => {
          setIsModalOpen(true);
          sessionStorage.setItem("vec_christmas_2026_popup_seen", "1");
        }, 600);
        return () => clearTimeout(timer);
      }
    } catch {
      // sessionStorage unavailable
    }
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isModalOpen]);

  if (!FESTIVAL_SEASON_ENABLED) return null;

  return (
    <>
      {/* In-Hero Festival Announcements Box (sits directly inside the Hero Banner) */}
      <div className="mt-4 max-w-xl mx-auto lg:mx-0 rounded-xl overflow-hidden border-2 border-[#FDE047]/65 bg-gradient-to-r from-[#4A0D1D]/95 via-[#173623]/95 to-[#4A0D1D]/95 backdrop-blur-md shadow-[0_8px_30px_rgba(234,179,8,0.25)] p-4 sm:p-5 text-left relative">
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#FDE047]/20 border border-[#FDE047]/50 text-[#FDE047] text-[11px] font-extrabold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {isEn
                ? "Christmas & New Year Services"
                : "கிறிஸ்துமஸ் & புத்தாண்டு சிறப்பு ஆராதனைகள்"}
            </span>
          </span>
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="text-[11px] font-bold text-[#FDE68A] hover:text-white underline underline-offset-2 cursor-pointer"
          >
            {isEn ? "View Full Schedule" : "முழு விவரம்"}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Link
            href={`${prefix}/events/christmas-service-2026`}
            className="group bg-black/35 hover:bg-black/55 border border-[#FDE047]/35 rounded-lg p-3 transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-[#FDE047] text-[11px] font-extrabold uppercase tracking-wider">
              <span>{isEn ? "Fri, 25 Dec 2026" : "வெள்ளி, 25 டிசம்பர்"}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="font-serif font-bold text-white text-sm mt-0.5 group-hover:text-[#FDE047] transition-colors">
              {isEn ? "Christmas Service" : "கிறிஸ்துமஸ் ஆராதனை"}
            </p>
            <span className="text-xs text-stone-200 font-semibold mt-0.5">
              {isEn ? "10:00 AM – 1:00 PM" : "காலை 10:00 – மதியம் 1:00"}
            </span>
          </Link>

          <Link
            href={`${prefix}/events/new-year-watchnight-service-2026`}
            className="group bg-black/35 hover:bg-black/55 border border-[#FDE047]/35 rounded-lg p-3 transition-all flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-[#FDE047] text-[11px] font-extrabold uppercase tracking-wider">
              <span>{isEn ? "Thu, 31 Dec 2026" : "வியாழன், 31 டிசம்பர்"}</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </div>
            <p className="font-serif font-bold text-white text-sm mt-0.5 group-hover:text-[#FDE047] transition-colors">
              {isEn ? "New Year Watchnight" : "புத்தாண்டு காத்திருப்பு"}
            </p>
            <span className="text-xs text-stone-200 font-semibold mt-0.5">
              {isEn ? "11:00 PM – 1:00 AM" : "இரவு 11:00 – அதிகாலை 1:00"}
            </span>
          </Link>
        </div>
      </div>

      {/* Festive Popup Modal Window */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fade-in-up"
          role="dialog"
          aria-modal="true"
          aria-labelledby="christmas-modal-title"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="relative w-full max-w-xl rounded-2xl overflow-hidden shadow-[0_0_60px_rgba(234,179,8,0.35)] border-2 border-[#FDE047]/70 bg-gradient-to-br from-[#4A0D1D] via-[#1C0A11] to-[#0C2D1C] text-white p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Decorative ornaments inside modal */}
            <ChristmasHeroDecor />

            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              aria-label={isEn ? "Close announcement" : "மூடுக"}
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/50 hover:bg-black/80 border border-[#FDE047]/50 flex items-center justify-center text-[#FDE047] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative z-10 space-y-5 pt-4 text-center">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C5A059]/25 border border-[#FDE047]/50 text-[#FDE047] text-xs font-extrabold uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {isEn
                    ? "Christmas & New Year at Vaarthai Church"
                    : "கிறிஸ்துமஸ் & புத்தாண்டு சிறப்பு அழைப்பு"}
                </span>
              </div>

              <div className="space-y-1.5">
                <h2
                  id="christmas-modal-title"
                  className="font-serif text-2xl sm:text-3xl font-black text-white leading-snug"
                >
                  {isEn
                    ? "Celebrate With Our Church Family!"
                    : "இயேசு கிறிஸ்துவின் பிறப்பைக் கொண்டாடுவோம்!"}
                </h2>
                <p className="text-xs sm:text-sm text-stone-200 max-w-md mx-auto leading-relaxed">
                  {isEn
                    ? "You and your family are warmly invited to our special Christmas & New Year worship services in Springfield, Brisbane."
                    : "பிரிஸ்பேன் ஸ்பிரிங்ஃபீல்டில் நடைபெறும் எங்கள் கிறிஸ்துமஸ் மற்றும் புத்தாண்டு சிறப்பு ஆராதனைகளுக்கு உங்களை குடும்பத்தோடு அன்புடன் அழைக்கிறோம்."}
                </p>
              </div>

              {/* 3 Festival Cards */}
              <div className="space-y-3 text-left">
                {/* 1. Sunday Christmas Series */}
                <Link
                  href={`${prefix}/events/sunday-worship-service`}
                  onClick={() => setIsModalOpen(false)}
                  className="group block rounded-xl bg-black/40 hover:bg-black/60 border border-[#FDE047]/40 p-4 transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FDE047]">
                      {isEn
                        ? "Sundays in December · 10:00 AM"
                        : "டிசம்பர் ஞாயிறுதோறும் · காலை 10:00 மணி"}
                    </span>
                    <span className="text-xs font-bold text-[#FDE68A] group-hover:translate-x-0.5 transition-transform inline-flex items-center gap-1">
                      {isEn ? "Watch Promo" : "வீடியோ பார்க்க"} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <p className="font-serif font-bold text-base sm:text-lg text-white mt-0.5 group-hover:text-[#FDE047] transition-colors">
                    {isEn
                      ? "His Name Shall Be (அவர் நாமம்) — Christmas Sermon Series"
                      : "அவர் நாமம் (His Name Shall Be) — கிறிஸ்துமஸ் போதனைத் தொடர்"}
                  </p>
                  <p className="text-xs text-stone-300 mt-0.5">
                    {isEn
                      ? "Wonderful Counsellor • Mighty God • Everlasting Father • Prince of Peace (Isaiah 9:6)"
                      : "அதிசயமான ஆலோசனைக் கர்த்தர் • வல்லமையுள்ள தேவன் • நித்திய பிதா • சமாதானப்பிரபு (ஏசாயா 9:6)"}
                  </p>
                </Link>

                {/* 2. Christmas Day Service */}
                <Link
                  href={`${prefix}/events/christmas-service-2026`}
                  onClick={() => setIsModalOpen(false)}
                  className="group block rounded-xl bg-gradient-to-r from-[#7F1D1D]/70 to-[#14532D]/70 hover:from-[#7F1D1D]/90 hover:to-[#14532D]/90 border-2 border-[#FDE047]/65 p-4 transition-all shadow-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FDE047]">
                      <Calendar className="w-3.5 h-3.5" />
                      {isEn
                        ? "Friday, 25 December 2026"
                        : "வெள்ளிக்கிழமை, 25 டிசம்பர் 2026"}
                    </span>
                    <span className="text-xs font-bold text-white bg-[#C5A059]/30 px-2.5 py-0.5 rounded-full border border-[#FDE047]/50">
                      10:00 AM – 1:00 PM
                    </span>
                  </div>
                  <p className="font-serif font-bold text-lg text-white mt-1 group-hover:text-[#FDE047] transition-colors">
                    {isEn
                      ? "Christmas Day Worship Service — Immanuel"
                      : "கிறிஸ்துமஸ் சிறப்பு ஆராதனை — இம்மானுவேல்"}
                  </p>
                  <p className="text-xs text-stone-200 mt-0.5 flex items-center justify-between">
                    <span>
                      {isEn
                        ? "10:00 AM to 1:00 PM · Special Christmas Worship & Fellowship"
                        : "காலை 10:00 மணி முதல் மதியம் 1:00 மணி வரை"}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#FDE047] shrink-0" />
                  </p>
                </Link>

                {/* 3. New Year Watchnight Service */}
                <Link
                  href={`${prefix}/events/new-year-watchnight-service-2026`}
                  onClick={() => setIsModalOpen(false)}
                  className="group block rounded-xl bg-black/45 hover:bg-black/65 border border-[#FDE047]/50 p-4 transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FDE047]">
                      <Calendar className="w-3.5 h-3.5" />
                      {isEn
                        ? "Thursday, 31 December 2026"
                        : "வியாழக்கிழமை, 31 டிசம்பர் 2026"}
                    </span>
                    <span className="text-xs font-bold text-white bg-[#C5A059]/30 px-2.5 py-0.5 rounded-full border border-[#FDE047]/50">
                      11:00 PM – 1:00 AM
                    </span>
                  </div>
                  <p className="font-serif font-bold text-lg text-white mt-1 group-hover:text-[#FDE047] transition-colors">
                    {isEn
                      ? "New Year Watchnight Service (2026 → 2027)"
                      : "புத்தாண்டு காத்திருப்பு ஆராதனை (2026 → 2027)"}
                  </p>
                  <p className="text-xs text-stone-200 mt-0.5 flex items-center justify-between">
                    <span>
                      {isEn
                        ? "11:00 PM (31 Dec) to 1:00 AM (1 Jan 2027)"
                        : "இரவு 11:00 மணி முதல் ஜனவரி 1 அதிகாலை 1:00 மணி வரை"}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#FDE047] shrink-0" />
                  </p>
                </Link>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-white/15 text-xs text-stone-200">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <MapPin className="w-4 h-4 text-[#FDE047]" />
                  389 Old Logan Rd, Springfield QLD 4300
                </span>
                <div className="flex items-center gap-2 w-full sm:w-auto justify-center">
                  <Link
                    href={`${prefix}/events`}
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-lg bg-[#EAB308] hover:bg-[#CA8A04] text-stone-950 font-extrabold transition-colors"
                  >
                    {isEn ? "All Events & RSVP" : "நிகழ்வுகள் & பதிவு"}
                  </Link>
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-3.5 py-2 rounded-lg border border-white/25 hover:bg-white/10 text-white font-semibold transition-colors cursor-pointer"
                  >
                    {isEn ? "Close" : "மூடுக"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

/**
 * Christmas-themed Video Stage Holder for the Christmas Series Promo Video (YouTube Short).
 * Replaces plain black side-bars with a rich crimson, evergreen & gold Christmas backdrop.
 */
export const ChristmasVideoStage: React.FC<{
  videoId: string;
  title: string;
  compact?: boolean;
}> = ({ videoId, title, compact = false }) => {
  return (
    <div
      className={`relative w-full h-full ${
        compact
          ? "min-h-[260px] py-3 px-4"
          : "min-h-[360px] sm:min-h-[420px] py-6 px-4 sm:px-8"
      } bg-gradient-to-br from-[#4A0D1D] via-[#1C0A11] to-[#0C2D1C] flex items-center justify-center overflow-hidden`}
    >
      {/* Golden bokeh & starry pattern */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none bg-[radial-gradient(#FDE047_1.2px,transparent_1.2px)] [background-size:22px_22px]"
        aria-hidden="true"
      />
      {/* Warm golden radial glow behind the video */}
      <div
        className="absolute w-72 h-72 rounded-full bg-[#EAB308]/20 blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      {/* Corner Pine & Hanging Gold Ornaments */}
      <svg
        className="pointer-events-none absolute top-0 left-0 w-36 sm:w-44 h-auto opacity-90"
        viewBox="0 0 200 150"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 0 C40 10, 80 20, 120 6 C90 25, 50 34, 0 32 Z"
          fill="#15803D"
          fillOpacity="0.8"
        />
        <circle cx="42" cy="18" r="3.5" fill="#EF4444" />
        <circle cx="48" cy="21" r="3" fill="#DC2626" />
        <line x1="28" y1="0" x2="28" y2="62" stroke="#FDE047" strokeWidth="1.2" />
        <circle cx="28" cy="74" r="11" fill="#EAB308" stroke="#FEF08A" strokeWidth="1" />
        <line x1="66" y1="0" x2="66" y2="42" stroke="#FDE047" strokeWidth="1" />
        <circle cx="66" cy="51" r="8.5" fill="#DC2626" stroke="#FDE047" strokeWidth="1" />
      </svg>

      <svg
        className="pointer-events-none absolute top-0 right-0 w-36 sm:w-44 h-auto opacity-90"
        viewBox="0 0 200 150"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M200 0 C160 10, 120 20, 80 6 C110 25, 150 34, 200 32 Z"
          fill="#15803D"
          fillOpacity="0.8"
        />
        <circle cx="158" cy="18" r="3.5" fill="#EF4444" />
        <circle cx="152" cy="21" r="3" fill="#DC2626" />
        {/* Star of Bethlehem */}
        <path
          d="M155 40 L157.5 53 L170 57 L157.5 61 L155 76 L152.5 61 L140 57 L152.5 53 Z"
          fill="#FEF08A"
        />
        <line x1="122" y1="0" x2="122" y2="50" stroke="#FDE047" strokeWidth="1" />
        <circle cx="122" cy="60" r="9.5" fill="#EAB308" stroke="#FEF08A" strokeWidth="1" />
      </svg>

      {/* Bottom pine & gold corner accents */}
      {!compact && (
        <>
          <div className="pointer-events-none hidden sm:flex flex-col items-start absolute bottom-4 left-4 text-[#FDE68A]/85 select-none">
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#FDE047]">
              ஏசாயா 9:6 · Isaiah 9:6
            </span>
            <span className="font-serif text-xs font-bold text-white/90">
              அவர் நாமம் · His Name Shall Be
            </span>
          </div>
          <div className="pointer-events-none hidden sm:flex items-center gap-1.5 absolute bottom-4 right-4 px-2.5 py-1 rounded-full bg-black/40 border border-[#FDE047]/30 text-[#FDE68A] text-[10px] font-bold uppercase tracking-wider select-none">
            <Sparkles className="w-3 h-3 text-[#FDE047]" />
            <span>Christmas Series</span>
          </div>
        </>
      )}

      {/* Gold-framed video player container */}
      <div
        className={`relative z-10 w-full ${
          compact
            ? "max-w-[240px] aspect-[9/16] max-h-[230px]"
            : "max-w-[260px] sm:max-w-[290px] aspect-[9/16]"
        } rounded-xl overflow-hidden shadow-[0_0_35px_rgba(234,179,8,0.35)] border-2 border-[#FDE047]/60 bg-black`}
      >
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}?rel=0`}
          title={title}
          loading="lazy"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full"
        ></iframe>
      </div>
    </div>
  );
};

/**
 * Festive Christmas Day visual banner for the Christmas Service card and details page.
 */
export const ChristmasDayServiceBanner: React.FC<{
  isEn?: boolean;
  compact?: boolean;
}> = ({ isEn = false, compact = false }) => {
  return (
    <div
      className={`relative w-full ${
        compact
          ? "h-full min-h-[192px] p-5"
          : "min-h-[280px] sm:min-h-[340px] p-6 sm:p-10"
      } bg-gradient-to-br from-[#4C0519] via-[#2A0A14] to-[#0B2E1E] text-white rounded-xl overflow-hidden flex flex-col justify-between border-2 border-[#C5A059]/50 shadow-lg`}
    >
      {/* Twinkling starfield backdrop */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none bg-[radial-gradient(#FDE047_1.2px,transparent_1.2px)] [background-size:20px_20px]"
        aria-hidden="true"
      />

      {/* Golden Nativity Star of Bethlehem SVG */}
      <svg
        className={`pointer-events-none absolute ${
          compact
            ? "top-2 right-3 w-24 h-24"
            : "top-4 right-6 sm:right-10 w-36 sm:w-44 h-36 sm:h-44"
        } opacity-95`}
        viewBox="0 0 160 160"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="80" cy="70" r="55" fill="url(#christmasStarHalo)" />
        <path
          d="M80 12 L86 58 L132 70 L86 82 L80 142 L74 82 L28 70 L74 58 Z"
          fill="#FEF08A"
        />
        <path
          d="M80 38 L83 63 L108 70 L83 77 L80 105 L77 77 L52 70 L77 63 Z"
          fill="#FFFFFF"
        />
        <defs>
          <radialGradient id="christmasStarHalo" cx="0.5" cy="0.5" r="0.5">
            <stop stopColor="#FDE047" stopOpacity="0.6" />
            <stop offset="1" stopColor="#FDE047" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>

      {/* Left hanging ornaments */}
      <svg
        className="pointer-events-none absolute top-0 left-0 w-36 h-28 opacity-85"
        viewBox="0 0 160 120"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M0 0 C40 10, 75 18, 110 6 C80 24, 40 32, 0 30 Z"
          fill="#15803D"
        />
        <line x1="26" y1="0" x2="26" y2="52" stroke="#FDE047" strokeWidth="1.2" />
        <circle cx="26" cy="63" r="10" fill="#EAB308" stroke="#FEF08A" strokeWidth="1" />
        <line x1="58" y1="0" x2="58" y2="36" stroke="#FDE047" strokeWidth="1" />
        <circle cx="58" cy="45" r="8" fill="#DC2626" stroke="#FDE047" strokeWidth="1" />
      </svg>

      <div className="relative z-10 self-start">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A059]/25 border border-[#FDE047]/50 text-[#FDE047] text-[10px] sm:text-xs font-extrabold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {isEn
              ? "Christmas Day Celebration · 25 Dec"
              : "கிறிஸ்துமஸ் சிறப்பு ஆராதனை · 25 டிசம்பர்"}
          </span>
        </span>
      </div>

      <div className="relative z-10 mt-auto space-y-2 pt-10">
        <p className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#FDE68A]">
          {isEn
            ? "Immanuel — God With Us (Matthew 1:23)"
            : "இம்மானுவேல் — தேவன் நம்மோடிருக்கிறார் (மத்தேயு 1:23)"}
        </p>
        <h2
          className={`font-serif ${
            compact ? "text-lg sm:text-xl" : "text-2xl sm:text-4xl"
          } font-black text-white leading-tight drop-shadow`}
        >
          {isEn
            ? "Christmas Day Worship Service"
            : "கிறிஸ்துமஸ் சிறப்பு ஆராதனை · Christmas Service"}
        </h2>
        {!compact && (
          <p className="text-xs sm:text-sm text-stone-200 font-medium">
            {isEn
              ? "Friday, 25 December 2026 · 10:00 AM – 1:00 PM · 389 Old Logan Rd, Springfield"
              : "வெள்ளிக்கிழமை, 25 டிசம்பர் 2026 · காலை 10:00 மணி முதல் மதியம் 1:00 மணி வரை"}
          </p>
        )}
      </div>
    </div>
  );
};
