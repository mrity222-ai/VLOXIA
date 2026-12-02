"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const FOOTER_SECTIONS = [
  {
    title: "WHO WE ARE",
    links: [
      { label: "About TATA EZ Power", href: "/about" },
      { label: "TATA Legacy", href: "/our-legacy" },
      { label: "TATA Story", href: "/our-story" },
      { label: "TATA Vision", href: "/our-vision" },
      { label: "TATA Approach", href: "/approach" },
    ],
  },
  {
    title: "SOLUTIONS",
    links: [
      { label: "EV Charging Infrastructure", href: "/solutions/ev-charging" },
      { label: "Tata Power EV Chargers", href: "/ev-chargers" },
      { label: "BPE Power Products", href: "/bpe-products" },
      { label: "BESS Storage Products", href: "/bess-products" },
      { label: "Solar Energy & Rooftops", href: "/solutions/solar-energy" },
      { label: "Battery Energy Storage (BESS)", href: "/solutions/energy-storage" },
      { label: "Power & Hybrid Inverters", href: "/solutions/power-solutions" },
    ],
  },
  {
    title: "CALCULATORS & TOOLS",
    links: [
      { label: "Solar Savings Calculator", href: "/solar-savings-calculator" },
      { label: "Solar ROI Calculator", href: "/solar-roi-calculator" },
      { label: "Carbon Footprint Calculator", href: "/carbon-footprint-calculator" },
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
      { label: "Download Brochure", href: "/TP Charger Catalogue by VLOXIA.pdf" },
      { label: "Admin Portal", href: "/admin/login" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#020B12] text-white font-sans border-t border-[#092030] select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-16 lg:py-20">
        
        {/* 5 Column Layout matching Image 15 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-8 items-start">
          
          {/* Left Column: Brand Emblem & Tagline */}
          <div className="lg:col-span-3 flex flex-col items-start pr-0 lg:pr-4">
            <div className="flex items-center gap-3 sm:gap-4 md:gap-5 mb-5 sm:mb-6">
              <Link href="/" className="inline-block group">
                <Image
                  src="/vloxia-logo.png"
                  alt="VLOXIA Systems LLP"
                  width={240}
                  height={64}
                  className="h-9 sm:h-12 lg:h-14 w-auto object-contain brightness-0 invert transition-transform duration-300 group-hover:scale-105"
                />
              </Link>
              <span className="h-7 sm:h-10 lg:h-11 w-[1.5px] bg-slate-700/80" />
              <div className="relative h-9 sm:h-11 lg:h-12 w-auto flex items-center bg-white px-2 py-1 sm:px-2.5 sm:py-1 rounded-xs">
                <Image
                  src="/logos/tata-power-ez-charge.png"
                  alt="Tata Power EZ Charge"
                  width={234}
                  height={106}
                  className="h-7 sm:h-9 lg:h-10 w-auto object-contain"
                />
              </div>
            </div>

            <p className="text-slate-400 text-xs sm:text-sm font-medium tracking-tight leading-relaxed max-w-xs mb-5 sm:mb-6">
              VLOXIA Systems LLP delivers technology-led clean energy &amp; EV infrastructure across India.
            </p>

            <span className="text-[10px] sm:text-[11px] font-bold tracking-widest text-[#00F2C2] uppercase">
              Technology That Powers Tomorrow
            </span>
          </div>

          {/* Right Columns: 5 Navigation Columns */}
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-6">
            {FOOTER_SECTIONS.map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-3 sm:mb-5">
                  {col.title}
                </h4>
                <ul className="space-y-2 sm:space-y-2.5 text-[11px] sm:text-xs text-slate-300">
                  {col.links.map((link) => {
                    const isPdf = link.href.endsWith(".pdf");
                    return (
                      <li key={link.label}>
                        {isPdf ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            download="TP Charger Catalogue by VLOXIA.pdf"
                            className="hover:text-[#00F2C2] transition-colors leading-relaxed flex items-center gap-1.5"
                          >
                            <span>{link.label}</span>
                            <span className="text-[9px] bg-[#00F2C2]/20 border border-[#00F2C2]/40 text-[#00F2C2] px-1 py-0.2 rounded-xs font-bold">PDF</span>
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="hover:text-[#00F2C2] transition-colors leading-relaxed block"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] sm:text-xs text-slate-500 text-center sm:text-left">
          <p>
            © {new Date().getFullYear()} VLOXIA Systems LLP. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-6 text-slate-400">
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
