"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

// Modular Section Components matching 15 Images in Exact Sequence
import QuickLinksBadgeSection from "@/components/home/QuickLinksBadgeSection";
import Marquee from "@/components/home/Marquee";
import CyanRibbonBanner from "@/components/home/CyanRibbonBanner";
import IndiaNetworkMapSection from "@/components/home/IndiaNetworkMapSection";
import SectorAudienceCarousel from "@/components/home/SectorAudienceCarousel";
import GreenAlliesSection from "@/components/home/GreenAlliesSection";
import WhyChooseSection from "@/components/home/WhyChooseSection";
import WatchDiscoverSection from "@/components/home/WatchDiscoverSection";
import ChargingSolutionsGrid from "@/components/home/ChargingSolutionsGrid";
import Calculator from "@/components/home/Calculator";
import AppDownloadSection from "@/components/home/AppDownloadSection";
import RelatedBlogsSection from "@/components/home/RelatedBlogsSection";
import FaqAndBlogSection from "@/components/home/FaqAndBlogSection";

// 3 Exact Hero Slides (Slide 1 and Slide 2 match uploaded screenshots 100%)
const HERO_SLIDES = [
  {
    id: 1,
    number: "01",
    breadcrumb: "Home / EZ CHARGE",
    title: "Your parking lot is ready for an electric promotion",
    subtitle:
      "From power capacity to charging policies, understand everything needed to make your office EV-ready",
    btnText: "POWER YOUR OFFICE FOR EVs",
    btnHref: "/solutions/ev-charging",
    image: "/hero/hero-slide-1-bg.png",
    showWatermark: false,
  },
  {
    id: 2,
    number: "02",
    breadcrumb: "Home / EZ CHARGE",
    title: "India’s largest public EV charging network",
    subtitle:
      "With a vast network spanning highways and byways, Tata Power EZ CHARGE offers over 5,500 EV charging stations to support your journeys and your fleet’s operations",
    btnText: "CHARGE UP",
    btnHref: "/solutions/ev-charging",
    image: "/hero/hero-slide-2-bg.jpg",
    showWatermark: true,
  },
  {
    id: 3,
    number: "03",
    breadcrumb: "Home / CLEAN ENERGY SYSTEMS",
    title: "Captive Solar PV & Automotive-Grade BESS Storage",
    subtitle:
      "High-efficiency Tier-1 monocrystalline solar arrays paired with modular LiFePO4 battery energy storage for zero-emission continuity.",
    btnText: "EXPLORE SOLAR & STORAGE",
    btnHref: "/solutions/solar-energy",
    image: "/hero/slide-3.png",
    showWatermark: false,
  },
];

export default function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  // 6-second auto-rotate with smooth progress indicator
  useEffect(() => {
    if (isPaused) return;

    const intervalTime = 60; // ms
    const step = (intervalTime / 6000) * 100;

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setCurrentSlide((curr) => (curr + 1) % HERO_SLIDES.length);
          return 0;
        }
        return prev + step;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPaused, currentSlide]);

  const handleNextSlide = () => {
    setCurrentSlide((curr) => (curr + 1) % HERO_SLIDES.length);
    setProgress(0);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((curr) =>
      curr === 0 ? HERO_SLIDES.length - 1 : curr - 1
    );
    setProgress(0);
  };

  const activeSlide = HERO_SLIDES[currentSlide];

  return (
    <div className="bg-white text-slate-900 font-sans antialiased select-none">
      
      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: HERO CAROUSEL (IMAGES 1 & 2)
          Exact full-bleed photographic background, smooth left vignette,
          white headings, outlined buttons with cyan arrow, 01/03 & 02/03 controls
          ───────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden min-h-[500px] sm:min-h-[560px] lg:min-h-[640px] flex items-center bg-black text-white select-none border-b border-[#082434]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                isActive
                  ? "opacity-100 pointer-events-auto z-10"
                  : "opacity-0 pointer-events-none z-0"
              }`}
            >
              {/* Full-bleed background image aligned to right matching screenshot */}
              <div className="absolute inset-0 z-0">
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={idx === 0}
                  className="object-cover object-right lg:object-right"
                />
                {/* Left gradient overlay ensuring 100% legibility */}
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent lg:via-black/75 lg:to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
              </div>

              {/* Slide Content Container */}
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full h-full flex flex-col justify-between py-10 sm:py-16 relative z-10">
                
                {/* Left Column Content */}
                <div className="max-w-2xl flex flex-col justify-center my-auto pt-4 sm:pt-10">
                  <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-slate-300 uppercase mb-3 sm:mb-4 block">
                    {slide.breadcrumb}
                  </span>

                  <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.14] mb-4 sm:mb-5">
                    {slide.title}
                  </h1>

                  <p className="text-slate-200 text-xs sm:text-sm leading-relaxed mb-6 sm:mb-8 max-w-xl">
                    {slide.subtitle}
                  </p>

                  <div>
                    <Link
                      href={slide.btnHref}
                      className="inline-flex items-center gap-2 sm:gap-2.5 px-5 py-2.5 sm:px-6 sm:py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:bg-white/5 transition-all group"
                    >
                      <span>{slide.btnText}</span>
                      <span className="text-[#00F2C2] font-bold text-sm sm:text-base transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </div>

                {/* Bottom Row Controls matching Image 1 & 2 */}
                <div className="flex items-center justify-between pt-4 sm:pt-6">
                  <div className="flex items-center gap-2.5 sm:gap-5">
                    {/* 01 / 03 Counter */}
                    <span className="text-[11px] sm:text-sm font-mono tracking-widest text-slate-300">
                      {slide.number} / 03
                    </span>

                    {/* Slider Buttons [ < ] [ > ] */}
                    <div className="flex items-center gap-1 sm:gap-1.5">
                      <button
                        type="button"
                        onClick={handlePrevSlide}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-none border border-slate-700 bg-black/60 flex items-center justify-center hover:border-[#00F2C2] hover:text-[#00F2C2] text-slate-300 transition-colors cursor-pointer"
                        aria-label="Previous slide"
                      >
                        <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNextSlide}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-none border border-slate-700 bg-black/60 flex items-center justify-center hover:border-[#00F2C2] hover:text-[#00F2C2] text-slate-300 transition-colors cursor-pointer"
                        aria-label="Next slide"
                      >
                        <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </div>

                    {/* Segmented Line Progress Indicator with dot */}
                    <div className="flex items-center gap-1.5 sm:gap-2 max-w-[160px] w-16 sm:w-28 md:w-36">
                      {HERO_SLIDES.map((s, dotIdx) => (
                        <div
                          key={s.id}
                          onClick={() => {
                            setCurrentSlide(dotIdx);
                            setProgress(0);
                          }}
                          className="h-1 flex-1 bg-slate-700/80 rounded-full overflow-hidden cursor-pointer"
                        >
                          {dotIdx === currentSlide ? (
                            <div
                              className="h-full bg-[#00F2C2] transition-all duration-75"
                              style={{ width: `${progress}%` }}
                            />
                          ) : dotIdx < currentSlide ? (
                            <div className="h-full bg-slate-400 w-full" />
                          ) : null}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Right: VLOXIA EZ CHARGE Watermark for Slide 2 */}
                  {slide.showWatermark && (
                    <div className="hidden sm:flex flex-col items-end opacity-90 pr-2">
                      <span className="text-sm font-black tracking-widest text-white uppercase">
                        VLOXIA
                      </span>
                      <span className="text-xs font-bold tracking-wider text-[#00F2C2] uppercase">
                        EZ CHARGE
                      </span>
                    </div>
                  )}
                </div>

              </div>
            </div>
          );
        })}
      </section>

      {/* ── CONTINUOUS INFINITE TICKER MARQUEE ── */}
      <Marquee />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: QUICK LINKS & BADGE OF HONOR (IMAGE 3)
          ───────────────────────────────────────────────────────────── */}
      <QuickLinksBadgeSection />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 4: ELECTRIC CYAN RIBBON BANNER 1 (IMAGE 4)
          "EV scams are real. Be smarter."
          ───────────────────────────────────────────────────────────── */}
      <CyanRibbonBanner
        title="EV scams are real. Be smarter."
        buttonText="LEARN HOW"
        buttonHref="/solutions/ev-charging"
        variant="electric-cyan"
      />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 5: INTERACTIVE INDIA NETWORK MAP (IMAGE 5)
          ───────────────────────────────────────────────────────────── */}
      <IndiaNetworkMapSection />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 6: DEEP TEAL RIBBON BANNER 2 (IMAGE 6)
          "Tap. Charge. Go. With the EZ CHARGE RFID card"
          ───────────────────────────────────────────────────────────── */}
      <CyanRibbonBanner
        title="Tap. Charge. Go. With the EZ CHARGE RFID card"
        buttonText="KNOW MORE"
        buttonHref="/shop"
        variant="deep-teal"
      />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 8: "GO ANYWHERE, CHARGE EV-ERYWHERE" (IMAGE 8)
          ───────────────────────────────────────────────────────────── */}
      <SectorAudienceCarousel />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 9: GREEN ALLIES + KNOW MORE WORRY LESS (IMAGE 9)
          ───────────────────────────────────────────────────────────── */}
      <GreenAlliesSection />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 10: "WHY CHOOSE VLOXIA EZ CHARGE?" (IMAGE 10)
          ───────────────────────────────────────────────────────────── */}
      <WhyChooseSection />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 11: "WATCH AND DISCOVER" (IMAGE 11)
          ───────────────────────────────────────────────────────────── */}
      <WatchDiscoverSection />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 12: "FIND THE BEST EV CHARGING SOLUTION" (IMAGE 12)
          ───────────────────────────────────────────────────────────── */}
      <ChargingSolutionsGrid />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 12B: SOLAR SAVINGS & SUBSIDY CALCULATOR (EMBEDDED)
          Interactive estimation with PM Surya Ghar Subsidy
          ───────────────────────────────────────────────────────────── */}
      <Calculator />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 13: "CONNECT WITH OUR EXPERTS & APP DOWNLOAD" (IMAGE 13)
          Includes QR Code Smartphone Mockup & Curiosity Ribbon
          ───────────────────────────────────────────────────────────── */}
      <AppDownloadSection />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 14: FREQUENTLY ASKED QUESTIONS (FAQS)
          ───────────────────────────────────────────────────────────── */}
      <FaqAndBlogSection />

      {/* ─────────────────────────────────────────────────────────────
          SECTION 15 (LAST POSITION): "RELATED BLOGS" 5-CARD SHOWCASE
          Shifted to the absolute last position directly above the Footer
          ───────────────────────────────────────────────────────────── */}
      <RelatedBlogsSection />

    </div>
  );
}
