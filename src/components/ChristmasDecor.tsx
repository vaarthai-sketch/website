import React from "react";
import Link from "next/link";
import { Sparkles, Calendar, Clock, ArrowRight } from "lucide-react";

/**
 * Festive hanging golden ornaments, pine needles, and Star of Bethlehem overlay
 * that adds Christmas flavour to hero headers without altering page structure.
 */
export const ChristmasHeroDecor: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[5]" aria-hidden="true">
      {/* Top festive gold & crimson shimmer bar */}
      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#14532D] via-[#C5A059] to-[#7F1D1D] opacity-90" />

      {/* Warm golden bokeh lights */}
      <div className="absolute top-6 left-[12%] w-2 h-2 rounded-full bg-[#FDE68A] opacity-60 blur-[1px] animate-pulse" />
      <div className="absolute top-14 left-[28%] w-1.5 h-1.5 rounded-full bg-[#FDE68A] opacity-40 animate-pulse" />
      <div className="absolute top-10 right-[24%] w-2 h-2 rounded-full bg-[#FDE68A] opacity-50 blur-[1px] animate-pulse" />
      <div className="absolute top-20 right-[14%] w-1.5 h-1.5 rounded-full bg-[#FDE68A] opacity-45 animate-pulse" />

      {/* Left corner pine bough & hanging golden baubles */}
      <svg
        className="absolute top-0 left-0 w-44 sm:w-60 md:w-72 h-auto opacity-90"
        viewBox="0 0 280 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Pine boughs */}
        <path
          d="M0 0 C50 10, 95 25, 145 8 C110 28, 70 40, 0 38 Z"
          fill="#14532D"
          fillOpacity="0.85"
        />
        <path
          d="M0 12 C40 24, 80 42, 115 32 C85 50, 45 58, 0 56 Z"
          fill="#166534"
          fillOpacity="0.75"
        />
        {/* Holly berries */}
        <circle cx="54" cy="24" r="4" fill="#DC2626" />
        <circle cx="61" cy="27" r="3.5" fill="#B91C1C" />
        <circle cx="56" cy="31" r="3.5" fill="#EF4444" />

        {/* Hanging String 1 */}
        <line x1="36" y1="0" x2="36" y2="82" stroke="#EAB308" strokeWidth="1.2" strokeOpacity="0.8" />
        {/* Gold Ornament 1 */}
        <rect x="32" y="80" width="8" height="4" rx="1" fill="#FDE047" />
        <circle cx="36" cy="98" r="15" fill="url(#goldBallLeft1)" stroke="#FEF08A" strokeWidth="1" />
        <path d="M24 98 Q36 91 48 98" stroke="#FEF9C3" strokeWidth="1" strokeOpacity="0.6" fill="none" />

        {/* Hanging String 2 */}
        <line x1="84" y1="0" x2="84" y2="56" stroke="#EAB308" strokeWidth="1.2" strokeOpacity="0.8" />
        {/* Crimson & Gold Ornament 2 */}
        <rect x="81" y="54" width="6" height="3.5" rx="1" fill="#FDE047" />
        <circle cx="84" cy="69" r="12" fill="url(#crimsonBallLeft2)" stroke="#FDE047" strokeWidth="1" />

        <defs>
          <radialGradient id="goldBallLeft1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(31 92) rotate(45) scale(22)">
            <stop stopColor="#FEF9C3" />
            <stop offset="0.45" stopColor="#EAB308" />
            <stop offset="1" stopColor="#854D0E" />
          </radialGradient>
          <radialGradient id="crimsonBallLeft2" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(80 64) rotate(45) scale(18)">
            <stop stopColor="#FCA5A5" />
            <stop offset="0.4" stopColor="#DC2626" />
            <stop offset="1" stopColor="#7F1D1D" />
          </radialGradient>
        </defs>
      </svg>

      {/* Right corner pine bough, Star of Bethlehem & hanging baubles */}
      <svg
        className="absolute top-0 right-0 w-48 sm:w-64 md:w-80 h-auto opacity-90"
        viewBox="0 0 300 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Pine boughs */}
        <path
          d="M300 0 C250 10, 205 25, 155 8 C190 28, 230 40, 300 38 Z"
          fill="#14532D"
          fillOpacity="0.85"
        />
        <path
          d="M300 12 C260 24, 220 42, 185 32 C215 50, 255 58, 300 56 Z"
          fill="#166534"
          fillOpacity="0.75"
        />
        {/* Holly berries */}
        <circle cx="246" cy="24" r="4" fill="#DC2626" />
        <circle cx="239" cy="27" r="3.5" fill="#B91C1C" />
        <circle cx="244" cy="31" r="3.5" fill="#EF4444" />

        {/* Hanging String 1 */}
        <line x1="258" y1="0" x2="258" y2="76" stroke="#EAB308" strokeWidth="1.2" strokeOpacity="0.8" />
        <rect x="254" y="74" width="8" height="4" rx="1" fill="#FDE047" />
        <circle cx="258" cy="92" r="14" fill="url(#goldBallRight1)" stroke="#FEF08A" strokeWidth="1" />

        {/* Star of Bethlehem glow */}
        <line x1="205" y1="0" x2="205" y2="44" stroke="#EAB308" strokeWidth="1" strokeOpacity="0.7" />
        <circle cx="205" cy="58" r="22" fill="url(#starGlow)" />
        <path
          d="M205 34 L208.5 52.5 L224 58 L208.5 63.5 L205 84 L201.5 63.5 L186 58 L201.5 52.5 Z"
          fill="#FEF08A"
        />
        <circle cx="205" cy="58" r="3.5" fill="#FFFFFF" />

        <defs>
          <radialGradient id="goldBallRight1" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(253 86) rotate(45) scale(20)">
            <stop stopColor="#FEF9C3" />
            <stop offset="0.45" stopColor="#EAB308" />
            <stop offset="1" stopColor="#854D0E" />
          </radialGradient>
          <radialGradient id="starGlow" cx="0.5" cy="0.5" r="0.5">
            <stop stopColor="#FDE047" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FDE047" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    </div>
  );
};

/**
 * Festive Christmas Season strip for the Home page linking to the Christmas Series,
 * Christmas Day Service (25 Dec, 10 AM - 1 PM), and Watchnight Service (31 Dec, 11 PM - 1 AM).
 */
export const ChristmasHomeSeasonBanner: React.FC<{ isEn?: boolean }> = ({ isEn = false }) => {
  const prefix = isEn ? "/en" : "";

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
      <div className="rounded-2xl overflow-hidden shadow-xl border-2 border-[#C5A059]/60 bg-gradient-to-r from-[#3B0A18] via-[#1B2A1E] to-[#3B0A18] text-white p-6 sm:p-8 relative">
        {/* Subtle gold star pattern */}
        <div
          className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#FDE68A_1px,transparent_1px)] [background-size:20px_20px]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C5A059]/20 border border-[#FDE68A]/40 text-[#FDE68A] text-xs font-extrabold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-[#FDE047]" />
              <span>
                {isEn
                  ? "Christmas & New Year Season · Isaiah 9:6"
                  : "கிறிஸ்துமஸ் & புத்தாண்டு சிறப்பு ஆராதனைகள் · ஏசாயா 9:6"}
              </span>
            </div>
            <h2 className="font-serif text-xl sm:text-2xl md:text-3xl font-black text-white leading-snug">
              {isEn
                ? "Celebrate the Birth of Jesus Christ with Our Church Family"
                : "இயேசு கிறிஸ்துவின் பிறப்பை எங்கள் சபைக் குடும்பத்தோடு கொண்டாடுங்கள்"}
            </h2>
            <p className="text-xs sm:text-sm text-stone-200 leading-relaxed">
              {isEn
                ? "Join our Sunday Christmas series “His Name Shall Be (அவர் நாமம்)”, our Christmas Day Service, and our New Year Watchnight Service at 389 Old Logan Rd, Springfield."
                : "“அவர் நாமம் (His Name Shall Be)” ஞாயிறு கிறிஸ்துமஸ் தொடர் செய்திகள், கிறிஸ்துமஸ் ஆராதனை மற்றும் புத்தாண்டு காத்திருப்பு ஆராதனைக்கு உங்களை அன்புடன் அழைக்கிறோம்."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 shrink-0">
            <Link
              href={`${prefix}/events/christmas-service-2026`}
              className="group bg-black/35 hover:bg-black/50 border border-[#FDE68A]/35 rounded-xl p-4 transition-all flex flex-col justify-between"
            >
              <div className="flex items-center gap-2 text-[#FDE047] text-xs font-extrabold uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                <span>{isEn ? "25 Dec · Christmas Day" : "டிசம்பர் 25 · கிறிஸ்துமஸ்"}</span>
              </div>
              <p className="font-serif font-bold text-white text-sm sm:text-base mt-1 group-hover:text-[#FDE047] transition-colors">
                {isEn ? "Christmas Service" : "கிறிஸ்துமஸ் ஆராதனை"}
              </p>
              <span className="text-xs text-stone-300 flex items-center gap-1 mt-1">
                <Clock className="w-3 h-3 text-[#C5A059]" /> 10:00 AM – 1:00 PM
              </span>
            </Link>

            <Link
              href={`${prefix}/events/new-year-watchnight-service-2026`}
              className="group bg-black/35 hover:bg-black/50 border border-[#FDE68A]/35 rounded-xl p-4 transition-all flex flex-col justify-between"
            >
              <div className="flex items-center gap-2 text-[#FDE047] text-xs font-extrabold uppercase tracking-wider">
                <Calendar className="w-3.5 h-3.5" />
                <span>{isEn ? "31 Dec · Watchnight" : "டிசம்பர் 31 · காத்திருப்பு"}</span>
              </div>
              <p className="font-serif font-bold text-white text-sm sm:text-base mt-1 group-hover:text-[#FDE047] transition-colors">
                {isEn ? "New Year Watchnight" : "புத்தாண்டு ஆராதனை"}
              </p>
              <span className="text-xs text-stone-300 flex items-center gap-1 mt-1">
                <Clock className="w-3 h-3 text-[#C5A059]" /> 11:00 PM – 1:00 AM
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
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
        compact ? "min-h-[260px] py-3 px-4" : "min-h-[360px] sm:min-h-[420px] py-6 px-4 sm:px-8"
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
        <path d="M0 0 C40 10, 80 20, 120 6 C90 25, 50 34, 0 32 Z" fill="#15803D" fillOpacity="0.8" />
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
        <path d="M200 0 C160 10, 120 20, 80 6 C110 25, 150 34, 200 32 Z" fill="#15803D" fillOpacity="0.8" />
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
          compact ? "max-w-[240px] aspect-[9/16] max-h-[230px]" : "max-w-[260px] sm:max-w-[290px] aspect-[9/16]"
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
        compact ? "h-full min-h-[192px] p-5" : "min-h-[280px] sm:min-h-[340px] p-6 sm:p-10"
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
          compact ? "top-2 right-3 w-24 h-24" : "top-4 right-6 sm:right-10 w-36 sm:w-44 h-36 sm:h-44"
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
        <path d="M0 0 C40 10, 75 18, 110 6 C80 24, 40 32, 0 30 Z" fill="#15803D" />
        <line x1="26" y1="0" x2="26" y2="52" stroke="#FDE047" strokeWidth="1.2" />
        <circle cx="26" cy="63" r="10" fill="#EAB308" stroke="#FEF08A" strokeWidth="1" />
        <line x1="58" y1="0" x2="58" y2="36" stroke="#FDE047" strokeWidth="1" />
        <circle cx="58" cy="45" r="8" fill="#DC2626" stroke="#FDE047" strokeWidth="1" />
      </svg>

      <div className="relative z-10 self-start">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A059]/25 border border-[#FDE047]/50 text-[#FDE047] text-[10px] sm:text-xs font-extrabold uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>
            {isEn ? "Christmas Day Celebration · 25 Dec" : "கிறிஸ்துமஸ் சிறப்பு ஆராதனை · 25 டிசம்பர்"}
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
