import React from "react";
import { Calendar as CalendarIcon, FileText, ChevronRight, Leaf } from "lucide-react";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  locale: "en",
  title: "VEC-NL 2026-12 Edition 18 - From the Pastor's Desk",
  description: "When the Guns Fall Silent — “Therefore being justified by faith, we have peace with God through our Lord Jesus Christ.” — Romans 5:1, KJV",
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
              From the Pastor&apos;s Desk
            </span>
            <span className="h-px w-8 bg-accent/30"></span>
          </div>
          <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl font-black mb-4 leading-tight">
            When the Guns Fall Silent
          </h1>
          <p className="text-xl md:text-2xl text-accent font-serif italic mb-8 max-w-2xl mx-auto">
            He is Immanuel, God with us — Matthew 1:23
          </p>
          <div className="flex items-center justify-center gap-4 text-sm font-medium text-stone-300">
            <span className="bg-white/10 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">VEC-NL • Edition #018</span>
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
                  <span>From the Pastor&apos;s Desk · VEC-NL · Edition #018 · December 2026</span>
                </div>
                
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 mb-6 relative z-10 flex items-center gap-2">
                  When the Guns Fall Silent
                </h2>
                
                <div className="prose prose-stone max-w-none text-stone-700 space-y-6 leading-relaxed text-base md:text-lg relative z-10 font-serif">

                  <div className="my-6 rounded-xl overflow-hidden shadow-md border-2 border-stone-200">
                    <img
                      src="/edition-18-ceasefire.jpg"
                      alt="When the Guns Fall Silent — Mother and child looking at a lit Christmas tree beneath protective netting"
                      width={1672}
                      height={941}
                      fetchPriority="high"
                      decoding="async"
                      className="w-full h-auto object-cover max-h-[500px]"
                    />
                  </div>

                  <p>
                    On 20 December, Reuters reported that Russia and Ukraine had agreed to three 48-hour ceasefires over Christmas, New Year and Orthodox Christmas.
                    <sup>
                      <a href="#news-source" className="text-accent hover:underline font-bold ml-0.5">[1]</a>
                    </sup>
                  </p>

                  <p>
                    Imagine what two quiet nights could mean to a family living through a war. As parents watch their children sleep, I wonder how many will find themselves asking, &ldquo;What happens when the 48 hours are over?&rdquo;
                  </p>

                  <p className="font-semibold text-primary">
                    Let us pray for those families and for a just and lasting peace.
                  </p>

                  <p>
                    Last Sunday, we reflected on Jesus as the Prince of Peace. Reading this news made me wonder what we mean when we say there is peace in our homes.
                  </p>

                  <div className="bg-stone-50 border border-stone-200 rounded-xl p-6 space-y-3 text-stone-800 italic">
                    <p className="m-0">&ldquo;We hardly ever argue these days.&rdquo;</p>
                    <p className="m-0">&ldquo;That&rsquo;s wonderful! How did you work things out?&rdquo;</p>
                    <p className="m-0 font-semibold text-primary">&ldquo;Well, we hardly ever speak!&rdquo;</p>
                  </div>

                  <p>
                    We might smile at that reply. Yet there is a sadness in knowing that two people who once told each other everything now exchange just one message a year. &ldquo;Merry Christmas.&rdquo;
                  </p>

                  <p>
                    Out in the fields near Bethlehem, what was the first piece of good news the angel gave the shepherds? A Saviour had been born for them. Then the skies filled with the praises of the heavenly host proclaiming peace on earth (Luke 2:8–14).
                  </p>

                  <p>
                    Paul tells us that while we were still His enemies, God reconciled us to Himself through the death of His Son (Romans 5:10). The child laid in the manger died on the cross for our sins and rose again. He is Immanuel, God with us (Matthew 1:23).
                  </p>

                  <blockquote className="border-l-4 border-accent pl-6 py-3 my-8 bg-stone-50 rounded-r-lg shadow-sm font-bold text-lg text-primary">
                    &ldquo;Therefore being justified by faith, we have peace with God through our Lord Jesus Christ.&rdquo;
                    <footer className="text-right text-sm font-bold text-accent mt-3 not-italic">— Romans 5:1, KJV</footer>
                  </blockquote>

                  <p>
                    Dear Vaarthai family, when we send our usual Christmas greeting this year, perhaps there are a few words we could add.
                  </p>

                  <div className="bg-stone-100 p-5 rounded-lg border-l-4 border-primary my-6">
                    <p className="text-base md:text-lg font-semibold text-primary m-0 italic">
                      &ldquo;I was wrong to speak to you like that in front of everyone. I&rsquo;m sorry. Whenever you feel ready to talk, I&rsquo;d like to listen.&rdquo;
                    </p>
                  </div>

                  <p>
                    A reply may take a while. Trust may take longer. Giving someone that time is also an act of love. Where contact would be unsafe, we can keep the boundaries we need and seek support from someone we trust.
                  </p>

                  <div className="bg-stone-100 p-6 rounded-xl border-l-4 border-primary my-8 space-y-2">
                    <h3 className="text-base font-bold uppercase tracking-wider text-primary m-0">
                      Reflection
                    </h3>
                    <p className="text-lg font-semibold text-stone-800 m-0">
                      Is there someone I send a Christmas greeting to every year who is still waiting for an apology from me?
                    </p>
                  </div>

                  <div className="bg-accent/10 p-6 rounded-xl border border-accent/30 my-8 space-y-2">
                    <h3 className="text-base font-bold uppercase tracking-wider text-primary m-0">
                      Prayer
                    </h3>
                    <p className="text-base md:text-lg text-stone-800 m-0 leading-relaxed">
                      Loving Father, thank You for drawing us back to Yourself through Your Son while we were still far from You. Protect families living through war and bring justice and lasting peace to their lands. Give us the humility to admit when we are wrong and the patience to listen to those we have hurt. May Your peace rule in our homes. In Jesus&rsquo; name, Amen.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-stone-200">
                    <p className="font-bold text-primary mb-1">
                      Ps. Weslyn | Vaarthai Evangelical Church
                    </p>
                    <p className="text-sm font-bold text-accent tracking-wider">
                      To hear the Word | To live the Word | To carry the Word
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
                Previous Editions
              </h3>
              <div className="space-y-3">
                  <h4 className="font-bold text-xs text-stone-400 uppercase tracking-wider mb-2 pl-2">December 2026</h4>
                  <Link href="/en/pastors-desk" className="group flex items-start gap-2 p-3 rounded-md bg-stone-50 border border-stone-200 hover:border-accent hover:bg-accent/5 transition-colors">
                    <ChevronRight className="w-4 h-4 text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-900 font-bold group-hover:text-primary transition-colors">Edition 18</p>
                      <p className="text-xs text-stone-500">Dec 2026</p>
                    </div>
                  </Link>
                  <Link href="/en/pastors-desk/archive/december/edition-17" className="group flex items-start gap-2 p-3 rounded-md hover:bg-stone-50 transition-colors">
                    <ChevronRight className="w-4 h-4 text-stone-400 group-hover:text-accent mt-0.5 shrink-0 transition-colors" />
                    <div>
                      <p className="text-sm font-medium text-stone-700 group-hover:text-primary transition-colors">Edition 17</p>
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
