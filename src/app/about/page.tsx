"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import PartnerMarquee from "../../components/PartnerMarquee";
import SectorAudienceCarousel from "@/components/home/SectorAudienceCarousel";
import ScrollReveal from "../../components/animations/ScrollReveal";
import RotatingHeadline from "../../components/animations/RotatingHeadline";
import {
  ArrowRight,
  ShieldCheck,
  Award,
  Compass,
  CheckCircle2,
  Phone,
  MapPin,
  Sparkles,
  ChevronDown,
  ChevronUp,
  X,
  Maximize2,
} from "lucide-react";

const STATS = [
  { value: "48+", label: "Turnkey Projects" },
  { value: "400+", label: "Trusted Partners" },
  { value: "99.8%", label: "Client Retention Rate" },
  { value: "150+", label: "EV Chargers Installed" },
];

const CORE_VALUES = [
  {
    icon: Sparkles,
    title: "Commercial Innovation",
    desc: "We engineer forward-thinking energy infrastructure using Tier-1 hardware, IoT cloud telemetry, and intelligent load-balancing algorithms.",
  },
  {
    icon: ShieldCheck,
    title: "Safety & Tier-1 Quality",
    desc: "Rigorous compliance with CEIG safety standards, IEC/IEEE norms, and BIS certifications ensures safe, resilient operation 24/7/365.",
  },
  {
    icon: Award,
    title: "Integrity & Transparency",
    desc: "Transparent commercial pricing, accurate ROI modeling, and zero hidden costs form the bedrock of our client relationships.",
  },
  {
    icon: Compass,
    title: "Environmental Stewardship",
    desc: "Every solar panel deployed and EV charger energized actively offsets carbon emissions, driving India toward net-zero targets.",
  },
];

const ABOUT_GALLERY_IMAGES = [
  { src: "/Industries/Commercial.png", alt: "Commercial Solar & EV Infrastructure" },
  { src: "/Industries/Industrial.png", alt: "Industrial MW-Scale Solar & Power" },
  { src: "/ev.jpg", alt: "Commercial EV Fast Charging Station" },
  { src: "/Industries/Mobility.png", alt: "Fleet Depot Fast Charging Bays" },
  { src: "/Industries/Residential.png", alt: "Residential Community Solar & Microgrid" },
];

const MISSION_PILLARS = [
  {
    n: "01",
    title: "Sustainable by Design",
    desc: "Every solar array and EV charging bay is architected for maximum energy yield, minimum transmission loss, and decades of environmental carbon offset.",
  },
  {
    n: "02",
    title: "Client-Centric Engineering",
    desc: "From preliminary site audits to customized financing models (CAPEX/OPEX), our engineers build turnkey solutions around your operational constraints.",
  },
  {
    n: "03",
    title: "Future-Ready Infrastructure",
    desc: "Scalable modular battery energy storage (BESS) and OCPP 1.6J/2.0.1 smart charging hubs ready for India's accelerating EV transition.",
  },
];

export default function AboutPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [activeLightboxImage, setActiveLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveLightboxImage(null);
    };
    if (activeLightboxImage) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [activeLightboxImage]);

  return (
    <div className="bg-white text-slate-900 font-sans antialiased selection:bg-[#005952] selection:text-white">
      
      {/* ── 1. HERO SECTION (HOMEPAGE FULL-BLEED CINEMATIC DARK STYLE) ── */}
      <section className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] flex items-center bg-black overflow-hidden select-none border-b border-[#082434]">
        {/* Full-bleed background image aligned to right */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/story/hero-bg.jpg"
            alt="Journey towards excellence in clean energy"
            fill
            priority
            className="object-cover object-right md:object-center"
            sizes="100vw"
          />
          {/* Cinematic Left Vignette Overlay ensuring text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 lg:via-black/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 w-full">
          {/* Breadcrumb */}
          <div className="text-xs sm:text-sm font-medium text-slate-300 mb-4 sm:mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-slate-400">Who we are</span>
            <span className="text-slate-500">/</span>
            <span className="text-white font-semibold">About TATA EZ Power</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-[1.14] mb-4 sm:mb-5 max-w-3xl">
            Yesterday&apos;s pioneers. Today&apos;s clean-power architects
          </h1>

          {/* Subtitle */}
          <p className="text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed mb-8 max-w-2xl font-normal">
            A legacy that didn&apos;t stop at history. It started building a sustainable tomorrow
          </p>

          {/* Outlined Action Button with Mint Arrow */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/solutions/ev-charging"
              className="inline-flex items-center gap-2.5 px-6 py-2.5 sm:py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-white/5 transition-all group"
            >
              <span>EXPLORE SOLUTIONS</span>
              <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 text-white/80 hover:text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors"
            >
              <span>CONNECT WITH US →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── METRIC STATS ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-10 border-b border-gray-100">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map((stat, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.08}>
              <div className="space-y-1">
                <div className="text-3xl sm:text-4xl font-extrabold text-[#005952] tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 font-medium">
                  {stat.label}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ── 2. TIER-1 PARTNER ALLIANCES & OEM LOGO MARQUEE (POSITION 2) ── */}
      <PartnerMarquee
        eyebrow={
          <>
            <span className="text-slate-900">Technology Partner:</span>{" "}
            <span className="text-[#005952] font-bold">TATA EZ POWER &amp; Certified Tier-1 OEMs</span>
          </>
        }
      />

      {/* ── 3. "GO ANYWHERE, CHARGE EV-ERYWHERE" SECTOR CAROUSEL (POSITION 3) ── */}
      <SectorAudienceCarousel />

      {/* ── 4. "WHY SHOULD YOU PARTNER?" / CORE VALUES (POSITION 4) ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-gray-100">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950">
                Why Should You <span className="text-[#005952]">Partner?</span>
              </h2>
            </div>
            <p className="text-slate-500 text-sm sm:text-base max-w-md leading-relaxed">
              Gain a deeper understanding of our engineering standards, safety certifications, and client-first delivery model.
            </p>
          </div>
        </ScrollReveal>

        {/* 2x2 Grid matching reference image cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CORE_VALUES.map((val, idx) => {
            const Icon = val.icon;
            return (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div
                  className="rounded-xs border border-[#D9D0BE]/80 p-8 sm:p-10 hover:border-[#005952] hover:shadow-xl transition-all h-full bg-white"
                >
                  <div className="w-11 h-11 rounded-xs bg-[#032B28] text-[#00F2C2] flex items-center justify-center mb-6 shrink-0 shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight mb-2.5">
                    {val.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── 4. MODERN 5-IMAGE VISUAL GALLERY (NO TITLES, PURE VISUAL BENTO MOSAIC) ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-gray-100">
        <ScrollReveal>
          {/* Top Row: 2 Panoramic Showcase Images (Col 7 + Col 5) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {/* Image 1: Large Anchor (Span 7) */}
            <div
              onClick={() => setActiveLightboxImage(ABOUT_GALLERY_IMAGES[0].src)}
              className="lg:col-span-7 relative h-72 sm:h-96 lg:h-[420px] rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-200/80 group cursor-pointer bg-slate-100"
            >
              <Image
                src={ABOUT_GALLERY_IMAGES[0].src}
                alt={ABOUT_GALLERY_IMAGES[0].alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 1024px) 100vw, 60vw"
                priority
              />
              <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <div className="w-12 h-12 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <Maximize2 className="w-5 h-5 text-slate-800" />
                </div>
              </div>
            </div>

            {/* Image 2: Complementary Showcase (Span 5) */}
            <div
              onClick={() => setActiveLightboxImage(ABOUT_GALLERY_IMAGES[1].src)}
              className="lg:col-span-5 relative h-72 sm:h-96 lg:h-[420px] rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-200/80 group cursor-pointer bg-slate-100"
            >
              <Image
                src={ABOUT_GALLERY_IMAGES[1].src}
                alt={ABOUT_GALLERY_IMAGES[1].alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                <div className="w-12 h-12 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <Maximize2 className="w-5 h-5 text-slate-800" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: 3 Balanced Images (Col 4 + Col 4 + Col 4) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {ABOUT_GALLERY_IMAGES.slice(2, 5).map((img, idx) => (
              <div
                key={idx}
                onClick={() => setActiveLightboxImage(img.src)}
                className="relative h-64 sm:h-72 lg:h-[300px] rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-200/80 group cursor-pointer bg-slate-100"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <div className="w-11 h-11 rounded-full bg-white/90 text-slate-900 flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Maximize2 className="w-5 h-5 text-slate-800" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Lightbox Modal */}
      {activeLightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveLightboxImage(null)}
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-in fade-in duration-200"
        >
          <button
            type="button"
            onClick={() => setActiveLightboxImage(null)}
            className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer z-10"
            aria-label="Close image preview"
          >
            <X className="w-6 h-6" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full h-[75vh] sm:h-[80vh] rounded-3xl overflow-hidden shadow-2xl border border-white/15"
          >
            <Image
              src={activeLightboxImage}
              alt="Clean Energy Installation Full View"
              fill
              className="object-contain"
              priority
              sizes="100vw"
            />
          </div>
        </div>
      )}

      {/* ── 5. HOW WE OPERATE: NUMBERED ACCORDIONS (01, 02, 03) ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-5 space-y-4">
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-950 leading-tight">
                We Build to Last — <span className="text-shimmer font-bold">For People, Communities, and Planet</span>
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed mt-3">
                Every solar array and EV charging bay is architected for maximum energy yield, minimum transmission loss, and decades of environmental offset.
              </p>

              <div className="pt-4">
                <div className="p-6 rounded-2xl bg-slate-50 border border-gray-200 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>Compliance &amp; Quality</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Fully aligned with MNRE, CEIG, and DISCOM grid-interconnection standards across all Indian states.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Numbered Step Accordion */}
          <div className="lg:col-span-7 space-y-4">
            {MISSION_PILLARS.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <ScrollReveal key={step.n} delay={idx * 0.08}>
                  <div
                    onClick={() => setActiveStep(idx)}
                    className={`cursor-pointer transition-all duration-200 rounded-xs p-6 sm:p-7 ${
                      isActive
                        ? "bg-[#032B28] text-white shadow-md border border-[#032B28]"
                        : "bg-white hover:bg-slate-50 border border-[#D9D0BE]/80 text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-xs ${
                          isActive ? "bg-[#00F2C2] text-[#032B28]" : "bg-black/5 text-slate-800"
                        }`}>
                          {step.n}
                        </span>
                        <h4 className={`text-base sm:text-lg font-bold ${
                          isActive ? "text-white" : "text-slate-950"
                        }`}>
                          {step.title}
                        </h4>
                      </div>
                      <div>
                        {isActive ? (
                          <ChevronUp className="w-5 h-5 text-white" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </div>

                    {isActive && (
                      <p className="mt-4 text-sm text-slate-200 leading-relaxed pl-11 pt-3 border-t border-white/20">
                        {step.desc}
                      </p>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 6. CORPORATE CREDENTIALS & REGISTRATION CARD ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12 border-t border-gray-100">
        <ScrollReveal>
          <div className="rounded-3xl border border-gray-200 bg-slate-50/70 p-8 sm:p-12 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-gray-200">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Corporate Identification &amp; Compliance
                </p>
                <h3 className="text-2xl font-bold text-slate-950 tracking-tight mt-1">
                  VLOXIA Systems LLP
                </h3>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Certified Clean Energy Entity</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 pt-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  <MapPin className="w-4 h-4 text-slate-600" />
                  <span>Registered Office</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  A3/55, Sector 15, Rohini, Delhi 110089
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  <Sparkles className="w-4 h-4 text-slate-600" />
                  <span>Business Verticals</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  EV Charging · Solar Energy · Energy Storage · Power Solutions
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  <ShieldCheck className="w-4 h-4 text-slate-600" />
                  <span>Technology Partner</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  TATA EZ POWER &amp; Certified Tier-1 OEMs
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  <Phone className="w-4 h-4 text-slate-600" />
                  <span>Direct Inquiries</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                  +91 9217900529 <br />
                  <span className="text-slate-500">vloxiasystems@gmail.com</span>
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ── 7. BOTTOM DARK CTA BANNER ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <ScrollReveal>
          <div className="rounded-xs bg-[#032B28] border border-[#0F352E] text-white p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-2xl space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00F2C2]">
                Take the next step
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                Ready to Build <span className="text-[#00F2C2]">Something Great?</span>
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Partner with our senior clean energy architects for a custom site audit, turnkey EV charging,
                or high-yield solar EPC proposal tailored specifically for your facility.
              </p>
              <div className="pt-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#005952] hover:bg-[#00F2C2] hover:text-[#032B28] text-white font-bold text-xs uppercase tracking-wider rounded-xs transition-all"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
