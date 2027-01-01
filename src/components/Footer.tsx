"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { FacebookIcon, YoutubeIcon, TiktokIcon, InstagramIcon, LinkedinIcon } from "@/components/SocialIcons";
import { churchConfig } from "@/data/config";
import { trackSecondaryEvent } from "@/lib/analytics";

export const Footer: React.FC = () => {
  const pathname = usePathname();
  const isEnglish = pathname === "/en" || pathname?.startsWith("/en/");
  const basePrefix = isEnglish ? "/en" : "";
  const [currentYear, setCurrentYear] = useState(2027);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const socialIcons = {
    facebook: <FacebookIcon className="w-5 h-5" />,
    instagram: <InstagramIcon className="w-5 h-5" />,
    youtube: <YoutubeIcon className="w-5 h-5" />,
    tiktok: <TiktokIcon className="w-5 h-5" />,
    linkedin: <LinkedinIcon className="w-5 h-5" />,
  };

  return (
    <footer 
      className="relative text-[#ECE9E4] border-t border-[#1E293B] bg-[#0F172A] overflow-hidden" 
      aria-labelledby="footer-heading"
    >
      <img 
        src="/footer-bg.jpg" 
        alt="" 
        width={1024} 
        height={576} 
        loading="lazy" 
        decoding="async" 
        className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none" 
      />
      {/* Dark overlay to ensure text readability but allow image to show */}
      <div className="absolute inset-0 bg-[#0F172A]/70 mix-blend-multiply"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/90 via-[#0F172A]/60 to-transparent"></div>
      
      <div className="relative z-10">
        <h2 id="footer-heading" className="sr-only">Footer</h2>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Brand & Bio */}
          <div className="space-y-4">
            <Link href={isEnglish ? "/en" : "/"} className="flex items-center gap-2">
              <div className="w-9 h-9 rounded bg-white flex items-center justify-center overflow-hidden shrink-0 shadow-sm p-0.5">
                <img 
                  src="/logo.png" 
                  alt={`${churchConfig.name} logo`} 
                  width={36}
                  height={36}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-serif font-bold text-lg text-white leading-tight">
                {churchConfig.name}
              </span>
            </Link>
            <p className="text-sm text-stone-300 leading-relaxed">
              Vaarthai Evangelical Church Inc is a welcoming Tamil Church in Brisbane centered on the Gospel, seeking to love God, serve families across Brisbane, Springfield, Ipswich &amp; Logan, and make disciples of Jesus Christ.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              {Object.entries(churchConfig.socials).map(([key, url]) => {
                const icon = socialIcons[key as keyof typeof socialIcons];
                if (!url || !icon) return null;
                return (
                  <a 
                    key={key} 
                    href={url}
                    className="p-2 rounded bg-[#1E293B] text-stone-300 hover:text-white hover:bg-accent transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow us on ${key}`}
                  >
                    {icon}
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Sunday Services & Hours */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-bold text-accent uppercase tracking-wider">
              Services & Hours
            </h3>
            <div className="space-y-3 text-sm text-stone-300">
              {churchConfig.services.map((service, index) => (
                <div key={index} className="space-y-1">
                  <span className="font-semibold text-white block">{service.day} Services:</span>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-accent shrink-0" />
                    <span>{service.times.join(" & ")}</span>
                  </div>
                  <div className="flex items-start gap-2 pt-1.5">
                    <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                    <span className="text-stone-300">
                      {churchConfig.contact.address.street}<br />
                      {churchConfig.contact.address.city}, {churchConfig.contact.address.state} {churchConfig.contact.address.zip}
                    </span>
                  </div>
                </div>
              ))}
              <div className="pt-2 border-t border-[#1E293B] space-y-1">
                <span className="font-semibold text-white block">Office Hours:</span>
                <span>{churchConfig.contact.officeHours}</span>
              </div>
            </div>
          </div>

          {/* Column 3: Contact Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-bold text-accent uppercase tracking-wider">
              Contact Info
            </h3>
            <div className="space-y-3 text-sm text-stone-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white">Mailing Address</strong><br />
                  <span className="text-stone-300">
                    {churchConfig.contact.officeAddress.poBox}<br />
                    {churchConfig.contact.officeAddress.city} {churchConfig.contact.officeAddress.state} {churchConfig.contact.officeAddress.zip}
                  </span>
                </div>
              </div>
              <a 
                href={`tel:${churchConfig.contact.phone.replace(/[^0-9]/g, "")}`}
                onClick={() =>
                  trackSecondaryEvent("phone_contact_click", {
                    placement: "footer",
                    language: isEnglish ? "en" : "ta",
                  })
                }
                className="flex items-center gap-2 group hover:text-white"
              >
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <span>{churchConfig.contact.phone}</span>
              </a>
              <a 
                href={`mailto:${churchConfig.contact.email}`}
                className="flex items-center gap-2 group hover:text-white truncate"
              >
                <Mail className="w-4 h-4 text-accent shrink-0" />
                <span>{churchConfig.contact.email}</span>
              </a>
            </div>
          </div>

          {/* Column 4: Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-base font-bold text-accent uppercase tracking-wider">
              Quick Links
            </h3>
            <nav className="grid grid-cols-2 gap-2 text-sm" aria-label="Footer Navigation">
              <Link href={isEnglish ? "/en" : "/"} className="text-stone-300 hover:text-white transition-colors">Home</Link>
              <Link href={`${basePrefix}/about`} className="text-stone-300 hover:text-white transition-colors">About</Link>
              <Link href={`${basePrefix}/ministries`} className="text-stone-300 hover:text-white transition-colors">Ministries</Link>
              <Link href={`${basePrefix}/sermons`} className="text-stone-300 hover:text-white transition-colors">Sermons</Link>
              <Link href={`${basePrefix}/events`} className="text-stone-300 hover:text-white transition-colors">Events</Link>
              <Link href={`${basePrefix}/gallery`} className="text-stone-300 hover:text-white transition-colors">Photos</Link>
              <Link href={`${basePrefix}/give`} className="text-stone-300 hover:text-white transition-colors">Give</Link>
              <Link href={`${basePrefix}/plan-your-visit`} className="text-stone-300 hover:text-white transition-colors text-accent hover:text-accent-light font-bold">Visit</Link>
              <Link href={`${basePrefix}/contact`} className="text-stone-300 hover:text-white transition-colors">Contact</Link>
            </nav>
          </div>

          {/* Appointment Note (spanning cols 2, 3, 4 on desktop) */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 lg:col-start-2 mt-2">
            <div className="p-4 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-center">
              <p className="text-sm md:text-base text-accent-light font-medium leading-relaxed m-0">
                {churchConfig.contact.officeAddress.note}
              </p>
            </div>
          </div>

        </div>

        {/* Registration Details */}
        <div className="border-t border-[#1E293B] mt-12 pt-8 text-center text-xs text-stone-400 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold text-emerald-300 bg-emerald-900/40 border border-emerald-500/30 select-none tracking-wide">
            <svg className="w-3.5 h-3.5 text-emerald-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            ACNC Registered Charity
          </div>
          <p className="max-w-4xl mx-auto leading-relaxed">
            Vaarthai Evangelical Church Inc is an association incorporated in Queensland (registration no. IA58572) and a charity registered with the Australian Charities and Not-for-profits Commission (ACNC). ABN 32 327 903 035.
          </p>
        </div>

        {/* Divider & Copyright */}
        <div className="border-t border-[#1E293B] mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <p>© <span suppressHydrationWarning>{currentYear}</span> {churchConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href={`${basePrefix}/privacy`} className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href={`${basePrefix}/terms`} className="hover:text-white transition-colors">Terms of Use</Link>
            <Link href={`${basePrefix}/accessibility`} className="hover:text-white transition-colors">Accessibility Statement</Link>
          </div>
        </div>

      </div>
      </div>
    </footer>
  );
};
