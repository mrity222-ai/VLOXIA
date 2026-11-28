"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Shield } from "lucide-react";

const QUICK_LINKS = [
  { label: "EV Curious zone", href: "/solutions/ev-charging", isExternal: false },
  { label: "EV Chargers Catalogue", href: "/ev-chargers", isExternal: false },
  { label: "Enquire Now", href: "/contact", isExternal: false },
  { label: "Order EZ CHARGE card now", href: "/shop", isExternal: false },
  {
    label: "Find EZ CHARGE point near you",
    href: "https://ezcharge.tatapower.com/evselfcare/#/home",
    isExternal: true,
  },
  { label: "Channel partner locator", href: "/partners", isExternal: false },
  {
    label: "Download Charger Catalogue",
    href: "/TP Charger Catalogue by VLOXIA.pdf",
    isExternal: true,
    isDownload: true,
  },
];

const BADGES = [
  {
    id: 1,
    title: "1200 + bus charging points and counting",
  },
  {
    id: 2,
    title: "We have the largest EV charging network in India",
  },
  {
    id: 3,
    title: "6,700+ Public Fast Charging Stations Nationwide",
  },
  {
    id: 4,
    title: "99.8% Certified Charger Uptime & 24/7 Cloud NOC",
  },
];

export default function QuickLinksBadgeSection() {
  const [badgeIndex, setBadgeIndex] = useState(0);

  const handleNext = () => {
    setBadgeIndex((prev) => (prev + 1) % BADGES.length);
  };

  const handlePrev = () => {
    setBadgeIndex((prev) => (prev === 0 ? BADGES.length - 1 : prev - 1));
  };

  // Display 2 items at a time
  const currentBadges = [
    BADGES[badgeIndex % BADGES.length],
    BADGES[(badgeIndex + 1) % BADGES.length],
  ];

  return (
    <section className="bg-[#031720] text-white py-10 border-t border-b border-[#072d3e]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Quick Links */}
          <div className="lg:col-span-7 lg:pr-10 lg:border-r border-[#00d4ff]/30">
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-6">
              Quick Links
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              <div>
                <Link
                  href={QUICK_LINKS[0].href}
                  className="flex items-center justify-between text-slate-200 hover:text-[#00F2C2] text-sm font-medium py-1.5 transition-colors group"
                >
                  <span>{QUICK_LINKS[0].label}</span>
                  <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={QUICK_LINKS[2].href}
                  className="flex items-center justify-between text-slate-200 hover:text-[#00F2C2] text-sm font-medium py-1.5 transition-colors group"
                >
                  <span>{QUICK_LINKS[2].label}</span>
                  <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href={QUICK_LINKS[4].href}
                  className="flex items-center justify-between text-slate-200 hover:text-[#00F2C2] text-sm font-medium py-1.5 transition-colors group"
                >
                  <span>{QUICK_LINKS[4].label}</span>
                  <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              <div>
                <Link
                  href={QUICK_LINKS[1].href}
                  className="flex items-center justify-between text-slate-200 hover:text-[#00F2C2] text-sm font-medium py-1.5 transition-colors group"
                >
                  <span>{QUICK_LINKS[1].label}</span>
                  <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
                </Link>
                {QUICK_LINKS[3].isExternal ? (
                  <a
                    href={QUICK_LINKS[3].href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-slate-200 hover:text-[#00F2C2] text-sm font-medium py-1.5 transition-colors group"
                  >
                    <span>{QUICK_LINKS[3].label}</span>
                    <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
                  </a>
                ) : (
                  <Link
                    href={QUICK_LINKS[3].href}
                    className="flex items-center justify-between text-slate-200 hover:text-[#00F2C2] text-sm font-medium py-1.5 transition-colors group"
                  >
                    <span>{QUICK_LINKS[3].label}</span>
                    <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
                  </Link>
                )}
                <a
                  href={QUICK_LINKS[5].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="TP Charger Catalogue by VLOXIA.pdf"
                  className="flex items-center justify-between text-[#00F2C2] hover:underline text-sm font-semibold py-1.5 transition-colors group"
                >
                  <span className="flex items-center gap-1.5">
                    <span>{QUICK_LINKS[5].label}</span>
                    <span className="text-[10px] bg-[#00F2C2]/20 border border-[#00F2C2]/50 text-[#00F2C2] px-1.5 py-0.5 rounded-xs font-bold">PDF</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Badge of Honor */}
          <div className="lg:col-span-5 lg:pl-4 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-lg sm:text-xl font-medium text-white tracking-tight">
                Tata Badge of honor
              </h4>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-8 h-8 rounded border border-[#00d4ff]/40 flex items-center justify-center hover:bg-[#00d4ff]/10 text-[#00F2C2] transition-colors"
                  aria-label="Previous badge"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-8 h-8 rounded border border-[#00d4ff]/40 flex items-center justify-center hover:bg-[#00d4ff]/10 text-[#00F2C2] transition-colors"
                  aria-label="Next badge"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {currentBadges.map((badge) => (
                <div
                  key={badge.id}
                  className="bg-[#021822] border border-[#00d4ff]/30 p-5 rounded-xs flex flex-col justify-between min-h-[120px]"
                >
                  <Shield className="w-6 h-6 text-[#00F2C2] stroke-[1.5]" />
                  <p className="text-white text-sm font-medium leading-snug mt-3">
                    {badge.title}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
