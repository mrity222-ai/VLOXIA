"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface ZoneData {
  id: string;
  name: string;
  tagline: string;
  points: string;
  image: string;
  pinCoord: { top: string; left: string };
}

const ZONES: ZoneData[] = [
  {
    id: "north",
    name: "North Zone",
    tagline: "Sparking industrial prowess with electrifying charging solutions",
    points: "1,102",
    image: "/hero/ev-charging-port.png",
    pinCoord: { top: "23.6%", left: "39.7%" },
  },
  {
    id: "west",
    name: "West Zone",
    tagline: "Connecting high-density expressways and business corridors from Mumbai to Ahmedabad",
    points: "1,850",
    image: "/hero/ev-charging-port.png",
    pinCoord: { top: "50.5%", left: "26.5%" },
  },
  {
    id: "east",
    name: "East Zone",
    tagline: "Expanding fast-charging corridors across Kolkata, Odisha, and northeastern logistics hubs",
    points: "1,408",
    image: "/hero/ev-charging-port.png",
    pinCoord: { top: "44.0%", left: "65.0%" },
  },
  {
    id: "south",
    name: "South Zone",
    tagline: "Powering tech hubs, commercial fleets, and coastal corridors across Bengaluru, Chennai & Hyderabad",
    points: "2,340",
    image: "/hero/ev-charging-port.png",
    pinCoord: { top: "87.5%", left: "40.7%" },
  },
];

export default function IndiaNetworkMapSection() {
  const [activeZone, setActiveZone] = useState<ZoneData>(ZONES[0]);

  return (
    <section className="bg-[#02131B] text-white py-14 sm:py-20 relative overflow-hidden select-none border-b border-[#052332]">
      
      {/* ── GIANT FAINT CIRCULAR ARC BACKGROUND (MATCHES SCREENSHOT) ── */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[750px] sm:h-[750px] lg:w-[880px] lg:h-[880px] rounded-full border border-slate-700/30 pointer-events-none translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          
          {/* ── LEFT COLUMN: HEADLINE, COPY, STANDALONE IMAGE, ZONE DETAILS, DIAMOND DOTS ── */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            {/* Pure White Bold Headline (Exact as Screenshot) */}
            <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white leading-tight mb-4">
              Drive freely with EV <br className="hidden sm:inline" />
              charging stations in India
            </h2>

            {/* Description Paragraph */}
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-7 max-w-lg">
              With 6,700+ public EV chargers across India, you&apos;re always powered. Our charging network
              spans 700+ cities &amp; towns, with 2.5+ lakh home EV chargers, 1,200+ e-bus charging points,
              and 7 lakh registered users, ensuring your road trips are better than ever.
            </p>

            {/* Standalone Image (No Outer Border Box) */}
            <div className="relative w-full max-w-[360px] aspect-[16/9] rounded-none overflow-hidden mb-4 bg-slate-900">
              <Image
                src={activeZone.image}
                alt="Charging points 1,102"
                fill
                priority
                className="object-cover"
              />
              
              {/* Overlay points text when switching away from North if desired */}
              {activeZone.id !== "north" && (
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 text-white">
                  <span className="text-xs font-medium text-slate-300">Charging points</span>
                  <span className="text-2xl font-bold text-white">{activeZone.points}</span>
                </div>
              )}
            </div>

            {/* Zone Headline & Tagline */}
            <div className="mb-3">
              <h4 className="text-xl sm:text-2xl font-bold text-white mb-1 tracking-tight">
                {activeZone.name}
              </h4>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-md">
                {activeZone.tagline}
              </p>
            </div>

            {/* EZ CHARGE POINTS NEAR ME → */}
            <div>
              <a
                href="https://ezcharge.tatapower.com/evselfcare/#/home"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00F2C2] hover:underline group"
              >
                <span>EZ CHARGE POINTS NEAR ME</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>

            {/* Bottom-left 4 Diamond Indicators (◆ ◆ ◆ ◆) */}
            <div className="flex items-center gap-2.5 mt-8">
              {ZONES.map((z) => {
                const isSelected = activeZone.id === z.id;
                return (
                  <button
                    key={z.id}
                    type="button"
                    onClick={() => setActiveZone(z)}
                    className={`w-2 h-2 rotate-45 transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#00F2C2] shadow-[0_0_8px_#00F2C2] scale-125 opacity-100"
                        : "bg-slate-500 opacity-30 hover:opacity-75"
                    }`}
                    aria-label={`View ${z.name}`}
                  />
                );
              })}
            </div>

          </div>

          {/* ── RIGHT COLUMN: EXACT INDIA DOTTED MAP WITH 4 PINS ── */}
          <div className="lg:col-span-6 flex items-center justify-center relative">
            <div className="relative w-full max-w-[530px] aspect-[530/460] flex items-center justify-center">
              
              {/* Exact India Dotted Silhouette Graphic */}
              <Image
                src="/hero/india-dotted-map.png"
                alt="India Dotted Network Map"
                fill
                className="object-contain"
                priority
              />

              {/* Interactive Pin Overlays matching Screenshot Exact Coordinates */}
              {ZONES.map((zone) => {
                const isActive = activeZone.id === zone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveZone(zone)}
                    style={{ top: zone.pinCoord.top, left: zone.pinCoord.left }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform hover:scale-110 z-20 group"
                    aria-label={`Select ${zone.name}`}
                  >
                    {isActive ? (
                      /* Active Cyan Glowing Square Pin (Matches North Pin in Screenshot) */
                      <div className="w-5 h-5 border border-[#00F2C2] bg-transparent flex items-center justify-center shadow-[0_0_12px_#00F2C2]">
                        <div className="w-2.5 h-2.5 bg-[#00F2C2]" />
                      </div>
                    ) : (
                      /* Inactive Crisp White Square Pin (Matches West, East, South Pins in Screenshot) */
                      <div className="w-3 h-3 bg-white border border-slate-900 group-hover:scale-125 transition-transform" />
                    )}
                  </button>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
