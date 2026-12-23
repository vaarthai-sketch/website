import React from "react";
import { Calendar as CalendarIcon, FileText, ChevronRight, Leaf } from "lucide-react";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  locale: "ta",
  title: "VEC-NL 2026-12 Edition 17 - போதகர் மேசையிலிருந்து",
  description: "இந்தக் கிறிஸ்துமஸில் நாம் ஏற்றுக்கொள்ளும் கலாச்சாரம் என்ன? — “அந்த வார்த்தை மாம்சமாகி, கிருபையினாலும் சத்தியத்தினாலும் நிறைந்தவராய், நமக்குள்ளே வாசம்பண்ணினார்.” — யோவான் 1:14",
  path: "/pastors-desk/archive/december/edition-17",
  image: "/edition-17-wiri.jpg",
});

export default function PastorsDeskEdition17Page() {
  return (
    <main className="min-h-screen bg-stone-50 py-12">
      <section 
        className="relative text-white py-16 md:py-24 text-center overflow-hidden bg-cover bg-center bg-no-repeat bg-[#0F172A]"
        style={{ backgroundImage: "url('/pastor-desk-hero.jpg')" }}
      >
        <div className="absolute inset-0 bg-[#0F172A]/60 mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-transparent to-[#0F172A]/30"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <div className="inline-flex items-center justify-center gap-2 mb-6">
            <span className="h-px w-8 bg-accent/30"></span>
            <span className="text-accent font-bold tracking-widest uppercase text-sm flex items-center gap-2">
              <FileText className="w-4 h-4" />
              போதகர் மேசையிலிருந்து
            </span>
            <span className="h-px w-8 bg-accent/30"></span>
          </div>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-black mb-4 leading-tight">
            இந்தக் கிறிஸ்துமஸில் நாம் ஏற்றுக்கொள்ளும் கலாச்சாரம் என்ன?
          </h1>
          <p className="text-xl md:text-2xl text-accent font-serif italic mb-8 max-w-2xl mx-auto">
            கிறிஸ்துமஸைக் கொண்டாடுவோம்! கிறிஸ்துவின் கலாச்சாரத்தை வாழ்ந்து காட்டுவோம்!
          </p>
          <div className="flex items-center justify-center gap-4 text-sm font-medium text-stone-300">
            <span className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">VEC-NL • Edition #017</span>
            <span className="flex items-center gap-1"><CalendarIcon className="w-4 h-4 text-accent" /> டிசம்பர் 2026</span>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          
          <article className="lg:w-2/3 bg-white rounded-xl shadow-sm border border-stone-200 overflow-hidden">
            <div className="p-8 md:p-12 space-y-8 text-stone-700 leading-relaxed text-lg">
              
              <div className="bg-gradient-to-br from-stone-50 via-white to-stone-100 rounded-lg shadow-sm border border-stone-200 p-6 md:p-10 mb-8 relative overflow-hidden">
                <Leaf className="absolute top-4 right-4 text-stone-200 w-16 h-16 opacity-30" />
                <Leaf className="absolute bottom-10 left-4 text-stone-200 w-24 h-24 opacity-30" />
                
                <div className="flex items-center gap-2 text-sm text-stone-600 font-bold mb-4 relative z-10">
                  <CalendarIcon className="w-4 h-4" />
                  <span>VEC-NL 2026-12 · Edition 17</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-6 relative z-10 flex items-center gap-2">
                  இந்தக் கிறிஸ்துமஸில் நாம் ஏற்றுக்கொள்ளும் கலாச்சாரம் என்ன?
                </h2>
                
                <div className="prose prose-stone max-w-none text-stone-700 space-y-6 leading-relaxed text-base md:text-lg relative z-10 font-serif">

                  <div className="my-6">
                    <div className="rounded-xl overflow-hidden shadow-md border-2 border-stone-200">
                      <img 
                        src="/edition-17-wiri.jpg" 
                        alt="Māori cultural performance - Wiri hand movement" 
                        width={1024}
                        height={768}
                        fetchPriority="high"
                        decoding="async"
                        className="w-full h-auto object-cover max-h-[500px]" 
                      />
                    </div>
                    <p className="text-right text-xs text-stone-500 mt-2 italic">
                      Photograph by Tudor Washington Collins, Auckland Museum, via Wikimedia Commons,{" "}
                      <a
                        href="https://creativecommons.org/licenses/by/4.0/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-primary transition-colors"
                      >
                        CC BY 4.0
                      </a>.
                    </p>
                  </div>

                  <p className="font-bold text-primary">
                    அன்பான வார்த்தை குடும்பத்தினருக்கு,
                  </p>

                  <p>
                    கடந்த வாரம் நானும் எனது குடும்பத்தினரும் ஒரு சிறிய விடுமுறைக்காக நியூசிலாந்திலுள்ள ஆக்லாந்து நகரத்திற்குச் சென்றிருந்தோம்.
                  </p>

                  <p>
                    எங்கள் பயணத்தின் சிறப்பம்சங்களில் ஒன்று, நியூசிலாந்தின் பூர்வகுடி மக்களான மாவோரி (Māori) இனத்தவரின் பாரம்பரியக் கலைநிகழ்ச்சியைக் கண்டுகளித்தது. அவர்களுடைய செழுமையான கலாச்சாரம், பாரம்பரியம் மற்றும் அவர்கள் போற்றிப் பாதுகாக்கும் விழுமியங்களைக் குறித்து அநேக காரியங்களைக் கற்றுக்கொண்டோம்.
                  </p>

                  <p>
                    அதில் ஒரு காரியம் என்னுடைய கவனத்தை வெகுவாக ஈர்த்தது.
                  </p>

                  <p>
                    அவர்களுடைய கலைநிகழ்ச்சியைப் பாராட்டுவதற்கு வித்தியாசமான ஒரு முறையை எங்களுக்குக் கற்றுக்கொடுத்தார்கள். வழக்கமாக நாம் செய்வதுபோலக் கைதட்டுவதற்குப் பதிலாக, இரண்டு கைகளையும் உயர்த்தி, மணிக்கட்டுகளை மெதுவாக அசைக்கும்படி கேட்டுக்கொண்டார்கள்.
                  </p>

                  <p className="font-semibold text-primary">
                    இந்தப் பாரம்பரியக் கை அசைவுக்கு ‘Wiri’ என்று பெயர்.
                  </p>

                  <p>
                    நாங்களும் அதை மகிழ்ச்சியுடன் செய்தோம்!
                  </p>

                  <p>
                    அது எங்களுக்குப் பழக்கமில்லாத ஒன்றாக இருந்தபோதிலும், ஒரு சில நிமிடங்களுக்காவது எங்களுடைய வழக்கத்தை விட்டுவிட்டு, அவர்களுடைய கலாச்சாரத்தை ஏற்றுக்கொள்ளத் தயாராக இருந்தோம்.
                  </p>

                  <p>
                    இதைக் குறித்து நான் சிந்தித்துக்கொண்டிருந்தபோது, என்னுடைய உள்ளத்தில் ஒரு கேள்வி எழுந்தது.
                  </p>

                  <div className="bg-stone-100 p-5 rounded-lg border-l-4 border-primary my-6">
                    <p className="text-lg md:text-xl font-bold text-primary m-0">
                      ஒரு சில நாட்கள் மட்டுமே தங்குவதற்காகச் சென்ற ஒரு தேசத்தின் கலாச்சாரத்தை ஏற்றுக்கொள்ள நாம் தயாராக இருக்கிறோமே, நித்திய நித்தியமாக நாம் வாழப்போகும் தேவனுடைய ராஜ்யத்தின் கலாச்சாரத்தை ஏற்றுக்கொள்ள எந்த அளவிற்குத் தயாராக இருக்கிறோம்?
                    </p>
                  </div>

                  <p className="font-semibold text-primary">
                    தேவன் நம்முடைய உலகத்திற்குள் பிரவேசித்த அற்புதமான நிகழ்வே கிறிஸ்துமஸ்!
                  </p>

                  <blockquote className="border-l-4 border-accent pl-6 py-2 my-8 bg-stone-50 rounded-r-lg shadow-sm italic text-lg text-stone-800">
                    &ldquo;அந்த வார்த்தை மாம்சமாகி, கிருபையினாலும் சத்தியத்தினாலும் நிறைந்தவராய், நமக்குள்ளே வாசம்பண்ணினார்.&rdquo;
                    <footer className="text-right text-sm font-bold text-accent mt-4 not-italic">— யோவான் 1:14</footer>
                  </blockquote>

                  <p>
                    இயேசு நம்முடைய உலகத்திற்கு வந்தார். நம்மோடு வாழ்ந்தார். நம்முடைய மொழியில் பேசினார். நம்முடைய பாடுகளில் பங்குகொண்டார். மனித வாழ்க்கையின் அனுபவங்களைக் கடந்து சென்றார்.
                  </p>

                  <p className="font-medium text-stone-800">
                    தம்முடைய வாழ்க்கையின் மூலமாகப் பரலோக ராஜ்யத்தின் கலாச்சாரத்தை நமக்கு வெளிப்படுத்தினார்.
                  </p>

                  <div className="bg-stone-50 border border-stone-200 rounded-xl p-6 space-y-2.5 text-stone-800">
                    <p className="m-0">உலகம் பெருமையைக் கொண்டாடியபோது, அவர் தாழ்மையை வெளிப்படுத்தினார்.</p>
                    <p className="m-0">உலகம் பழிவாங்க விரும்பியபோது, அவர் மன்னிக்கக் கற்றுக்கொடுத்தார்.</p>
                    <p className="m-0">உலகம் சேர்த்து வைப்பதை ஊக்குவித்தபோது, அவர் தாராளமாகக் கொடுப்பதை வாழ்ந்து காட்டினார்.</p>
                    <p className="m-0">உலகம் பிரிவினைகளை உருவாக்கியபோது, அவர் ஒப்புரவாக்குதலைக் கொண்டுவந்தார்.</p>
                    <p className="m-0">உலகம் பகைமையால் நிறைந்திருந்தபோது, அவர் சமாதானத்தை அருளினார்.</p>
                  </div>

                  <p>
                    இந்தக் கிறிஸ்துமஸ் நாட்களில் நம்முடைய இல்லங்களை அலங்கரிக்கலாம். பரிசுகளைப் பரிமாறிக்கொள்ளலாம். கிறிஸ்துமஸ் பாடல்களைப் பாடலாம். குடும்பமாகவும் நண்பர்களாகவும் கூடிவந்து விருந்துண்டு மகிழலாம்.
                  </p>

                  <p>
                    இந்தக் கொண்டாட்டங்களுக்கு மத்தியில் சற்று நிதானித்து, நம்மை நாமே ஒரு கேள்வி கேட்டுக்கொள்வோம்.
                  </p>

                  <p className="font-bold text-primary text-lg md:text-xl">
                    யாருடைய பிறப்பை நாம் கொண்டாடுகிறோமோ, அவருடைய கலாச்சாரத்தை நாம் ஏற்றுக்கொண்டிருக்கிறோமா?
                  </p>

                  <p>
                    ஒருவேளை, நீண்ட நாட்களாகப் பேசாமல் இருக்கும் ஒருவரைத் தொலைபேசியில் அழைக்கவும், விரிசலடைந்த உறவைச் சீர்செய்யவும், நம்மைக் காயப்படுத்திய ஒருவரை மன்னிக்கவும், தனிமையில் வாடும் ஒருவரை நம்முடைய இல்லத்திற்கு அழைக்கவும், தேவையிலிருக்கும் ஒருவருக்குத் தாராளமாக உதவவும் இந்தக் கிறிஸ்துமஸ் ஒரு நல்ல தருணமாக அமையலாம்.
                  </p>

                  <p className="font-semibold text-stone-800">
                    அவர்களுடைய கலைநிகழ்ச்சியைப் பாராட்டுவதற்காக நம் கைகளின் அசைவுகளை மாற்றிக்கொண்டோம்.<br />
                    நம் இரட்சகரைக் கனப்படுத்துவதற்காக நம் வாழ்க்கை முறையை மாற்றிக்கொள்ளத் தயாராக இருக்கிறோமா?
                  </p>

                  <div className="bg-accent/10 p-6 rounded-xl border border-accent/30 my-8 space-y-3">
                    <p className="text-base md:text-lg font-medium text-stone-800 m-0">
                      இந்த ஞாயிற்றுக்கிழமை, &ldquo;அவர் நாமம்…&rdquo; (His Name Shall Be) என்ற நம்முடைய கிறிஸ்துமஸ் செய்தித் தொடரின் நான்காவது பகுதியில், இயேசு கிறிஸ்துவை &ldquo;சமாதானப்பிரபு&rdquo; என்று தியானிக்க இருக்கிறோம்.
                    </p>
                    <p className="text-base md:text-lg font-medium text-stone-800 m-0">
                      அவருடைய சமாதானமே நம்முடைய இல்லங்களின், உறவுகளின், திருச்சபையின் கலாச்சாரமாக மாறட்டும்!
                    </p>
                    <p className="text-base md:text-lg font-bold text-primary m-0">
                      கிறிஸ்துமஸைக் கொண்டாடுவோம்!<br />
                      கிறிஸ்துவின் கலாச்சாரத்தை வாழ்ந்து காட்டுவோம்!
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-200">
                    <p className="mb-1">
                      அன்புடனும் ஜெபங்களுடனும்,
                    </p>
                    <p className="font-bold text-primary mb-1">
                      போதகர் வெஸ்லின்<br />
                      வார்த்தை சுவிசேஷத் திருச்சபை
                    </p>
                    <p className="text-sm font-bold text-accent tracking-wider">
                      கேட்போம் | வாழ்வோம் | பகிர்வோம்
                    </p>
                  </div>

                  <div className="mt-12 rounded-xl overflow-hidden shadow-md border-2 border-stone-200 aspect-video">
                    <iframe 
                      width="100%" 
                      height="100%" 
                      src="https://www.youtube.com/embed/o9uWKi4JAW4" 
                      title="YouTube video player" 
                      loading="lazy"
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                      allowFullScreen
                    ></iframe>
                  </div>

                </div>
              </div>
            </div>
          </article>
          
          <aside className="lg:w-1/3 space-y-8">
            <NewsletterForm />

            <div className="bg-white rounded-xl shadow-sm border border-stone-200 p-6">
              <h3 className="font-serif text-xl font-bold text-primary mb-6 flex items-center gap-2">
                <Leaf className="w-5 h-5 text-accent" />
                முந்தைய வெளியீடுகள்
              </h3>
              <div className="space-y-3">
                  <h4 className="font-bold text-xs text-stone-400 uppercase tracking-wider mb-2 pl-2">December 2026</h4>
                  <Link href="/pastors-desk" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 18</p>
                      <p className="text-xs text-stone-500">Dec 2026</p>
                    </div>
                  </Link>
                  <Link href="/pastors-desk/archive/december/edition-17" className="group flex items-start gap-2 p-3 rounded-md bg-stone-50 border border-stone-200 hover:border-accent hover:bg-accent/5 transition-colors">
                    <ChevronRight className="w-4 h-4 text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-900 font-bold group-hover:text-primary transition-colors">Edition 17</p>
                      <p className="text-xs text-stone-500">Dec 2026</p>
                    </div>
                  </Link>

                  <h4 className="font-bold text-xs text-stone-400 uppercase tracking-wider mt-6 mb-2 pl-2 border-t border-stone-100 pt-4">November 2026</h4>
                  <Link href="/pastors-desk/archive/november/edition-16" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 16</p>
                      <p className="text-xs text-stone-500">Nov 2026</p>
                    </div>
                  </Link>

                  <h4 className="font-bold text-xs text-stone-400 uppercase tracking-wider mt-6 mb-2 pl-2 border-t border-stone-100 pt-4">October 2026</h4>
                  <Link href="/pastors-desk/archive/october/edition-15" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 15</p>
                      <p className="text-xs text-stone-500">Oct 2026</p>
                    </div>
                  </Link>
                  <Link href="/pastors-desk/archive/october/edition-14" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 14</p>
                      <p className="text-xs text-stone-500">Oct 2026</p>
                    </div>
                  </Link>
                  <Link href="/pastors-desk/archive/october/edition-13" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 13</p>
                      <p className="text-xs text-stone-500">Oct 2026</p>
                    </div>
                  </Link>
                  <Link href="/pastors-desk/archive/october/edition-12" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 12</p>
                      <p className="text-xs text-stone-500">Oct 2026</p>
                    </div>
                  </Link>

                  <h4 className="font-bold text-xs text-stone-400 uppercase tracking-wider mt-6 mb-2 pl-2 border-t border-stone-100 pt-4">September 2026</h4>
                  <Link href="/pastors-desk/archive/september/edition-11" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 11</p>
                      <p className="text-xs text-stone-500">Sep 2026</p>
                    </div>
                  </Link>
                  <Link href="/pastors-desk/archive/september/edition-10" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 10</p>
                      <p className="text-xs text-stone-500">Sep 2026</p>
                    </div>
                  </Link>
                  <Link href="/pastors-desk/archive/september/edition-9" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 9</p>
                      <p className="text-xs text-stone-500">Sep 2026</p>
                    </div>
                  </Link>
                  <Link href="/pastors-desk/archive/september/edition-8" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 8</p>
                      <p className="text-xs text-stone-500">Sep 2026</p>
                    </div>
                  </Link>

                  <h4 className="font-bold text-xs text-stone-400 uppercase tracking-wider mt-6 mb-2 pl-2 border-t border-stone-100 pt-4">August 2026</h4>
                  <Link href="/pastors-desk/archive/august/edition-7" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 7</p>
                      <p className="text-xs text-stone-500">Aug 2026</p>
                    </div>
                  </Link>
                </div>
              </div>

          </aside>
          
        </div>
      </section>
    </main>
  );
}
