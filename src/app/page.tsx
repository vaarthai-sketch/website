import React from "react";
import Link from "next/link";
import { Calendar, MapPin, Clock, ArrowRight, Compass, Heart, MessageSquare } from "lucide-react";
import { churchConfig } from "@/data/config";
import { Button } from "@/components/Button";
import { NewsletterForm } from "@/components/NewsletterForm";
import { GoogleReviews } from "@/components/GoogleReviews";
import { buildMetadata } from "@/lib/seo";
import { FaqSchema } from "@/components/StructuredData";
import { ChristmasHeroDecor, ChristmasHeroAnnouncements } from "@/components/ChristmasDecor";
import { TrackedAnchor } from "@/components/TrackedAnchor";

export const metadata = buildMetadata({
  locale: "ta",
  path: "",
  title: "Tamil Church in Brisbane | Vaarthai Evangelical Church Inc (வார்த்தை சுவிசேஷ திருச்சபை)",
  description:
    "Looking for a Tamil Church in Brisbane? Welcome to Vaarthai Evangelical Church Inc (பிரிஸ்பேன் தமிழ் சபை) at 389 Old Logan Rd, Springfield QLD 4300. Join our Tamil Church Family for Sunday worship at 10:00 AM with Pastor Weslyn.",
});

const homeFaqs = [
  {
    question: "Where is Vaarthai Tamil Church in Brisbane located?",
    answer:
      "Vaarthai Evangelical Church Inc meets every Sunday at the Westside Community Centre, 389 Old Logan Rd, Springfield QLD 4300 — easily accessible for Tamil families across Greater Brisbane, Camira, Forest Lake, Ipswich, Sunnybank, and Logan.",
  },
  {
    question: "What time is the Sunday Tamil worship service in Brisbane?",
    answer:
      "Our Sunday Tamil worship service starts at 10:00 AM every week (until approximately 11:45 AM), followed by warm fellowship and refreshments.",
  },
  {
    question: "Are services conducted in Tamil and English?",
    answer:
      "Yes! Our worship and preaching are centred in Tamil with bilingual English support, making it welcoming and easy to follow for multi-generational Tamil families, youth, and children in Brisbane.",
  },
  {
    question: "Do you have Sunday School and Kids Ministry (Vaarthai Kids)?",
    answer:
      "Yes, Vaarthai Kids runs concurrently during the 10:00 AM Sunday service for children aged 4 through Grade 6, taught by Blue Card accredited leaders.",
  },
];

export default function HomePage() {

  return (
    <div className="space-y-20 pb-20">
      <FaqSchema faqs={homeFaqs} />
      
      {/* 1. HERO SECTION */}
      <section 
        className="relative text-white py-24 md:py-32 overflow-hidden bg-[#0F172A]" 
        aria-label="Welcome"
      >
        <img 
          src="/hero-bg.jpg" 
          alt="Tamil Church in Brisbane - Vaarthai Evangelical Church Inc Sunday Worship" 
          width={1024} 
          height={437} 
          fetchPriority="high" 
          decoding="async" 
          className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" 
        />
        {/* Dark overlay to ensure text readability but allow image to show */}
        <div className="absolute inset-0 bg-[#0F172A]/70 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/90 via-[#0F172A]/50 to-transparent"></div>
        
        {/* Background Visual Patterns */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px] mix-blend-overlay"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/5 blur-[120px] pointer-events-none"></div>
        <ChristmasHeroDecor size="large" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="flex flex-col items-center lg:items-start justify-center lg:justify-start gap-3">
                <span className="inline-flex items-center gap-2 px-4.5 py-2 rounded-full text-sm sm:text-base font-extrabold text-accent-light bg-accent/15 border border-accent/30 shadow-sm backdrop-blur-sm transition-all hover:bg-accent/20 hover:scale-[1.02] duration-300 select-none">
                  <svg className="w-4 h-4 text-accent fill-current shrink-0" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 2h2v7h6v2h-6v11h-2v-11h-6v-2h6V2z" />
                  </svg>
                  அன்புடன் வரவேற்கிறோம் · A Tamil Church in Brisbane
                </span>
              </div>
              <div className="space-y-2.5">
                <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-normal leading-[1.35] text-white">
                  <span className="sr-only">Vaarthai Evangelical Church — Tamil Church in Brisbane: </span>
                  <span className="block">வார்த்தையைக் கேட்போம்</span>
                  <span className="block text-accent">வார்த்தையின்படி நடப்போம்</span>
                  <span className="block">வார்த்தையைப் பகிர்வோம்</span>
                </h1>
                <p className="text-xs sm:text-sm font-semibold tracking-widest uppercase text-accent-light/90">
                  Hear the Word · Live the Word · Share the Word
                </p>
              </div>
              <div className="space-y-3 max-w-2xl mx-auto lg:mx-0">
                <p className="text-base text-stone-200 leading-relaxed font-sans font-normal">
                  பிரிஸ்பேன் ஸ்பிரிங்ஃபீல்டில் கூடிவரும் எங்கள் தமிழ் திருச்சபை உங்களை அன்புடன் அழைக்கிறது. நீங்கள் வாழ்க்கையின் எந்தக் கட்டத்தில் இருந்தாலும், தேவனுடைய வார்த்தையைக் கேட்கவும், அவரை ஆராதிக்கவும், ஒரு குடும்பமாக இணைந்து வளரவும் எங்களோடு வாருங்கள்.
                </p>
                <p className="text-sm text-stone-300/90 leading-relaxed font-sans font-light">
                  A Tamil-speaking evangelical church in Springfield, Brisbane. Wherever you are in life, come hear God&rsquo;s Word, worship with us, and grow together as family.
                </p>
              </div>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-4">
                <Button href="/plan-your-visit" variant="accent" size="lg" className="font-bold shadow-md">
                  ஆலயத்திற்கு வாருங்கள் — Plan a Visit
                </Button>
                <Button href="/pastors-desk" variant="outline" size="lg" className="border-white text-white hover:bg-accent hover:border-accent hover:border-2 hover:text-white font-bold">
                  போதகரின் செய்தி — From the Pastor&rsquo;s Desk
                </Button>
              </div>

              {/* Service times banner */}
              <div className="mt-8 bg-accent/95 backdrop-blur-md border border-accent-light/50 rounded-xl p-4 sm:px-6 flex items-center justify-center lg:justify-start gap-4 shadow-xl shadow-accent/20 max-w-md mx-auto lg:mx-0">
                <div className="bg-white/20 p-2.5 rounded-lg shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-base sm:text-lg font-black text-white leading-snug">
                    ஞாயிறு ஆராதனை · காலை 10:00 மணி
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-white/90 mt-0.5">
                    389 Old Logan Rd, Springfield
                  </p>
                </div>
              </div>

              {/* Festival Season In-Hero Announcements + Popup Modal (easily revertible) */}
              <ChristmasHeroAnnouncements isEn={false} />
            </div>

            <div className="lg:col-span-5 hidden lg:flex flex-col items-center justify-center gap-6">
              {/* Main church logo in original colors, scaled up to fit the area */}
              <div className="w-48 h-48 lg:w-64 lg:h-64 select-none">
                <img 
                  src="/logo.png" 
                  alt="Vaarthai Evangelical Church logo" 
                  width={256}
                  height={256}
                  decoding="async"
                  className="w-full h-full object-contain" 
                />
              </div>

              {/* Premium abstract card placeholder representing the church community */}
              <div className="relative w-full max-w-[360px] aspect-[1.35] rounded-xl overflow-hidden shadow-2xl border border-primary-light bg-gradient-to-tr from-primary to-[#334155] p-6 flex flex-col justify-between">
                <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                <div className="self-start flex items-center gap-2 relative z-10">
                  <div className="w-7 h-7 rounded bg-white flex items-center justify-center p-0.5 shadow-sm border border-white/10 shrink-0">
                    <img 
                      src="/logo.png" 
                      alt="logo" 
                      width={28}
                      height={28}
                      decoding="async"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="text-[10px] font-semibold uppercase tracking-widest text-accent-light font-serif">
                    Vaarthai Evangelical Church
                  </div>
                </div>
                
                <div className="my-auto space-y-3 relative z-10">
                  <div className="w-12 h-0.5 bg-accent"></div>
                  <blockquote className="font-serif text-lg font-medium leading-relaxed text-stone-100">
                    &ldquo;ஆதியிலே வார்த்தை இருந்தது, அந்த வார்த்தை தேவனிடத்திலிருந்தது, அந்த வார்த்தை தேவனாயிருந்தது.&rdquo;
                  </blockquote>
                  <cite className="block text-xs font-bold text-accent uppercase tracking-widest not-italic">
                    — யோவான் 1:1
                  </cite>
                </div>
                
                <div className="flex justify-between items-center text-[11px] text-stone-300 border-t border-white/10 pt-3 relative z-10">
                  <span>Springfield · Brisbane</span>
                  <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-accent" /> 10:00 AM</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. WELCOME SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="aspect-[4/3] rounded-xl shadow-lg relative overflow-hidden group border border-border bg-stone-100">
            <img 
              src="/home-welcome.jpg" 
              alt="Vaarthai Church Worship Gathering" 
              width={1024}
              height={576}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/60 via-transparent to-transparent opacity-60"></div>
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm p-4 rounded-lg border border-border shadow-md z-10">
              <p className="text-xs font-bold text-accent uppercase tracking-widest">திருச்சபை கதவுகள்</p>
              <p className="text-sm font-semibold text-primary">அன்போடு உங்களை வரவேற்கக் காத்திருக்கிறோம்</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="font-serif text-3xl font-black text-primary leading-tight">
              தேவனை நேசிக்கவும், விசுவாசத்தில் வளரவும், சமுதாயத்திற்குச் சேவை செய்யவும் நாம் அழைக்கப்பட்டுள்ளோம்
            </h2>
            <p className="text-stone-700 leading-relaxed text-sm">
              வார்த்தை சுவிசேஷ திருச்சபையில் எங்கள் நோக்கம் எளிதானது: மக்கள் இயேசு கிறிஸ்துவின் அன்பைக் கண்டடையவும், நற்செய்தி விசுவாசத்தில் வளரவும், ஒருவருக்கொருவர் அன்புடன் தாங்கி உதவவும் விரும்புகிறோம்.
            </p>
            <p className="text-stone-700 leading-relaxed text-sm">
              நீங்கள் வாழ்க்கையின் பல கேள்விகளுக்கு வேதாகமப் பதிலை எதிர்பார்க்கிறீர்களா, அல்லது குடும்பமாக விசுவாசத்தில் வேரூன்ற விரும்புகிறீர்களா, எங்களோடு இணைந்து கொள்ளுங்கள்.
            </p>
            <div className="pt-2">
              <Link 
                href="/about" 
                className="font-bold text-primary hover:text-accent inline-flex items-center gap-1.5 transition-colors border-b-2 border-primary/20 pb-0.5"
              >
                எங்கள் வரலாறு மற்றும் விசுவாச விளக்கங்கள் <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 3. SUNDAY INFORMATION PANEL */}
      <section className="bg-neutral-light/70 border-y border-border py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="font-serif text-2xl md:text-3xl font-black text-primary">
              ஞாயிறு ஆராதனைத் தகவல்கள்
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              சபைக்கு முதன்முறையாக வர விரும்பும் விருந்தினர்களுக்கான தகவல்கள்.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Info Box 1 */}
            <div className="bg-white p-6 rounded-lg border border-border shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 text-accent">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif font-bold text-stone-900">ஆராதனை நேரம்</h3>
                <p className="text-sm text-stone-600">ஞாயிறு காலை 10:00 மணி</p>
                <p className="text-xs text-stone-500">ஆராதனை நேரத்தில் சிறுவர்களுக்கான விசேஷித்த வகுப்புகள் நடைபெறும்.</p>
              </div>
            </div>

            {/* Info Box 2 */}
            <div className="bg-white p-6 rounded-lg border border-border shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 text-accent">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif font-bold text-stone-900">ஆலய முகவரி</h3>
                <p className="text-sm text-stone-600">
                  {churchConfig.contact.address.street}<br />
                  {churchConfig.contact.address.city}, {churchConfig.contact.address.state} {churchConfig.contact.address.zip}
                </p>
                <TrackedAnchor 
                  href={churchConfig.contact.address.mapLink} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  eventName="get_directions_click"
                  eventParams={{ placement: "home", language: "ta" }}
                  className="text-xs font-bold text-primary hover:text-accent inline-flex items-center gap-1 mt-1 transition-colors"
                >
                  வரைபடத்தில் பார்க்க — Get Directions <ArrowRight className="w-3.5 h-3.5" />
                </TrackedAnchor>
              </div>
            </div>

            {/* Info Box 3 */}
            <div className="bg-white p-6 rounded-lg border border-border shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0 text-accent">
                <Compass className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif font-bold text-stone-900">வாகன நிறுத்தம்</h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  வளாகத்திலே அநேக வாகன நிறுத்துமிடங்கள் உள்ளன. மாற்றுத்திறனாளிகளுக்கான பிரத்யேக வாகன நிறுத்துமிடங்களும், சாய்வுதள வசதியும் உள்ளன.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4. NEW VISITOR CALLOUT & PRAYER / GIVING BLOCKS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* New Visitor Callout */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#1B3B6F] via-[#214F91] to-[#1A365D] border border-[#3B82F6]/30 text-white p-8 sm:p-12 lg:p-14 rounded-xl flex flex-col justify-between shadow-md relative overflow-hidden">
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:20px_20px]"></div>
            
            <div className="space-y-6 relative z-10 my-auto">
              <span className="inline-block text-xs sm:text-sm font-extrabold text-accent uppercase tracking-wider bg-accent/20 px-4 py-1.5 rounded-full border border-accent/40 shadow-sm">
                புதியவரா?
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.25] text-white">
                உங்களது முதல் ஞாயிறு ஆராதனை வருகை
              </h2>
              <p className="text-base sm:text-lg lg:text-xl text-blue-50 font-normal sm:font-medium leading-relaxed sm:leading-loose">
                புதிய ஒரு சபைக்கு வருவது சிலருக்குத் தயக்கத்தைத் தரலாம். ஆனால் எங்களது வார்த்தை சபையில் நீங்கள் அன்பான வரவேற்பையும், வேதப்பூர்வமான ஆராதனையையும் அனுபவிப்பீர்கள். குழந்தைகள் பாதுகாப்பு வருகைப்பதிவு முறை மற்றும் கார் பார்க்கிங் விவரங்கள் போன்ற உங்களது சந்தேகங்களுக்குப் பதிலளிக்க எங்களது வழிகாட்டியைப் படியுங்கள்.
              </p>
            </div>
            
            <div className="pt-8 sm:pt-10 relative z-10">
              <Button href="/plan-your-visit" variant="accent" size="lg" className="font-bold text-base sm:text-lg px-8 py-3.5 shadow-md">
                ஆலயத்திற்கு வாருங்கள் — Plan a Visit
              </Button>
            </div>
          </div>

          {/* Side Blocks: Prayer & Giving */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Prayer block */}
            <div className="bg-white border border-border p-8 rounded-xl flex flex-col justify-between shadow-sm flex-grow">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary font-serif font-black text-lg">
                  <MessageSquare className="w-5 h-5 text-accent" />
                  <h3>ஜெபம் தேவையா?</h3>
                </div>
                <p className="text-xs text-neutral-muted leading-relaxed">
                  நமது போதகக் குழுவும் ஜெபக் குழுவினரும் வாரந்தோறும் சபை மக்களின் ஜெப விண்ணப்பங்களுக்காகப் பாரத்தோடு ஜெபிக்கிறார்கள். உங்கள் விண்ணப்பங்களை எங்களோடு பகிர்ந்து கொள்ளுங்கள்.
                </p>
              </div>
              <div className="pt-6">
                <Button href="/prayer" variant="outline" size="sm" className="font-bold">
                  ஜெப விண்ணப்பம் அனுப்ப
                </Button>
              </div>
            </div>

            {/* Giving block */}
            <div className="bg-white border border-border p-8 rounded-xl flex flex-col justify-between shadow-sm flex-grow">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-primary font-serif font-black text-lg">
                  <Heart className="w-5 h-5 text-accent" />
                  <h3>உதவிக்கரம் நீட்ட</h3>
                </div>
                <p className="text-xs text-neutral-muted leading-relaxed">
                  கொடுப்பது ஆராதனையின் ஒரு வடிவம் என்று நாங்கள் நம்புகிறோம். உங்கள் தாராளக் கொடைகள் நற்செய்தி அறிவிப்புகளுக்கும் சமூக நற்பணி ஊழியங்களுக்கும் பயன்படுத்தப்படுகின்றன.
                </p>
              </div>
              <div className="pt-6">
                <Button href="/give" variant="accent" size="sm" className="font-bold">
                  ஆன்லைன் காணிக்கை — Give Online
                </Button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 5. GOOGLE REVIEWS */}
      <GoogleReviews isEn={false} />

      {/* 6. LOCAL SEO & FAQ SECTION FOR TAMIL CHURCH IN BRISBANE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="bg-white border border-border rounded-2xl p-8 sm:p-12 shadow-sm space-y-8">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold text-accent uppercase tracking-widest">
              Tamil Church in Brisbane, QLD
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-black text-primary">
              பிரிஸ்பேன் தமிழ் திருச்சபை — A Welcoming Tamil Church in Brisbane
            </h2>
            <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
              <strong>Vaarthai Evangelical Church Inc (வார்த்தை சுவிசேஷ திருச்சபை)</strong> is a vibrant, Bible-believing <strong>Tamil Church in Brisbane</strong> led by <Link href="/about" className="text-primary underline hover:text-accent font-semibold">Pastor Weslyn</Link>. Every Sunday at <strong>10:00 AM</strong> at <strong>389 Old Logan Rd, Springfield QLD 4300</strong>, Tamil-speaking families, youth, students, and seniors gather from across <strong>Brisbane, Springfield, Camira, Forest Lake, Ipswich, Sunnybank, Mount Gravatt, and Logan City</strong> to worship Jesus Christ in Tamil and English.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {homeFaqs.map((faq, idx) => (
              <div key={idx} className="bg-neutral-light/50 border border-border rounded-xl p-6 space-y-2">
                <h3 className="font-serif font-bold text-primary text-base">
                  {faq.question}
                </h3>
                <p className="text-sm text-stone-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. NEWSLETTER SIGNUP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-light border border-border rounded-xl p-8 sm:p-12 text-center">
          <h2 className="font-serif text-2xl sm:text-3xl font-black text-primary mb-3">
            திருச்சபையுடன் இணைந்திருங்கள் — Subscribe to our Weekly Newsletter
          </h2>
          <p className="text-sm sm:text-base text-stone-600 mb-8 max-w-lg mx-auto leading-relaxed">
            Get the Pastor&apos;s weekly letter and church announcements delivered straight to your inbox every Wednesday morning.
          </p>
          <div className="max-w-md mx-auto text-left">
            <NewsletterForm />
          </div>
        </div>
      </section>

    </div>
  );
}
