import React from "react";
import { Calendar as CalendarIcon, FileText, ChevronRight, Leaf } from "lucide-react";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  locale: "en",
  title: "VEC-NL 2026-12 Edition 17 - From the Pastor's Desk",
  description: "What Culture Are We Embracing This Christmas? — “The Word became flesh and made his dwelling among us.” — John 1:14 (NIV)",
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
              From the Pastor&apos;s Desk
            </span>
            <span className="h-px w-8 bg-accent/30"></span>
          </div>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-black mb-4 leading-tight">
            What Culture Are We Embracing This Christmas?
          </h1>
          <p className="text-xl md:text-2xl text-accent font-serif italic mb-8 max-w-2xl mx-auto">
            Let us celebrate Christmas by living out the culture of Christ!
          </p>
          <div className="flex items-center justify-center gap-4 text-sm font-medium text-stone-300">
            <span className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">VEC-NL • Edition #017</span>
            <span className="flex items-center gap-1"><CalendarIcon className="w-4 h-4 text-accent" /> December 2026</span>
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
                  <span>From the Pastor&apos;s Desk · VEC-NL · Edition #017 · December 2026</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-6 relative z-10 flex items-center gap-2">
                  What Culture Are We Embracing This Christmas?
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
                    Dear Vaarthai Family,
                  </p>

                  <p>
                    Last week, my family and I visited Auckland, New Zealand, for a short break. One of the highlights of our trip was attending a Māori cultural performance. We learnt so much about their rich cultural heritage, traditions and the values they hold dear.
                  </p>

                  <p>
                    One particular experience caught my attention.
                  </p>

                  <p>
                    During the performance, we were taught a different way of expressing our appreciation. Instead of applauding by clapping our hands, we were encouraged to raise both hands and gently shake them at the wrists.
                  </p>

                  <p className="font-semibold text-primary">
                    This traditional Māori hand movement is known as Wiri.
                  </p>

                  <p>
                    We gladly followed their instructions!
                  </p>

                  <p>
                    Although it was unfamiliar to us, we were willing to set aside our customary way of expressing appreciation and embrace theirs, even if it was only for a few moments.
                  </p>

                  <p>
                    As I reflected on this experience, a question came to my mind.
                  </p>

                  <div className="bg-stone-100 p-5 rounded-lg border-l-4 border-primary my-6">
                    <p className="text-lg md:text-xl font-bold text-primary m-0">
                      If we are willing to embrace the culture of a country we visit for a few days, how willing are we to embrace the culture of the Kingdom to which we belong for eternity?
                    </p>
                  </div>

                  <p className="font-semibold text-primary">
                    Christmas is the extraordinary story of God stepping into our world.
                  </p>

                  <blockquote className="border-l-4 border-accent pl-6 py-2 my-8 bg-stone-50 rounded-r-lg shadow-sm italic text-lg text-stone-800">
                    &ldquo;The Word became flesh and made his dwelling among us.&rdquo;
                    <footer className="text-right text-sm font-bold text-accent mt-4 not-italic">— John 1:14 (NIV)</footer>
                  </blockquote>

                  <p>
                    Jesus entered our world, lived among us, spoke our language, shared our struggles and experienced our humanity.
                  </p>

                  <p className="font-medium text-stone-800">
                    Through His life, He revealed to us the culture of His Kingdom.
                  </p>

                  <div className="bg-stone-50 border border-stone-200 rounded-xl p-6 space-y-2.5 text-stone-800">
                    <p className="m-0">Where the world celebrates pride, He demonstrated humility.</p>
                    <p className="m-0">Where the world seeks revenge, He taught forgiveness.</p>
                    <p className="m-0">Where the world encourages accumulation, He demonstrated generosity.</p>
                    <p className="m-0">Where the world creates divisions, He brought reconciliation.</p>
                    <p className="m-0">Where the world is filled with hostility, He offered peace.</p>
                  </div>

                  <p>
                    This Christmas, we may decorate our homes, exchange gifts, sing carols and gather around beautifully prepared tables.
                  </p>

                  <p>
                    But somewhere between the decorations and celebrations, let us pause and ask ourselves,
                  </p>

                  <p className="font-bold text-primary text-lg md:text-xl">
                    Have we embraced the culture of the One whose birth we celebrate?
                  </p>

                  <p>
                    Perhaps this Christmas is an opportunity to make that long-overdue phone call, mend a broken relationship, forgive someone who has hurt us, welcome someone who feels lonely or extend generosity to someone in need.
                  </p>

                  <p className="font-semibold text-stone-800">
                    We changed the way we moved our hands to appreciate their performance. Are we willing to change the way we live to honour our Saviour?
                  </p>

                  <div className="bg-accent/10 p-6 rounded-xl border border-accent/30 my-8 space-y-3">
                    <p className="text-base md:text-lg font-medium text-stone-800 m-0">
                      This Sunday, as we continue with Part Four of our Christmas series, <em>His Name Shall Be</em>, we will reflect on Jesus Christ, the Prince of Peace.
                    </p>
                    <p className="text-base md:text-lg font-medium text-stone-800 m-0">
                      May His peace become the culture of our homes, our relationships and our church.
                    </p>
                    <p className="text-base md:text-lg font-bold text-primary m-0">
                      Let us celebrate Christmas by living out the culture of Christ!
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-200">
                    <p className="mb-1">
                      With love and prayers,
                    </p>
                    <p className="font-bold text-primary mb-1">
                      Ps Weslyn<br />
                      Vaarthai Evangelical Church
                    </p>
                    <p className="text-sm font-bold text-accent tracking-wider">
                      Listen | Live | Share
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
                Previous Editions
              </h3>
              <div className="space-y-3">
                  <h4 className="font-bold text-xs text-stone-400 uppercase tracking-wider mb-2 pl-2">December 2026</h4>
                  <Link href="/en/pastors-desk" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 18</p>
                      <p className="text-xs text-stone-500">Dec 2026</p>
                    </div>
                  </Link>
                  <Link href="/en/pastors-desk/archive/december/edition-17" className="group flex items-start gap-2 p-3 rounded-md bg-stone-50 border border-stone-200 hover:border-accent hover:bg-accent/5 transition-colors">
                    <ChevronRight className="w-4 h-4 text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-900 font-bold group-hover:text-primary transition-colors">Edition 17</p>
                      <p className="text-xs text-stone-500">Dec 2026</p>
                    </div>
                  </Link>

                  <h4 className="font-bold text-xs text-stone-400 uppercase tracking-wider mt-6 mb-2 pl-2 border-t border-stone-100 pt-4">November 2026</h4>
                  <Link href="/en/pastors-desk/archive/november/edition-16" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 16</p>
                      <p className="text-xs text-stone-500">Nov 2026</p>
                    </div>
                  </Link>

                  <h4 className="font-bold text-xs text-stone-400 uppercase tracking-wider mt-6 mb-2 pl-2 border-t border-stone-100 pt-4">October 2026</h4>
                  <Link href="/en/pastors-desk/archive/october/edition-15" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 15</p>
                      <p className="text-xs text-stone-500">Oct 2026</p>
                    </div>
                  </Link>
                  <Link href="/en/pastors-desk/archive/october/edition-14" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 14</p>
                      <p className="text-xs text-stone-500">Oct 2026</p>
                    </div>
                  </Link>
                  <Link href="/en/pastors-desk/archive/october/edition-13" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 13</p>
                      <p className="text-xs text-stone-500">Oct 2026</p>
                    </div>
                  </Link>
                  <Link href="/en/pastors-desk/archive/october/edition-12" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 12</p>
                      <p className="text-xs text-stone-500">Oct 2026</p>
                    </div>
                  </Link>

                  <h4 className="font-bold text-xs text-stone-400 uppercase tracking-wider mt-6 mb-2 pl-2 border-t border-stone-100 pt-4">September 2026</h4>
                  <Link href="/en/pastors-desk/archive/september/edition-11" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 11</p>
                      <p className="text-xs text-stone-500">Sep 2026</p>
                    </div>
                  </Link>
                  <Link href="/en/pastors-desk/archive/september/edition-10" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 10</p>
                      <p className="text-xs text-stone-500">Sep 2026</p>
                    </div>
                  </Link>
                  <Link href="/en/pastors-desk/archive/september/edition-9" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 9</p>
                      <p className="text-xs text-stone-500">Sep 2026</p>
                    </div>
                  </Link>
                  <Link href="/en/pastors-desk/archive/september/edition-8" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 8</p>
                      <p className="text-xs text-stone-500">Sep 2026</p>
                    </div>
                  </Link>

                  <h4 className="font-bold text-xs text-stone-400 uppercase tracking-wider mt-6 mb-2 pl-2 border-t border-stone-100 pt-4">August 2026</h4>
                  <Link href="/en/pastors-desk/archive/august/edition-7" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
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
