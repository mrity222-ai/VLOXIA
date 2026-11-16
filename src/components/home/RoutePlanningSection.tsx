"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function RoutePlanningSection() {
  return (
    <section className="bg-black text-white relative overflow-hidden select-none border-b border-[#08222d]">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12 sm:py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center min-h-[260px] sm:min-h-[300px]">
          
          {/* ── LEFT COLUMN: EXACT ROUTE PLANNING GPS MAP GRAPHIC ── */}
          <div className="lg:col-span-7 relative h-64 sm:h-80 lg:h-96 w-full flex items-center justify-start overflow-hidden">
            <div className="relative w-full h-full">
              <Image
                src="/hero/route-planning-map-faded.png"
                alt="Intelligent Smart Route Planning for EVs"
                fill
                priority
                className="object-cover object-left"
              />
            </div>
          </div>

          {/* ── RIGHT COLUMN: WHITE HEADLINE, SUBTITLE, OUTLINED PLAN NOW BUTTON ── */}
          <div className="lg:col-span-5 flex flex-col justify-center lg:pl-4">
            
            {/* Pure White Bold Headline (Exact as Screenshot) */}
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-tight mb-4">
              Intelligent Smart Route <br />
              Planning for EVs
            </h2>

            {/* Subtitle Paragraph */}
            <p className="text-slate-200 text-xs sm:text-sm leading-relaxed mb-7 max-w-md">
              Planning an EV road trip through diverse landscapes or cruising the highway with zero worries about running out of charge?
            </p>

            {/* Outlined Button: PLAN NOW (White) with Cyan Arrow (→) */}
            <div>
              <Link
                href="/solutions/ev-charging"
                className="inline-flex items-center gap-2.5 px-6 py-2.5 sm:py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:bg-white/5 transition-all group"
              >
                <span>PLAN NOW</span>
                <span className="text-[#00F2C2] font-bold text-sm sm:text-base transition-transform group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
