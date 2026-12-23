import React from "react";
import { Calendar as CalendarIcon, FileText, ChevronRight, Leaf } from "lucide-react";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  locale: "ta",
  title: "VEC-NL 2026-12 Edition 18 - போதகர் மேசையிலிருந்து",
  description: "ஆயுதங்கள் மௌனமாகும் போது — விசுவாசத்தினாலே நீதிமான்களாக்கப்பட்ட நாம், நம்முடைய கர்த்தராகிய இயேசு கிறிஸ்துவின் மூலமாய் தேவனோடு சமாதானம் பெற்றிருக்கிறோம் (ரோமர் 5:1).",
  path: "/pastors-desk",
  image: "/edition-18-ceasefire.jpg",
});

export default function PastorsDeskPage() {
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
            ஆயுதங்கள் மௌனமாகும் போது
          </h1>
          <p className="text-xl md:text-2xl text-accent font-serif italic mb-8 max-w-2xl mx-auto">
            அவரே இம்மானுவேல், நம்மோடிருக்கிற தேவன் — மத்தேயு 1:23
          </p>
          <div className="flex items-center justify-center gap-4 text-sm font-medium text-stone-300">
            <span className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">VEC-NL • Edition #018</span>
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
                  <span>VEC-NL 2026-12 · Edition 18</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-6 relative z-10 flex items-center gap-2">
                  ஆயுதங்கள் மௌனமாகும் போது
                </h2>
                
                <div className="prose prose-stone max-w-none text-stone-700 space-y-6 leading-relaxed text-base md:text-lg relative z-10 font-serif">

                  <div className="my-6 rounded-xl overflow-hidden shadow-md border-2 border-stone-200">
                    <img
                      src="/edition-18-ceasefire.jpg"
                      alt="ஆயுதங்கள் மௌனமாகும் போது — When the Guns Fall Silent"
                      width={1672}
                      height={941}
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-auto object-cover max-h-[500px]"
                    />
                  </div>

                  <p>
                    கிறிஸ்துமஸ், புத்தாண்டு, ஆர்த்தடாக்ஸ் திருச்சபையினர் கொண்டாடும் கிறிஸ்துமஸ் ஆகிய மூன்று தருணங்களிலும் தலா 48 மணி நேரம் போரை நிறுத்திவைக்க ரஷ்யாவும் உக்ரைனும் ஒப்புக்கொண்டுள்ளதாக டிசம்பர் 20 அன்று ராய்ட்டர்ஸ் செய்தி வெளியிட்டது.
                    <sup>
                      <a href="#news-source" className="text-accent hover:underline font-bold ml-0.5">[1]</a>
                    </sup>
                  </p>

                  <p>
                    போருக்கு நடுவே வாழும் ஒரு குடும்பத்திற்கு அந்த இரண்டு நாட்கள் எவ்வளவு அருமையானவை! பிள்ளைகள் இரவில் நிம்மதியாகத் தூங்குவதைப் பார்க்கும் பெற்றோரின் மனதில் ஒரு கேள்வியும் எழக்கூடும். அந்த 48 மணி நேரம் முடிந்த பிறகு என்ன ஆகும்?
                  </p>

                  <p className="font-semibold text-primary">
                    அந்தக் குடும்பங்களுக்காகவும், அங்கே நீதி நிலைத்து, சமாதானம் நீடிக்கவும் நாம் ஜெபிப்போம்.
                  </p>

                  <p>
                    கடந்த ஞாயிறன்று இயேசுவைச் சமாதானப் பிரபுவாகத் தியானித்தோம். இந்தச் செய்தியை வாசித்தபோது, நம் வீடுகளில் நாம் சமாதானம் என்று எதைச் சொல்கிறோம் என யோசித்தேன்.
                  </p>

                  <div className="bg-stone-50 border border-stone-200 rounded-xl p-6 space-y-3 text-stone-800 italic">
                    <p className="m-0">&ldquo;இப்போதெல்லாம் எங்களுக்குள் சண்டையே வருவதில்லை.&rdquo;</p>
                    <p className="m-0">&ldquo;அப்படியா? ரொம்பச் சந்தோஷம்! எப்படிச் சரியானது?&rdquo;</p>
                    <p className="m-0 font-semibold text-primary">&ldquo;நாங்கள்தான் இப்போது பேசிக்கொள்வதே இல்லையே!&rdquo;</p>
                  </div>

                  <p>
                    இந்தப் பதில் நமக்குச் சிரிப்பை வரவழைக்கலாம். ஆனால் ஒருகாலத்தில் மனம் விட்டுப் பேசிய இருவருக்கிடையே இப்போது கிறிஸ்துமஸ் வாழ்த்துச் செய்தி மட்டுமே பரிமாறிக்கொள்ளப்படுகிறது என்றால், அந்த மௌனத்திற்குப் பின்னால் எவ்வளவு வேதனை இருக்கும்!
                  </p>

                  <p>
                    பெத்லெகேமுக்கு அருகே மேய்ப்பர்களுக்குத் தேவதூதன் முதலில் அறிவித்த நற்செய்தி என்ன? அவர்களுக்காக இரட்சகர் பிறந்திருக்கிறார் என்பதே. அதைத் தொடர்ந்துதான் பரமசேனையின் திரள் பூமியிலே சமாதானத்தைப் பற்றிப் பாடினார்கள் (லூக்கா 2:8–14).
                  </p>

                  <p>
                    நாம் தேவனுக்குச் சத்துருக்களாயிருந்தபோதே, அவருடைய குமாரனின் மரணத்தின் மூலம் அவர் நம்மைத் தம்மோடு ஒப்புரவாக்கினார் (ரோமர் 5:10). தொட்டிலில் கிடத்தப்பட்ட இயேசு நம் பாவங்களுக்காகச் சிலுவையில் மரித்து உயிர்த்தெழுந்தார். அவரே இம்மானுவேல், நம்மோடிருக்கிற தேவன் (மத்தேயு 1:23).
                  </p>

                  <blockquote className="border-l-4 border-accent pl-6 py-3 my-8 bg-stone-50 rounded-r-lg shadow-sm font-bold text-lg text-primary">
                    விசுவாசத்தினாலே நீதிமான்களாக்கப்பட்ட நாம், நம்முடைய கர்த்தராகிய இயேசு கிறிஸ்துவின் மூலமாய் தேவனோடு சமாதானம் பெற்றிருக்கிறோம் (ரோமர் 5:1).
                  </blockquote>

                  <p>
                    அன்பான வார்த்தை சபைக் குடும்பமே, இந்தக் கிறிஸ்துமஸ் நாளில் வழக்கம்போல் வாழ்த்துச் செய்தியை அனுப்பும்போது, அதோடு இன்னும் சில வார்த்தைகளைச் சேர்த்து எழுதலாமே!
                  </p>

                  <div className="bg-stone-100 p-5 rounded-lg border-l-4 border-primary my-6">
                    <p className="text-base md:text-lg font-semibold text-primary m-0 italic">
                      &ldquo;அன்று எல்லாருக்கும் முன்னால் உன்னை அப்படிப் பேசியது என் தவறு. என்னை மன்னித்துவிடு. உனக்கு எப்போது பேச விருப்பமோ, அப்போது நீ சொல்வதைக் கேட்க விரும்புகிறேன்.&rdquo;
                    </p>
                  </div>

                  <p>
                    பதில் வரத் தாமதமாகலாம். நம்பிக்கை மீண்டும் துளிர்க்கக் காலம் தேவைப்படலாம். மற்றவருக்கு அந்த அவகாசத்தைக் கொடுப்பதும் அன்புதான். நேரடியாகத் தொடர்புகொள்வது பாதுகாப்பாக இல்லையென்றால், தேவையான எல்லைகளைக் காத்துக்கொண்டு, நம்பிக்கைக்குரிய ஒருவரின் உதவியை நாடலாம்.
                  </p>

                  <div className="bg-stone-100 p-6 rounded-xl border-l-4 border-primary my-8 space-y-2">
                    <h3 className="text-base font-bold uppercase tracking-wider text-primary m-0">
                      சிந்தனைக்கு
                    </h3>
                    <p className="text-lg font-semibold text-stone-800 m-0">
                      ஒருவரிடம் நான் மன்னிப்புக் கேட்க வேண்டிய இடத்தில், ஒவ்வோர் ஆண்டும் கிறிஸ்துமஸ் வாழ்த்தை மட்டும் அனுப்பிக்கொண்டிருக்கிறேனா?
                    </p>
                  </div>

                  <div className="bg-accent/10 p-6 rounded-xl border border-accent/30 my-8 space-y-2">
                    <h3 className="text-base font-bold uppercase tracking-wider text-primary m-0">
                      ஜெபம்
                    </h3>
                    <p className="text-base md:text-lg text-stone-800 m-0 leading-relaxed">
                      அன்புள்ள பிதாவே, நாங்கள் உம்மைவிட்டுத் தூரமாயிருந்தபோதே உமது குமாரன் மூலமாக எங்களை உம்மோடு ஒப்புரவாக்கினதற்காக நன்றி. போரின் நடுவே வாழும் குடும்பங்களைக் காத்தருளும். அவர்கள் தேசங்களில் நீதியும் சமாதானமும் நிலைக்கச் செய்யும். எங்கள் தவறுகளை ஒப்புக்கொள்ளத் தாழ்மையையும், நாங்கள் காயப்படுத்தியவர்களின் வேதனையைக் கேட்டறியப் பொறுமையையும் தாரும். எங்கள் இல்லங்களில் உமது சமாதானம் ஆளுகை செய்வதாக. இயேசுவின் நாமத்தில் ஜெபிக்கிறோம், ஆமென்.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-200">
                    <p className="font-bold text-primary mb-1">
                      Ps. Weslyn | Vaarthai Evangelical Church
                    </p>
                    <p className="text-sm font-bold text-accent tracking-wider">
                      கேட்போம் | வாழ்வோம் | பகிர்வோம்
                    </p>
                  </div>

                  <div id="news-source" className="pt-4 border-t border-stone-200 text-sm text-stone-600 font-sans scroll-mt-24">
                    <p className="font-bold text-stone-800 mb-1">செய்தி ஆதாரம் | News source</p>
                    <p className="m-0">
                      [1] Reuters,{" "}
                      <a
                        href="https://www.reuters.com/world/americas/pope-welcomes-christmas-ceasefires-ukraine-urges-just-lasting-peace-2026-12-20/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary underline hover:text-accent transition-colors"
                      >
                        Pope welcomes Christmas ceasefires for Ukraine, urges &lsquo;just and lasting peace&rsquo;
                      </a>
                      , 20 December 2026.
                    </p>
                  </div>

                  <div className="mt-12 rounded-xl overflow-hidden shadow-md border-2 border-stone-200 aspect-video">
                    <iframe 
                      width="100%" 
                      height="100%" 
                      src="https://www.youtube.com/embed/-jtbm5AgqXk" 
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
                  <Link href="/pastors-desk" className="group flex items-start gap-2 p-3 rounded-md bg-stone-50 border border-stone-200 hover:border-accent hover:bg-accent/5 transition-colors">
                    <ChevronRight className="w-4 h-4 text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-900 font-bold group-hover:text-primary transition-colors">Edition 18</p>
                      <p className="text-xs text-stone-500">Dec 2026</p>
                    </div>
                  </Link>
                  <Link href="/pastors-desk/archive/december/edition-17" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 17</p>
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
