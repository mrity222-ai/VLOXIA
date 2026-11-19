"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const FOOTER_SECTIONS = [
  {
    title: "WHO WE ARE",
    links: [
      { label: "About Us", href: "/about" },
      { label: "TATA Legacy", href: "/our-legacy" },
      { label: "TATA Story", href: "/our-story" },
      { label: "TATA Vision", href: "/our-vision" },
      { label: "Our Approach", href: "/approach" },
    ],
  },
  {
    title: "SOLUTIONS",
    links: [
      { label: "EV Charging Infrastructure", href: "/solutions/ev-charging" },
      { label: "Solar Energy & Rooftops", href: "/solutions/solar-energy" },
      { label: "Battery Energy Storage (BESS)", href: "/solutions/energy-storage" },
      { label: "Power & Hybrid Inverters", href: "/solutions/power-solutions" },
    ],
  },
  {
    title: "PLATFORM & NETWORK",
    links: [
      { label: "Industries Served", href: "/industries" },
      { label: "Hardware Marketplace", href: "/shop" },
      { label: "Channel Partners", href: "/partners" },
      { label: "Blogs & Stories", href: "/blogs" },
    ],
  },
  {
    title: "SUPPORT & ACCESS",
    links: [
      { label: "Contact & Enquiries", href: "/contact" },
      { label: "Admin Portal", href: "/admin/login" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#020B12] text-white font-sans border-t border-[#092030] select-none">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 sm:py-20">
        
        {/* 5 Column Layout matching Image 15 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* Left Column: Brand Emblem & Tagline */}
          <div className="lg:col-span-3 flex flex-col items-start pr-4">
            <div className="flex items-center gap-3 sm:gap-4 mb-4">
              <Link href="/" className="inline-block group">
                <Image
                  src="/vloxia-logo.png"
                  alt="VLOXIA Systems LLP"
                  width={160}
                  height={44}
                  className="h-8 sm:h-10 w-auto object-contain brightness-0 invert transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
              <span className="h-6 sm:h-7 w-[1px] bg-slate-700/80" />
              <div className="relative h-7 sm:h-9 w-auto flex items-center">
                <Image
                  src="/logos/tata-power-white.png"
                  alt="Tata Power"
                  width={55}
                  height={35}
                  className="h-6 sm:h-8 w-auto object-contain"
                />
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm font-medium tracking-tight leading-relaxed max-w-xs mb-6">
              VLOXIA Systems LLP delivers technology-led clean energy &amp; EV infrastructure across India.
            </p>

            <span className="text-[11px] font-bold tracking-widest text-[#00F2C2] uppercase">
              Technology That Powers Tomorrow
            </span>
          </div>

          {/* Right Columns: 4 Navigation Columns */}
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {FOOTER_SECTIONS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-5">
                  {col.title}
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="hover:text-[#00F2C2] transition-colors leading-relaxed block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} VLOXIA Systems LLP. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6 text-slate-400">
            <Link href="/privacy" className="hover:text-[#00F2C2] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#00F2C2] transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-[#00F2C2] transition-colors">
              Cookie Preferences
            </Link>
            <Link href="/copyright" className="hover:text-[#00F2C2] transition-colors">
              Copyright Notice
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
