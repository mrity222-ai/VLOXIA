"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Lightbulb } from "lucide-react";

// Custom EV Charger Icon matching the exact outline icon in the screenshot
function EvChargerIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 26"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect x="2" y="3" width="12" height="20" rx="1" />
      <rect x="5" y="6" width="6" height="5" rx="0.5" />
      <line x1="5" y1="14" x2="9" y2="14" />
      {/* Side cord and gun */}
      <path d="M14 9 H18 C19.5 9 20.5 10 20.5 12 V18" />
      <path d="M19 18 H22 V22 H19 Z" />
    </svg>
  );
}

interface AllyPartner {
  name: string;
  image: string;
}

interface AllyTab {
  id: string;
  label: string;
  partners: AllyPartner[];
}

const ALLIES_TABS: AllyTab[] = [
  {
    id: "oems",
    label: "Automobile OEMs",
    partners: [
      { name: "JAGUAR", image: "/partners/oem-jaguar.png" },
      { name: "LAND ROVER", image: "/partners/oem-landrover.png" },
      { name: "MG", image: "/partners/oem-mg.png" },
      { name: "TVS", image: "/partners/oem-tvs.png" },
      { name: "VOLVO", image: "/partners/oem-volvo.png" },
    ],
  },
  {
    id: "institutions",
    label: "Institutions and Government Bodies",
    partners: [
      { name: "Tata Power", image: "/partners/tatapower.png" },
      { name: "Delta", image: "/partners/delta.svg" },
      { name: "Havells", image: "/partners/havells.svg" },
      { name: "Rayzon", image: "/partners/rayzon.png" },
      { name: "Waaree", image: "/partners/waaree.png" },
    ],
  },
  {
    id: "hotels",
    label: "Hotels",
    partners: [
      { name: "Taj Hotels", image: "/partners/tatapower.png" },
      { name: "Marriott Bonvoy", image: "/partners/delta.svg" },
      { name: "ITC Hotels", image: "/partners/havells.svg" },
      { name: "Hyatt Regency", image: "/partners/rayzon.png" },
      { name: "Radisson", image: "/partners/waaree.png" },
    ],
  },
  {
    id: "residential",
    label: "Residential & Societies",
    partners: [
      { name: "DLF Residences", image: "/partners/tatapower.png" },
      { name: "Godrej Properties", image: "/partners/delta.svg" },
      { name: "Prestige Estates", image: "/partners/havells.svg" },
      { name: "Tata Housing", image: "/partners/rayzon.png" },
      { name: "Sobha Developers", image: "/partners/waaree.png" },
    ],
  },
];

const KNOW_MORE_ITEMS = [
  {
    id: "mitra",
    title: "EV Mitra scheme",
    href: "/solutions/ev-charging",
    iconType: "charger",
  },
  {
    id: "curious",
    title: "EV curious zone",
    href: "/solutions/ev-charging",
    iconType: "lightbulb",
  },
  {
    id: "franchise",
    title: "EV franchise",
    href: "/partners",
    iconType: "charger",
  },
  {
    id: "channel",
    title: "Channel partner",
    href: "/partners",
    iconType: "charger",
  },
];

export default function GreenAlliesSection() {
  const [activeTab, setActiveTab] = useState<string>("oems");

  const currentTab =
    ALLIES_TABS.find((t) => t.id === activeTab) || ALLIES_TABS[0];

  return (
    <section className="bg-white text-slate-900 py-10 sm:py-16 font-sans select-none border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* ── TOP SECTION: MEET GREEN ALLIES OF TATA ── */}
        <div className="mb-10 sm:mb-14">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950 mb-2">
            Meet Green Allies of <span className="text-[#0055b8]">TATA</span>
          </h2>
          <p className="text-slate-600 text-xs sm:text-sm mb-6">
            Powering up with big brands across industries to ensure the best EV charging experience for our customers
          </p>

          {/* Category Tabs with continuous border line */}
          <div className="border-b border-gray-200/90 mb-8 sm:mb-10 overflow-x-auto no-scrollbar">
            <div className="flex items-center gap-6 sm:gap-12 min-w-max">
              {ALLIES_TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`pb-2.5 text-xs sm:text-sm font-semibold tracking-tight transition-all relative cursor-pointer ${
                      isActive
                        ? "text-[#0055b8]"
                        : "text-slate-600 hover:text-slate-950"
                    }`}
                  >
                    <span>{tab.label}</span>
                    {isActive && (
                      <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#0055b8]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 5 Brand Logos Row separated by vertical dividers */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-0 sm:divide-x divide-gray-200 items-center justify-center py-2 sm:py-4">
            {currentTab.partners.map((partner, pIdx) => (
              <div
                key={partner.name}
                className={`h-20 sm:h-28 flex items-center justify-center p-3 sm:p-4 sm:px-6 bg-gray-50/60 sm:bg-transparent rounded-xs sm:rounded-none group ${
                  pIdx === 4 ? "col-span-2 sm:col-span-1 max-w-[200px] mx-auto w-full sm:max-w-none" : ""
                }`}
              >
                <div className="relative w-full h-full max-h-12 sm:max-h-16 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={partner.image}
                    alt={partner.name}
                    width={130}
                    height={70}
                    className="max-h-11 sm:max-h-16 w-auto object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── BOTTOM SECTION: KNOW MORE. WORRY LESS. DRIVE EZ ── */}
        <div>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 mb-1">
            Know More. Worry Less. Drive EZ
          </h3>
          <p className="text-slate-500 text-xs sm:text-sm mb-6">
            your ultimate hub for EV essentials, and seemless ecosystem access
          </p>

          {/* 4 Soft Blue Tinted Cards matching Screenshot 100% */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {KNOW_MORE_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="bg-[#EFFAFF] p-6 sm:p-7 flex flex-col justify-between rounded-none hover:shadow-xs transition-all duration-200 min-h-[140px] sm:min-h-[155px] group"
              >
                <div>
                  {/* Dark Outline Icon */}
                  <div className="text-slate-900 mb-4">
                    {item.iconType === "lightbulb" ? (
                      <Lightbulb className="w-6 h-6 stroke-[1.75]" />
                    ) : (
                      <EvChargerIcon className="w-6 h-6" />
                    )}
                  </div>

                  {/* Title */}
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight leading-snug">
                    {item.title}
                  </h4>
                </div>

                {/* Bottom Link: KNOW MORE → */}
                <div className="pt-4 flex items-center gap-1.5 text-[11px] sm:text-xs font-semibold text-[#0077B6] group-hover:text-[#0055b8] tracking-wider uppercase">
                  <span>KNOW MORE</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
