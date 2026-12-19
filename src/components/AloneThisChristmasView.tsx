"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Heart,
  Check,
  Share2,
  ExternalLink,
  Copy,
  Sparkles,
  Users,
  Phone,
  Globe,
  ArrowDown,
  MessageCircle,
} from "lucide-react";
import { ChristmasHeroDecor } from "@/components/ChristmasDecor";
import { EventRegistrationForm } from "@/components/EventRegistrationForm";
import { EventCountdown } from "@/components/EventCountdown";
import { AddCalendarButton } from "@/components/AddCalendarButton";
import { getEventsData } from "@/data/events";
import { trackSecondaryEvent } from "@/lib/analytics";

interface AloneThisChristmasViewProps {
  isEn?: boolean;
}

export const AloneThisChristmasView: React.FC<AloneThisChristmasViewProps> = ({
  isEn = false,
}) => {
  const [copied, setCopied] = useState(false);

  const christmasEvent =
    getEventsData().find((e) => e.id === "christmas-service-2026") ||
    getEventsData()[0];

  const pageUrl = isEn
    ? "https://www.vaarthai.org.au/en/alone-this-christmas"
    : "https://www.vaarthai.org.au/alone-this-christmas";

  const mapLink =
    "https://www.google.com/maps/search/?api=1&query=Westside+Community+Centre+389+Old+Logan+Road+Springfield+QLD+4300";

  const whatsappText = isEn
    ? `Alone this Christmas? God is with you. And so are we.\n\nJoin Vaarthai Evangelical Church for our Christmas Day Worship Service on Friday, 25 December 2026 (10:00 AM – 1:00 PM) at 389 Old Logan Road, Springfield, QLD 4300. Free admission — everyone is welcome!\n\nDetails & RSVP: ${pageUrl}`
    : `இந்தக் கிறிஸ்துமஸில் தனிமையாக உணர்கிறீர்களா?\nதேவன் உங்களோடு இருக்கிறார். நாங்களும் உங்களோடு இருக்கிறோம்.\n\nவெள்ளிக்கிழமை, 25 டிசம்பர் 2026 (காலை 10:00 – மதியம் 1:00) பிரிஸ்பேன் ஸ்பிரிங்ஃபீல்டில் (389 Old Logan Road, Springfield QLD 4300) நடைபெறும் வார்த்தை திருச்சபையின் கிறிஸ்துமஸ் சிறப்பு ஆராதனைக்கு வாருங்கள். அனுமதி இலவசம்!\n\nவிவரங்கள் & பதிவு: ${pageUrl}`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(whatsappText)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    pageUrl
  )}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // Fallback ignored
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const expectations = isEn
    ? [
        "Joyful Christmas carols and worship",
        "An encouraging Christmas message",
        "Tamil worship in a welcoming environment",
        "Prayer and fellowship",
        "An opportunity to meet new friends",
        "A community that welcomes all ages and backgrounds",
      ]
    : [
        "மகிழ்ச்சி நிறைந்த கிறிஸ்துமஸ் கீதங்களும் ஆராதனையும்",
        "உங்கள் உள்ளத்திற்கு நம்பிக்கையூட்டும் கிறிஸ்துமஸ் செய்தி",
        "தாய்மொழியாம் தமிழில் ஆராதனை",
        "ஜெபமும் ஐக்கியமும்",
        "புதிய நண்பர்களைச் சந்திக்கும் வாய்ப்பு",
        "வயது, பின்னணி வேறுபாடின்றி அனைவரையும் அன்போடு அரவணைக்கும் ஒரு குடும்பம்",
      ];

  const noPressureLines = isEn
    ? [
        "You don't have to come with someone.",
        "You don't need to know anybody.",
        "You don't need to have been to church before.",
        "You don't need to have everything figured out.",
        "You don't even need to feel particularly festive.",
      ]
    : [
        "யாரையாவது துணைக்கு அழைத்து வர வேண்டுமென்ற அவசியமில்லை.",
        "இங்கு உங்களுக்கு யாரையும் தெரிந்திருக்க வேண்டியதில்லை.",
        "இதற்கு முன்பு நீங்கள் திருச்சபைக்குச் சென்றிருக்க வேண்டியதில்லை.",
        "உங்கள் வாழ்க்கையின் எல்லாக் கேள்விகளுக்கும் விடை கண்டிருக்க வேண்டியதில்லை.",
        "ஏன், கிறிஸ்துமஸைக் கொண்டாடும் மனநிலையில்கூட நீங்கள் இருக்க வேண்டியதில்லை.",
      ];

  return (
    <div className="bg-stone-50 pb-20">
      {/* 1. WARM HERO SECTION */}
      <section className="relative text-white py-20 md:py-28 overflow-hidden bg-[#260711]">
        {/* Real congregation backdrop */}
        <img
          src="/church-history.jpg"
          alt={
            isEn
              ? "Vaarthai Evangelical Church congregation in Brisbane welcoming families"
              : "பிரிஸ்பேன் வார்த்தை சுவிசேஷ திருச்சபைக் குடும்பம்"
          }
          width={1024}
          height={326}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-35 pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#3B0816]/90 via-[#1E0810]/85 to-[#0B291B]/92"></div>
        <ChristmasHeroDecor size="large" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Quick Language Switcher Pill */}
          <div className="flex justify-center lg:justify-between items-center mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A059]/20 border border-[#FDE047]/45 text-[#FDE68A] text-xs font-extrabold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5 text-[#FDE047]" />
              <span>
                {isEn
                  ? "Christmas Day · 25 Dec 2026 · Brisbane"
                  : "கிறிஸ்துமஸ் ஆராதனை · 25 டிசம்பர் 2026 · பிரிஸ்பேன்"}
              </span>
            </span>

            <Link
              href={isEn ? "/alone-this-christmas" : "/en/alone-this-christmas"}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-xs font-bold text-white transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#FDE047]" />
              <span>{isEn ? "தமிழில் படிக்க" : "Read in English"}</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="space-y-3">
                <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.2] text-white drop-shadow">
                  {isEn
                    ? "Alone this Christmas?"
                    : "இந்தக் கிறிஸ்துமஸில் தனிமையாக உணர்கிறீர்களா?"}
                </h1>
                <p className="font-serif text-xl sm:text-2xl md:text-3xl font-bold text-[#FDE047] leading-snug">
                  {isEn
                    ? "God is with you. And so are we."
                    : "தேவன் உங்களோடு இருக்கிறார். நாங்களும் உங்களோடு இருக்கிறோம்."}
                </p>
              </div>

              <div className="space-y-4 text-stone-200 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {isEn ? (
                  <>
                    <p>
                      Christmas is a beautiful time of year. But for some, it can
                      also be the loneliest.
                    </p>
                    <p>
                      Perhaps your family is thousands of kilometres away.
                      Perhaps this is your first Christmas in Australia. Perhaps
                      someone who made Christmas special is no longer with you.
                    </p>
                    <p>
                      Or perhaps you&apos;re surrounded by people and still feel
                      alone.
                    </p>
                    <p className="font-bold text-white text-lg sm:text-xl">
                      Whatever your story, there&apos;s a place for you this
                      Christmas.
                    </p>
                    <p>
                      At Vaarthai, we would love to celebrate Christmas with you.
                      Come as you are, on your own or with your family, and
                      experience the warmth of a community that cares.
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      கிறிஸ்துமஸ் ஓர் அழகான கொண்டாட்டத்தின் காலம். ஆனால் சிலருக்கு
                      அது தனிமையை அதிகமாக உணரச் செய்யும் காலமும்கூட.
                    </p>
                    <p>
                      ஒருவேளை உங்கள் குடும்பத்தினர் பல்லாயிரம் கிலோமீட்டர்களுக்கு
                      அப்பால் இருக்கலாம். ஒருவேளை ஆஸ்திரேலியாவில் நீங்கள்
                      கொண்டாடும் முதல் கிறிஸ்துமஸாக இது இருக்கலாம். ஒருவேளை உங்கள்
                      கிறிஸ்துமஸ் கொண்டாட்டத்தை இனிமையாக்கிய அன்புக்குரிய ஒருவர்
                      இன்று உங்களோடு இல்லாமல் இருக்கலாம்.
                    </p>
                    <p>
                      அல்லது உங்களைச் சுற்றி அநேகர் இருந்தும், உங்கள் உள்ளத்தில் ஒரு
                      தனிமையை உணரலாம்.
                    </p>
                    <p className="font-bold text-white text-lg sm:text-xl">
                      உங்கள் சூழ்நிலை எதுவாக இருந்தாலும், இந்தக் கிறிஸ்துமஸில்
                      உங்களுக்கும் ஓர் இடம் உண்டு.
                    </p>
                    <p>
                      இந்தக் கிறிஸ்துமஸை உங்களோடு இணைந்து கொண்டாட வார்த்தை
                      திருச்சபைக் குடும்பமாக நாங்கள் ஆவலாயிருக்கிறோம். தனியாகவோ,
                      குடும்பமாகவோ வாருங்கள். உங்கள்மீது அக்கறைகொண்ட ஒரு
                      குடும்பத்தின் அன்பையும் அரவணைப்பையும் அனுபவியுங்கள்.
                    </p>
                  </>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection("christmas-rsvp")}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#EAB308] hover:bg-[#CA8A04] text-stone-950 font-extrabold text-base shadow-lg shadow-amber-500/25 transition-all hover:scale-[1.02] cursor-pointer"
                >
                  <span>
                    {isEn
                      ? "Join Us This Christmas"
                      : "இந்தக் கிறிஸ்துமஸில் எங்களோடு இணையுங்கள்"}
                  </span>
                  <ArrowDown className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("share-invitation")}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border-2 border-[#FDE047]/60 hover:bg-white/10 text-white font-bold text-base transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-[#FDE047]" />
                  <span>
                    {isEn ? "Share This Invitation" : "இந்த அழைப்பைப் பகிருங்கள்"}
                  </span>
                </button>
              </div>

              {/* Mobile language toggle */}
              <div className="sm:hidden pt-1">
                <Link
                  href={isEn ? "/alone-this-christmas" : "/en/alone-this-christmas"}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FDE68A] underline underline-offset-4"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{isEn ? "தமிழில் படிக்க" : "Read in English"}</span>
                </Link>
              </div>
            </div>

            {/* Warm Real Congregation Photo Card */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-2xl border-2 border-[#FDE047]/50 bg-stone-900 relative group">
                <img
                  src="/church-history.jpg"
                  alt={
                    isEn
                      ? "Vaarthai Evangelical Church family gathered together in Springfield, Brisbane"
                      : "வார்த்தை சுவிசேஷ திருச்சபைக் குடும்பம் — பிரிஸ்பேன்"
                  }
                  width={1024}
                  height={326}
                  className="w-full h-64 sm:h-72 object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="bg-gradient-to-r from-[#3B0816] via-[#1B2A1E] to-[#3B0816] p-5 border-t border-[#FDE047]/30 space-y-2">
                  <p className="text-xs font-extrabold uppercase tracking-widest text-[#FDE047]">
                    {isEn
                      ? "A Family Waiting for You in Brisbane"
                      : "பிரிஸ்பேனில் உங்களுக்காகக் காத்திருக்கும் ஒரு குடும்பம்"}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-stone-100 font-semibold">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-4 h-4 text-[#FDE047]" />
                      {isEn ? "Fri, 25 Dec 2026" : "வெள்ளி, 25 டிசம்பர் 2026"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-4 h-4 text-[#FDE047]" />
                      10:00 AM – 1:00 PM
                    </span>
                  </div>
                  <p className="text-xs text-stone-300 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#FDE047] shrink-0" />
                    389 Old Logan Road, Springfield, QLD 4300
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE IMMANUEL — SPECIAL CHRISTMAS MESSAGE SECTION */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-20">
        <div className="rounded-2xl overflow-hidden shadow-xl border-2 border-[#C5A059]/50 bg-white">
          <div className="bg-gradient-to-r from-[#4C0519] via-[#2A0A14] to-[#0B2E1E] text-white px-6 py-8 sm:px-12 sm:py-10 text-center relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#FDE047_1px,transparent_1px)] [background-size:20px_20px]"
              aria-hidden="true"
            />
            <div className="relative z-10 space-y-2">
              <p className="text-sm sm:text-base font-bold text-[#FDE68A] tracking-wide">
                {isEn
                  ? "There's a name you need to hear this Christmas."
                  : "இந்தக் கிறிஸ்துமஸில் நீங்கள் அறிந்துகொள்ள வேண்டிய ஒரு நாமம்!"}
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-black text-white">
                {isEn ? "The Immanuel" : "இம்மானுவேல்"}
              </h2>
              <p className="text-sm sm:text-base italic text-[#FDE047] font-serif">
                {isEn
                  ? "His Name Shall Be — Christmas Day Special Message"
                  : "அவர் நாமம் — கிறிஸ்துமஸ் சிறப்புச் செய்தி"}
              </p>
            </div>
          </div>

          <div className="p-8 sm:p-12 text-center max-w-3xl mx-auto space-y-5 text-stone-700 text-base sm:text-lg leading-relaxed">
            {isEn ? (
              <>
                <p>
                  Long before the first Christmas, a promise was made. A child
                  would be born, and He would be given a name unlike any other.
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-black text-primary">
                  Immanuel.
                </p>
                <p className="font-semibold text-stone-800">But why this name?</p>
                <p>
                  And what could a name given more than two thousand years ago
                  possibly mean for what you&apos;re going through today?
                </p>
                <p>
                  This Christmas, come and discover why this ancient promise
                  might be the very message your heart needs to hear.
                </p>
              </>
            ) : (
              <>
                <p>
                  முதல் கிறிஸ்துமஸுக்குப் பல நூற்றாண்டுகளுக்கு முன்பே ஒரு
                  வாக்குத்தத்தம் கொடுக்கப்பட்டது. ஒரு குழந்தை பிறக்கும் என்றும்,
                  அந்தக் குழந்தைக்கு ஒரு சிறப்பான நாமம் சூட்டப்படும் என்றும்
                  முன்னறிவிக்கப்பட்டது.
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-black text-primary">
                  இம்மானுவேல்!
                </p>
                <p className="font-semibold text-stone-800">ஏன் இந்த நாமம்?</p>
                <p>
                  இரண்டாயிரம் ஆண்டுகளுக்கு முன்பு பிறந்த ஒரு குழந்தைக்குச்
                  சூட்டப்பட்ட நாமத்திற்கும், இன்று நீங்கள் கடந்து செல்லும்
                  சூழ்நிலைக்கும் என்ன தொடர்பு இருக்க முடியும்?
                </p>
                <p>
                  ஒருவேளை அன்று கொடுக்கப்பட்ட அந்த வாக்குத்தத்தம்தான் இன்று உங்கள்
                  உள்ளம் கேட்க ஏங்கிக்கொண்டிருக்கும் செய்தியாக இருக்குமோ? இந்தக்
                  கிறிஸ்துமஸில் அதன் அர்த்தத்தைக் கண்டறிய வாருங்கள்!
                </p>
              </>
            )}

            <div className="pt-4">
              <button
                type="button"
                onClick={() => scrollToSection("christmas-rsvp")}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-primary hover:bg-primary-light text-white font-bold text-base shadow-md transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#FDE047]" />
                <span>
                  {isEn
                    ? "Discover Immanuel This Christmas"
                    : "இம்மானுவேலை அறிந்துகொள்ள வாருங்கள்"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. COME AS YOU ARE — NO PRESSURE REASSURANCE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent/15 border border-accent/30 text-accent-dark text-xs font-extrabold uppercase tracking-widest">
              <Heart className="w-3.5 h-3.5 text-accent" />
              <span>{isEn ? "Come As You Are" : "நீங்கள் நீங்களாகவே வாருங்கள்"}</span>
            </span>

            <div className="space-y-4">
              {noPressureLines.map((line, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 bg-white border border-border rounded-xl p-4 shadow-2xs"
                >
                  <div className="w-6 h-6 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-stone-800 font-medium text-base sm:text-lg leading-snug">
                    {line}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-primary text-white rounded-xl p-6 shadow-md">
              <p className="font-serif text-xl sm:text-2xl font-bold text-[#FDE047]">
                {isEn
                  ? "Just come. We'd love to meet you."
                  : "நீங்கள் நீங்களாகவே வாருங்கள். உங்களைச் சந்திக்க நாங்கள் ஆவலாயிருக்கிறோம்!"}
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden shadow-xl border border-border bg-white p-3">
              <div className="rounded-xl overflow-hidden relative">
                <img
                  src="/home-welcome.jpg"
                  alt={
                    isEn
                      ? "Warm Tamil church family worship gathering at Vaarthai Evangelical Church"
                      : "வார்த்தை சுவிசேஷ திருச்சபையின் அன்பான ஆராதனைக் கூடுகை"
                  }
                  width={1024}
                  height={576}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-cover"
                />
                <div className="bg-stone-50 p-4 border-t border-border flex items-center justify-between text-xs sm:text-sm text-stone-700 font-semibold">
                  <span>
                    {isEn
                      ? "Vaarthai Evangelical Church · Springfield, Brisbane"
                      : "வார்த்தை சுவிசேஷ திருச்சபை · ஸ்பிரிங்ஃபீல்ட், பிரிஸ்பேன்"}
                  </span>
                  <span className="text-accent-dark font-bold">
                    {isEn ? "All Welcome" : "அனைவருக்கும் அழைப்பு"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CELEBRATE CHRISTMAS WITH US + EMBEDDED RSVP FORM */}
      <section
        id="christmas-rsvp"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 scroll-mt-24"
      >
        <div className="mb-8">
          <EventCountdown targetIso="2026-12-25T10:00:00+10:00" isEn={isEn} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Event Details & What to Expect */}
          <div className="lg:col-span-7 bg-white border border-border rounded-2xl p-6 sm:p-10 shadow-sm space-y-8">
            <div className="space-y-2 border-b border-border pb-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-accent-dark">
                {isEn
                  ? "Christmas Day Details"
                  : "கிறிஸ்துமஸ் ஆராதனை விவரங்கள்"}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-black text-primary">
                {isEn
                  ? "Celebrate Christmas with us"
                  : "எங்களோடு கிறிஸ்துமஸைக் கொண்டாட வாருங்கள்!"}
              </h2>
            </div>

            {/* Key Event Info Grid */}
            <div className="bg-gradient-to-br from-[#3B0816] via-[#1E0810] to-[#0B291B] text-white rounded-xl p-6 space-y-4 border border-[#C5A059]/50 shadow-md">
              <div className="flex items-start gap-3">
                <span className="text-xl leading-none" aria-hidden="true">
                  🎄
                </span>
                <div>
                  <p className="font-serif text-lg sm:text-xl font-bold text-[#FDE047]">
                    {isEn
                      ? "Christmas Day Worship Service"
                      : "கிறிஸ்துமஸ் சிறப்பு ஆராதனை"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-[#FDE047] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-stone-300 font-bold">
                      {isEn ? "Date" : "தேதி"}
                    </span>
                    <span className="font-bold text-white">
                      {isEn
                        ? "Friday, 25 December 2026"
                        : "வெள்ளிக்கிழமை, 25 டிசம்பர் 2026"}
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#FDE047] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-stone-300 font-bold">
                      {isEn ? "Time" : "நேரம்"}
                    </span>
                    <span className="font-bold text-white">
                      {isEn
                        ? "10:00 am – 1:00 pm"
                        : "காலை 10:00 மணி முதல் மதியம் 1:00 மணி வரை"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 text-sm border-t border-white/15 pt-4">
                <MapPin className="w-5 h-5 text-[#FDE047] shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] uppercase tracking-wider text-stone-300 font-bold">
                    {isEn ? "Location" : "இடம்"}
                  </span>
                  <span className="font-bold text-white block">
                    Westside Community Centre — 389 Old Logan Road, Springfield,
                    QLD 4300
                  </span>
                </div>
              </div>
            </div>

            {/* What to Expect */}
            <div className="space-y-4">
              <h3 className="font-serif text-xl font-bold text-primary">
                {isEn ? "What to expect" : "உங்களுக்காகக் காத்திருப்பவை"}
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm sm:text-base text-stone-700">
                {expectations.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-accent/15 border border-accent/40 flex items-center justify-center text-accent-dark shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-sm font-semibold text-primary bg-stone-50 border border-border rounded-lg px-4 py-3">
                {isEn
                  ? "English-speaking guests are warmly welcome."
                  : "ஆங்கிலம் பேசும் நண்பர்களையும் அன்புடன் வரவேற்கிறோம்."}
              </p>
            </div>

            {/* Action Buttons Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-border">
              <a
                href="#rsvp-form-card"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-primary hover:bg-primary-light text-white font-bold text-sm shadow-sm transition-colors"
              >
                <Users className="w-4 h-4 text-[#FDE047]" />
                <span>
                  {isEn ? "Save My Spot" : "எனது வருகையைப் பதிவு செய்கிறேன்"}
                </span>
              </a>

              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackSecondaryEvent("get_directions_click", {
                    placement: "alone_this_christmas",
                    event_id: "christmas-service-2026",
                    language: isEn ? "en" : "ta",
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg border border-primary text-primary hover:bg-primary hover:text-white font-bold text-sm transition-colors"
              >
                <MapPin className="w-4 h-4" />
                <span>
                  {isEn ? "Get Directions" : "வழித்தடத்தை அறிந்துகொள்ள"}
                </span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              {christmasEvent && (
                <AddCalendarButton event={christmasEvent} isEn={isEn} />
              )}
            </div>

            <p className="text-sm font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5 inline-block">
              {isEn
                ? "Free admission. Everyone is welcome."
                : "அனுமதி இலவசம். அனைவரும் அன்புடன் வரவேற்கப்படுகிறீர்கள்."}
            </p>
          </div>

          {/* Right Column: Embedded Christmas RSVP Form */}
          <div
            id="rsvp-form-card"
            className="lg:col-span-5 bg-white border-2 border-[#C5A059]/60 rounded-2xl p-6 sm:p-8 shadow-lg space-y-5 scroll-mt-28"
          >
            <div className="space-y-1.5 border-b border-border pb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-accent-dark">
                <Sparkles className="w-3.5 h-3.5 text-accent" />
                <span>
                  {isEn ? "Christmas Day RSVP" : "கிறிஸ்துமஸ் வருகைப் பதிவு"}
                </span>
              </span>
              <h3 className="font-serif text-2xl font-black text-primary">
                {isEn
                  ? "Save Your Spot This Christmas"
                  : "இந்தக் கிறிஸ்துமஸிற்குப் பதிவு செய்க"}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {isEn
                  ? "Coming on your own or with family? Let us know so our pastoral team can personally welcome you on Christmas morning."
                  : "தனியாக வருகிறீர்களா அல்லது குடும்பத்தோடு வருகிறீர்களா? கீழே பதிவு செய்யுங்கள் — கிறிஸ்துமஸ் காலை உங்களை அன்புடன் வரவேற்கக் காத்திருக்கிறோம்."}
              </p>
            </div>

            <EventRegistrationForm
              eventTitle={
                isEn
                  ? "Christmas Day Worship Service — Alone This Christmas? (25 Dec 2026)"
                  : "கிறிஸ்துமஸ் சிறப்பு ஆராதனை — Alone This Christmas? (25 Dec 2026)"
              }
              eventId="christmas-service-2026"
              isEn={isEn}
              showMeetAtEntrance={true}
            />

            <div className="pt-3 border-t border-border text-xs text-stone-500 flex items-center justify-between flex-wrap gap-2">
              <span>{isEn ? "Have a question?" : "கேள்விகள் உள்ளதா?"}</span>
              <a
                href="tel:0423424948"
                onClick={() =>
                  trackSecondaryEvent("phone_contact_click", {
                    placement: "alone_this_christmas",
                    event_id: "christmas-service-2026",
                    language: isEn ? "en" : "ta",
                  })
                }
                className="font-bold text-primary hover:text-accent inline-flex items-center gap-1"
              >
                <Phone className="w-3.5 h-3.5 text-accent" />
                Pastor Weslyn · 0423 424 948
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SHARE THIS INVITATION SECTION */}
      <section
        id="share-invitation"
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 scroll-mt-24"
      >
        <div className="rounded-2xl bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-8 sm:p-12 border border-accent/40 shadow-xl text-center space-y-6 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#FDE047_1px,transparent_1px)] [background-size:20px_20px]"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-accent/20 border border-accent/40 text-[#FDE047] text-xs font-extrabold uppercase tracking-widest">
              <Share2 className="w-3.5 h-3.5" />
              <span>
                {isEn ? "Pass On the Warmth" : "இந்த அழைப்பைப் பகிருங்கள்"}
              </span>
            </span>

            <h2 className="font-serif text-2xl sm:text-4xl font-black text-white leading-tight">
              {isEn
                ? "Someone you know might need this invitation."
                : "ஒருவேளை இந்த அழைப்பு உங்களுக்குத் தெரிந்த ஒருவருக்காக இருக்கலாம்!"}
            </h2>

            <div className="space-y-3 text-stone-200 text-sm sm:text-base leading-relaxed">
              {isEn ? (
                <>
                  <p>
                    Do you have a friend studying in Brisbane? A relative who has
                    recently moved to Australia? Someone spending Christmas away
                    from home?
                  </p>
                  <p className="font-semibold text-[#FDE68A]">
                    Perhaps someone comes to mind as you read this. A simple
                    invitation from you could make all the difference to their
                    Christmas.
                  </p>
                  <p>
                    Even if you&apos;re celebrating Christmas in Melbourne,
                    Sydney, Perth or elsewhere, you can help someone in Brisbane
                    find a place to belong.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    பிரிஸ்பேனில் கல்வி பயிலும் நண்பர் ஒருவர் உங்களுக்கு
                    இருக்கிறாரா? சமீபத்தில் ஆஸ்திரேலியாவிற்குக் குடிபெயர்ந்த
                    உறவினர் யாராவது இருக்கிறார்களா? குடும்பத்தைப் பிரிந்து இந்தக்
                    கிறிஸ்துமஸைத் தனியாகக் கழிக்கவிருக்கும் ஒருவர் உங்களுக்குத்
                    தெரியுமா?
                  </p>
                  <p className="font-semibold text-[#FDE68A]">
                    ஒருவேளை இதை வாசிக்கும்போதே யாரோ ஒருவர் உங்கள் நினைவிற்கு
                    வரலாம். நீங்கள் பகிரும் ஓர் எளிய அழைப்பு, அவர்களின்
                    கிறிஸ்துமஸையே மாற்றியமைக்கலாம்!
                  </p>
                  <p>
                    நீங்கள் மெல்போர்னிலோ, சிட்னியிலோ, பெர்த்திலோ அல்லது உலகின்
                    வேறெந்தப் பகுதியில் இருந்தாலும்கூட, பிரிஸ்பேனில் வசிக்கும்
                    ஒருவருக்கு ஒரு புதிய குடும்பத்தை அறிமுகப்படுத்த உங்களால்
                    முடியும்.
                  </p>
                </>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackSecondaryEvent("whatsapp_share_click", {
                    placement: "alone_this_christmas",
                    event_id: "christmas-service-2026",
                    language: isEn ? "en" : "ta",
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#25D366] hover:bg-[#1FB858] text-stone-950 font-extrabold text-sm sm:text-base shadow-md transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {isEn ? "Share via WhatsApp" : "WhatsApp வழியாகப் பகிருங்கள்"}
                </span>
              </a>

              <a
                href={facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackSecondaryEvent("facebook_share_click", {
                    placement: "alone_this_christmas",
                    event_id: "christmas-service-2026",
                    language: isEn ? "en" : "ta",
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1877F2] hover:bg-[#1464CC] text-white font-bold text-sm sm:text-base shadow-md transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>
                  {isEn ? "Share on Facebook" : "Facebook வழியாகப் பகிருங்கள்"}
                </span>
              </a>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border border-white/30 hover:bg-white/10 text-white font-bold text-sm transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#FDE047]" />
                    <span>{isEn ? "Link Copied!" : "இணைப்பு நகலெடுக்கப்பட்டது!"}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#FDE047]" />
                    <span>{isEn ? "Copy Link" : "இணைப்பை நகலெடு"}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. A PERSONAL INVITATION FROM OUR PASTOR */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="bg-white border border-border rounded-2xl shadow-md overflow-hidden p-6 sm:p-10 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
            <div className="md:col-span-4 flex flex-col items-center">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl overflow-hidden border-4 border-stone-100 shadow-lg bg-stone-100">
                <img
                  src="/pastor-christmas-invite.jpg"
                  alt="Ps Jeyakaran Weslyn - Senior Pastor, Vaarthai Evangelical Church"
                  width={600}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="text-center mt-4">
                <p className="font-serif font-bold text-primary text-base">
                  {isEn ? "Ps Jeyakaran Weslyn" : "போதகர் ஜெயகரன் வெஸ்லின்"}
                </p>
                <p className="text-xs font-bold text-accent-dark uppercase tracking-wider">
                  {isEn ? "Senior Pastor" : "தலைமைப் போதகர்"}
                </p>
              </div>
            </div>

            <div className="md:col-span-8 space-y-5">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-accent-dark">
                  {isEn ? "From Our Senior Pastor" : "தலைமைப் போதகரின் மடல்"}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-black text-primary mt-1">
                  {isEn
                    ? "A personal invitation from our Pastor"
                    : "போதகரிடமிருந்து ஓர் அன்பான அழைப்பு"}
                </h2>
              </div>

              <div className="space-y-4 text-stone-700 text-base leading-relaxed font-serif">
                {isEn ? (
                  <>
                    <p className="font-bold text-primary">Dear friend,</p>
                    <p>
                      I know what it means to celebrate Christmas thousands of
                      kilometres away from the place you once called home.
                    </p>
                    <p>
                      Sometimes, we miss the familiar faces, the conversations,
                      the laughter and the little traditions that made Christmas
                      special.
                    </p>
                    <p>
                      This year, if you&apos;re looking for somewhere to
                      celebrate Christmas, I would personally love to welcome
                      you to Vaarthai.
                    </p>
                    <p className="font-semibold text-primary bg-stone-50 border-l-4 border-accent pl-4 py-2 rounded-r-lg">
                      You may walk through our doors as a stranger. My prayer is
                      that you will leave knowing that you have found a family.
                    </p>
                    <p>I look forward to meeting you.</p>
                    <div className="pt-2 border-t border-border/80 text-sm font-sans">
                      <p className="text-stone-600">With love and prayers,</p>
                      <p className="font-bold text-primary text-base mt-1">
                        Ps Jeyakaran Weslyn
                      </p>
                      <p className="text-stone-600">
                        Senior Pastor · Vaarthai Evangelical Church
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-primary">
                      அன்பிற்குரிய நண்பரே,
                    </p>
                    <p>
                      பிறந்து வளர்ந்த மண்ணையும், அன்புக்குரிய உறவுகளையும் விட்டுப்
                      பல்லாயிரம் கிலோமீட்டர்களுக்கு அப்பால் கிறிஸ்துமஸைக்
                      கொண்டாடுவது எப்படிப்பட்ட அனுபவம் என்பதை நானும் அறிவேன்.
                    </p>
                    <p>
                      பழகிய முகங்கள், உறவுகளோடு மனம்விட்டுப் பேசிய உரையாடல்கள்,
                      ஒன்றாகச் சேர்ந்து சிரித்த தருணங்கள், நமது கிறிஸ்துமஸ்
                      கொண்டாட்டத்திற்கே உரிய அந்தச் சின்னச் சின்ன மகிழ்ச்சிகள் என
                      எத்தனையோ நினைவுகள் நம் மனதைத் தொட்டுச் செல்லும்.
                    </p>
                    <p>
                      இந்த ஆண்டு கிறிஸ்துமஸை யாரோடு கொண்டாடுவது, எங்கே
                      கொண்டாடுவது என்று நீங்கள் யோசித்துக்கொண்டிருந்தால், வார்த்தை
                      திருச்சபைக் குடும்பத்திற்கு உங்களைத் தனிப்பட்ட முறையில்
                      அன்போடு அழைக்கிறேன்.
                    </p>
                    <p className="font-semibold text-primary bg-stone-50 border-l-4 border-accent pl-4 py-2 rounded-r-lg">
                      ஒருவேளை நீங்கள் எங்களுக்கு அறிமுகமில்லாதவராக எங்கள் வாசலைக்
                      கடந்து வரலாம். ஆனால் திரும்பிச் செல்லும்போது, உங்களுக்கென்று
                      ஒரு குடும்பம் இருக்கிறது என்ற உணர்வோடு செல்ல வேண்டும்
                      என்பதே என் ஜெபம்.
                    </p>
                    <p>உங்களைச் சந்திக்க ஆவலோடு காத்திருக்கிறேன்.</p>
                    <div className="pt-2 border-t border-border/80 text-sm font-sans">
                      <p className="text-stone-600">அன்புடனும் ஜெபத்துடனும்,</p>
                      <p className="font-bold text-primary text-base mt-1">
                        போதகர் ஜெயகரன் வெஸ்லின்
                      </p>
                      <p className="text-stone-600">
                        தலைமைப் போதகர் · வார்த்தை சுவிசேஷ திருச்சபை (Vaarthai
                        Evangelical Church)
                      </p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLOSING CALL-TO-ACTION BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#3B0816] via-[#1B2A1E] to-[#3B0816] text-white p-10 sm:p-14 text-center border-2 border-[#C5A059]/60 shadow-2xl relative">
          <div
            className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#FDE047_1px,transparent_1px)] [background-size:20px_20px]"
            aria-hidden="true"
          />
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="font-serif text-3xl sm:text-4xl font-black text-white leading-tight">
              {isEn
                ? "This Christmas, come and find a place to belong."
                : "இந்தக் கிறிஸ்துமஸில் உங்களுக்கென்று ஒரு குடும்பம் காத்திருக்கிறது!"}
            </h2>
            <p className="font-serif text-xl sm:text-2xl font-bold text-[#FDE047]">
              {isEn
                ? "God is with you. And so are we."
                : "தேவன் உங்களோடு இருக்கிறார். நாங்களும் உங்களோடு இருக்கிறோம்."}
            </p>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToSection("christmas-rsvp")}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-[#EAB308] hover:bg-[#CA8A04] text-stone-950 font-extrabold text-base sm:text-lg shadow-xl transition-all hover:scale-[1.02] cursor-pointer"
              >
                <span>
                  {isEn
                    ? "I'm Coming This Christmas"
                    : "இந்தக் கிறிஸ்துமஸில் நானும் வருகிறேன்!"}
                </span>
              </button>
            </div>
            <div className="pt-6 border-t border-white/15 space-y-1 text-xs sm:text-sm text-stone-200">
              <p className="font-bold text-white tracking-wide">
                Vaarthai Evangelical Church
              </p>
              <p className="text-[#FDE68A] font-semibold">
                {isEn
                  ? "To hear. To live. To carry — The Word."
                  : "கேட்போம் | வாழ்வோம் | பகிர்வோம் — வார்த்தையை"}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
