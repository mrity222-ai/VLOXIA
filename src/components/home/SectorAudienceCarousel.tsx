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
    id: "housing-societies",
    title: "Home and housing societies",
    desc: "Charge your EV hassle-free from home. EZ CHARGE offers easy electric vehicle charging solutions for residential developers, housing societies, and homeowners. Five simple steps to getting home charging in India: click, fill, confirm, install, relax.",
    linkText: "GET A CUSTOMIZED CHARGING SOLUTION",
    href: "/solutions/ev-charging",
    image: "/hero/home-housing-societies.png",
  },
  {
    id: "public-places",
    title: "Public places",
    desc: "Be the go-to destination for next-gen shoppers and travelers with top-of-the-line EV charging stations for malls. Public charging stations are the next big thing that will keep them coming back for a seamless green experience of their dreams.",
    linkText: "GET A CUSTOMIZED CHARGING SOLUTION",
    href: "/solutions/ev-charging",
    image: "/hero/slide-2.jpg",
  },
  {
    id: "fleet-organizations",
    title: "Fleet organizations",
    desc: "Supercharge your fleet with our complete EV charging ecosystem featuring commercial and electric bus EV charging stations equipped with smart EV charging solutions and high-throughput DC depot chargers.",
    linkText: "GET A CUSTOMIZED CHARGING SOLUTION",
    href: "/solutions/ev-charging",
    image: "/hero/hero-slide-2-bg.jpg",
  },
  {
    id: "workplaces",
    title: "Workplaces & Offices",
    desc: "Enhance tenant satisfaction and ESG compliance with smart AC/DC workplace employee charging bays powered by dynamic load balancing to prevent peak transformer overload.",
    linkText: "GET A CUSTOMIZED CHARGING SOLUTION",
    href: "/solutions/ev-charging",
    image: "/hero/hero-slide-1-bg.png",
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

  return (
    <section className="bg-[#02181a] text-white py-14 sm:py-16 relative overflow-hidden">
      {/* Decorative top-right diamond particles matching image */}
      <div className="absolute top-4 right-10 sm:right-24 pointer-events-none opacity-25 hidden sm:flex items-center gap-2">
        <div className="w-2.5 h-2.5 rotate-45 border border-[#00F2C2]/40 bg-[#00F2C2]/20" />
        <div className="w-2 h-2 rotate-45 border border-[#00F2C2]/50 bg-[#00F2C2]/30" />
        <div className="w-3 h-3 rotate-45 border border-[#00F2C2]/30 bg-[#00F2C2]/10" />
        <div className="w-1.5 h-1.5 rotate-45 border border-[#00F2C2]/40 bg-[#00F2C2]/20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Header with Heading & Slider Arrows */}
        <div className="flex items-center justify-between gap-4 mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white">
            Go anywhere, charge{" "}
            <span className="text-[#00F2C2]">EV-erywhere</span>
          </h2>

          {/* Slider Arrow Controls matching exact square cyan style */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              className="w-8 h-8 sm:w-9 sm:h-9 border border-[#00F2C2]/40 flex items-center justify-center text-[#00F2C2] hover:bg-[#00F2C2]/10 hover:border-[#00F2C2] transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-8 h-8 sm:w-9 sm:h-9 border border-[#00F2C2]/40 flex items-center justify-center text-[#00F2C2] hover:bg-[#00F2C2]/10 hover:border-[#00F2C2] transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel Single Card Container matching media_1794815487141_dbd7bbd3.png */}
        <div className="w-full">
          <div
            key={activeCard.id}
            className="bg-[#EFFAFF] text-slate-900 w-full md:max-w-[620px] lg:max-w-[680px] p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 min-h-[300px]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch">
              {/* Left Column: Title, Description, and Action Link */}
              <div className="sm:col-span-7 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#0A2540] mb-3">
                    {activeCard.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mb-6 font-normal">
                    {activeCard.desc}
                  </p>
                </div>

                <div className="pt-2">
                  <Link
                    href={activeCard.href}
                    className="inline-flex items-center gap-2 text-xs font-bold tracking-wider uppercase text-[#0A2540] hover:text-[#00F2C2] transition-colors group"
                  >
                    <span>{activeCard.linkText}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#0A2540] group-hover:text-[#00F2C2] transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Square Aspect Image */}
              <div className="sm:col-span-5 relative min-h-[190px] sm:min-h-[220px] overflow-hidden">
                <Image
                  src={activeCard.image}
                  alt={activeCard.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, 300px"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
