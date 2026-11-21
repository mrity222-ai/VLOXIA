"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

interface SectorCard {
  id: string;
  title: string;
  desc: string;
  linkText: string;
  href: string;
  image: string;
}

const SECTOR_CARDS: SectorCard[] = [
  {
    id: "office-workplace",
    title: "Office and workplace",
    desc: "Transform your office into an EV paradise of your dreams. From employee cars to fleet vehicles, make your workplace the ultimate green hub with electric vehicle charging stations that keep your EV charged whenever you're ready to move.",
    linkText: "GET A CUSTOMIZED CHARGING SOLUTION",
    href: "/solutions/ev-charging",
    image: "/sectors/office-and-workplace.jpg",
  },
  {
    id: "public-places",
    title: "Public places",
    desc: "Be the go-to destination for next-gen shoppers and travelers with top-of-the-line EV charging stations for malls. Public charging stations are the next big thing that will keep them coming back for a seamless green experience of their dreams.",
    linkText: "GET A CUSTOMIZED CHARGING SOLUTION",
    href: "/solutions/ev-charging",
    image: "/sectors/public-places.jpg",
  },
  {
    id: "fleet-organizations",
    title: "Fleet organizations",
    desc: "Supercharge your fleet with our complete EV charging ecosystem featuring commercial and electric bus EV charging stations equipped with smart EV charging solutions and high-throughput DC depot chargers.",
    linkText: "GET A CUSTOMIZED CHARGING SOLUTION",
    href: "/solutions/ev-charging",
    image: "/sectors/fleet-organizations.jpg",
  },
  {
    id: "home-housing-societies",
    title: "Home and housing societies",
    desc: "Charge your EV hassle-free from home. EZ CHARGE offers easy electric vehicle charging solutions for residential developers, housing societies, and homeowners. Five simple steps to getting home charging in India: click, fill, confirm, install, relax.",
    linkText: "GET A CUSTOMIZED CHARGING SOLUTION",
    href: "/solutions/ev-charging",
    image: "/sectors/home-housing-societies.jpg",
  },
];

export default function SectorAudienceCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % SECTOR_CARDS.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? SECTOR_CARDS.length - 1 : prev - 1));
  };

  const activeCard = SECTOR_CARDS[currentIndex];
  const nextCard = SECTOR_CARDS[(currentIndex + 1) % SECTOR_CARDS.length];

  return (
    <section className="bg-[#03181B] text-white py-14 sm:py-20 lg:py-24 relative overflow-hidden select-none border-b border-[#073238]">
      {/* Decorative top-right scattered diamond particle pattern (Exact from reference) */}
      <div className="absolute top-6 right-8 sm:right-20 pointer-events-none opacity-30 hidden sm:flex items-center gap-2">
        <div className="w-2.5 h-2.5 rotate-45 border border-[#00F2C2]/50 bg-[#00F2C2]/20" />
        <div className="w-2 h-2 rotate-45 border border-[#00F2C2]/60 bg-[#00F2C2]/30" />
        <div className="w-3.5 h-3.5 rotate-45 border border-[#00F2C2]/40 bg-[#00F2C2]/10" />
        <div className="w-1.5 h-1.5 rotate-45 border border-[#00F2C2]/50 bg-[#00F2C2]/25" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header with Heading & Slider Arrow Controls */}
        <div className="flex items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-12">
          <h2 className="text-xl sm:text-3xl lg:text-[42px] font-bold tracking-tight text-white leading-tight">
            Go anywhere, charge <span className="text-[#00F2C2]">EV-erywhere</span>
          </h2>

          {/* Square Outlined Cyan Controls (< >) */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="w-8 h-8 sm:w-9 sm:h-9 border border-[#00F2C2]/40 bg-transparent flex items-center justify-center text-[#00F2C2] hover:bg-[#00F2C2]/15 hover:border-[#00F2C2] transition-colors cursor-pointer rounded-none active:scale-95"
              aria-label="Previous sector"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-8 h-8 sm:w-9 sm:h-9 border border-[#00F2C2]/40 bg-transparent flex items-center justify-center text-[#00F2C2] hover:bg-[#00F2C2]/15 hover:border-[#00F2C2] transition-colors cursor-pointer rounded-none active:scale-95"
              aria-label="Next sector"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Carousel Showcase Container with Active Card + Peek of Next Card */}
        <div className="flex items-stretch gap-6 lg:gap-8 overflow-hidden">
          {/* ── Active Main Card (Soft Ice-Cyan #EFFAFE) ── */}
          <div
            key={activeCard.id}
            className="bg-[#EFFAFE] text-slate-900 w-full lg:w-[72%] p-5 sm:p-8 lg:p-12 shadow-xl flex flex-col justify-between transition-all duration-500 rounded-none shrink-0"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-8 items-center h-full">
              {/* Left Column: Title, Paragraph & Customized Solution Link */}
              <div className="sm:col-span-7 flex flex-col justify-between h-full pr-0 sm:pr-4">
                <div>
                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-[#0A2540] mb-3 sm:mb-4">
                    {activeCard.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm lg:text-[14px] leading-relaxed mb-6 sm:mb-8 font-normal">
                    {activeCard.desc}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href={activeCard.href}
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#0A2540] hover:text-[#005952] transition-colors group cursor-pointer"
                  >
                    <span>{activeCard.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#00AABB] transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Aspect Ratio Image (Compact on mobile) */}
              <div className="sm:col-span-5 relative w-full aspect-[16/10] sm:aspect-[3/4] sm:min-h-[280px] lg:min-h-[320px] overflow-hidden bg-slate-200 shadow-sm">
                <Image
                  src={activeCard.image}
                  alt={activeCard.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 360px"
                />
              </div>
            </div>
          </div>

          {/* ── Peek Next Card (Partially Visible on Right, Desktop) ── */}
          <div
            onClick={handleNext}
            className="hidden lg:flex flex-col justify-between w-[28%] bg-[#08262C] text-slate-300 p-8 sm:p-10 opacity-40 hover:opacity-75 transition-opacity duration-300 cursor-pointer overflow-hidden shrink-0 border border-slate-700/40 select-none"
            title="Click to view next sector"
          >
            <div>
              <h4 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-3 truncate">
                {nextCard.title}
              </h4>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed line-clamp-4">
                {nextCard.desc}
              </p>
            </div>

            <div className="pt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00F2C2]">
              <span>GET A CUSTOMIZED CHARGING SOLUTION</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#00F2C2]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
