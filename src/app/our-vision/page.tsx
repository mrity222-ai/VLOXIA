"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

interface MissionCard {
  id: string;
  image: string;
  text: string;
}

const MISSION_CARDS: MissionCard[] = [
  {
    id: "mission-1",
    image: "/vision/mission-leadership-care.jpg",
    text: "'Leadership with Care' for all stakeholders",
  },
  {
    id: "mission-2",
    image: "/vision/mission-customer-center.jpg",
    text: "Keeping the customer at the centre of all we do",
  },
  {
    id: "mission-3",
    image: "/vision/mission-cleanroom-tech.jpg",
    text: "Operating assets and executing projects at benchmark level through technology & innovation",
  },
  {
    id: "mission-4",
    image: "/vision/mission-sustainable-growth.jpg",
    text: "Sustainable growth with a focus on profitability and market leadership",
  },
];

export default function OurVisionPage() {
  const [missionIndex, setMissionIndex] = useState(0);

  const prevMission = () => {
    setMissionIndex((prev) => (prev > 0 ? prev - 1 : MISSION_CARDS.length - 1));
  };

  const nextMission = () => {
    setMissionIndex((prev) => (prev < MISSION_CARDS.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="bg-white text-slate-900 font-sans antialiased select-none">
      {/* ─────────────────────────────────────────────────────────────
          SECTION 1: HERO BANNER (MATCHES IMAGE 2 EXACTLY)
          ───────────────────────────────────────────────────────────── */}
      <section className="relative w-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] flex items-center bg-black overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/vision/hero-control-room.png"
            alt="Power grid control room - A future powered by purpose"
            fill
            priority
            className="object-cover object-right md:object-center"
            sizes="100vw"
          />
          {/* Cinematic Left Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 md:via-black/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 w-full">
          {/* Breadcrumb */}
          <div className="text-xs sm:text-sm text-slate-300 font-medium mb-4 sm:mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <Link href="/our-legacy" className="hover:text-white transition-colors">
              Who we are
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-white font-semibold">Our vision</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight text-white mb-4 sm:mb-5 leading-[1.15] max-w-3xl">
            A future powered by purpose and guided by values
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm lg:text-base text-slate-300 max-w-2xl leading-relaxed font-normal">
            Where customer-first energy solutions are strengthened by innovation and measured by the
            lives they empower
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: OUR MISSION (MATCHES IMAGE 8 EXACTLY)
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-white py-14 sm:py-20 lg:py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#032B28]">
              Our <span className="text-[#005952]">mission</span>
            </h2>

            {/* Carousel Arrow Controls */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevMission}
                className="w-8 h-8 sm:w-9 sm:h-9 border border-slate-300 rounded-xs flex items-center justify-center text-slate-600 hover:text-slate-900 hover:border-slate-800 transition-colors cursor-pointer"
                aria-label="Previous mission"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextMission}
                className="w-8 h-8 sm:w-9 sm:h-9 border border-slate-300 rounded-xs flex items-center justify-center text-slate-600 hover:text-slate-900 hover:border-slate-800 transition-colors cursor-pointer"
                aria-label="Next mission"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mission Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MISSION_CARDS.map((card, idx) => (
              <div
                key={card.id}
                className={`bg-white border border-[#D9D0BE]/80 rounded-xs overflow-hidden flex flex-col transition-all duration-300 hover:shadow-lg ${
                  idx === missionIndex ? "ring-2 ring-[#005952]/40" : ""
                }`}
              >
                {/* Card Image */}
                <div className="relative w-full aspect-[16/11] bg-slate-100 overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.text}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>

                {/* Card Text Content */}
                <div className="p-6 sm:p-7 flex-1 flex items-start">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 leading-snug">
                    {card.text}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: OUR VALUES - BENTO GRID (MATCHES IMAGE 9 EXACTLY)
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-[#121A18] py-16 sm:py-20 lg:py-24 text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Header */}
          <div className="mb-8 sm:mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
              Our <span className="text-[#00F2C2]">Values</span>
            </h2>
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-slate-300">
              SCALE -{" "}
              <span className="text-white font-bold">S</span>afety,{" "}
              <span className="text-white font-bold">C</span>are,{" "}
              <span className="text-white font-bold">A</span>gility,{" "}
              <span className="text-white font-bold">L</span>earning,{" "}
              <span className="text-white font-bold">E</span>thics
            </p>
          </div>

          {/* ── DESKTOP BENTO GRID (lg & above: pixel-exact match with Image 9) ── */}
          <div className="hidden lg:grid grid-cols-12 gap-2.5 items-stretch">
            
            {/* ROW 1:
                - Col 1-3: Safety Worker (100px) & Safety Harness (140px) stacked
                - Col 4-6: Safety Text Card (140px) & Agility Team Photo (140px)
                - Col 7-9: Care Sprout Photo (140px)
                - Col 10-12: Care Text Card (140px)
            */}

            {/* 1. Left Stack (Column 1): Safety Worker + Safety Harness */}
            <div className="col-span-3 flex flex-col gap-2.5">
              {/* Safety Photo 1: Worker on Rooftop */}
              <div className="relative w-full h-[120px] bg-slate-900 rounded-xs overflow-hidden">
                <Image
                  src="/vision/values-safety-rooftop.png"
                  alt="Safety - Technician working on solar rooftop"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Safety Photo 2: Harness Buckle */}
              <div className="relative w-full h-[160px] bg-slate-900 rounded-xs overflow-hidden">
                <Image
                  src="/vision/values-safety-harness.png"
                  alt="Safety - Close up of safety harness"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Learning Photo: Executive on Laptop */}
              <div className="relative w-full h-[160px] bg-slate-900 rounded-xs overflow-hidden">
                <Image
                  src="/vision/values-learning-laptop.png"
                  alt="Learning - Building future ready skill sets"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* 2. Column 2: Safety Card, Agility Team Photo, Learning Card */}
            <div className="col-span-3 flex flex-col gap-2.5">
              {/* Safety Text Card */}
              <div className="h-[160px] bg-[#011210] border border-[#0A2621] rounded-xs p-5 sm:p-6 flex flex-col justify-center">
                <h3 className="text-lg font-bold text-white mb-2">Safety</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  Safety is a core value over which no business objective can have a higher priority
                </p>
              </div>

              {/* Agility Photo 1: Team Meeting */}
              <div className="relative w-full h-[160px] bg-slate-900 rounded-xs overflow-hidden">
                <Image
                  src="/vision/values-agility-team.png"
                  alt="Agility - Team collaboration"
                  fill
                  className="object-cover"
                />
              </div>

              {/* Learning Text Card */}
              <div className="h-[120px] bg-[#011210] border border-[#0A2621] rounded-xs p-5 sm:p-6 flex flex-col justify-center">
                <h3 className="text-lg font-bold text-white mb-1.5">Learning</h3>
                <p className="text-xs text-slate-300 leading-relaxed font-normal">
                  Building future ready skill sets through e-learning platforms
                </p>
              </div>
            </div>

            {/* 3. Right Columns (Col 7 to 12): 6 columns divided into rows */}
            <div className="col-span-6 flex flex-col gap-2.5">
              
              {/* Top Row: Care Photo (40%) + Care Text Card (60%) */}
              <div className="grid grid-cols-12 gap-2.5 h-[160px]">
                {/* Care Photo: Plant Sprout in Hands */}
                <div className="col-span-5 relative w-full h-full bg-slate-900 rounded-xs overflow-hidden">
                  <Image
                    src="/vision/values-care-sprout.png"
                    alt="Care - Hands nurturing plant seedling"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Care Text Card */}
                <div className="col-span-7 bg-[#011210] border border-[#0A2621] rounded-xs p-5 sm:p-6 flex flex-col justify-center">
                  <h3 className="text-lg font-bold text-white mb-2">Care</h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    Care for stakeholders, our environment, customers and shareholders - both existing
                    and potential, our community and our people (our employees and partners)
                  </p>
                </div>
              </div>

              {/* Middle Row: Agility Text Card (65%) + Agility Hands Photo (35%) */}
              <div className="grid grid-cols-12 gap-2.5 h-[120px]">
                {/* Agility Text Card */}
                <div className="col-span-7 bg-[#011210] border border-[#0A2621] rounded-xs p-5 sm:p-6 flex flex-col justify-center">
                  <h3 className="text-lg font-bold text-white mb-1.5">Agility</h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    Speed, responsiveness and being proactive, achieved through collaboration and
                    empowering employees
                  </p>
                </div>

                {/* Agility Photo 2: Hands on plans */}
                <div className="col-span-5 relative w-full h-full bg-slate-900 rounded-xs overflow-hidden">
                  <Image
                    src="/vision/values-agility-hands.png"
                    alt="Agility - Collaborative planning"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Bottom Row: Ethics Photo (40%) + Ethics Text Card (60%) */}
              <div className="grid grid-cols-12 gap-2.5 h-[160px]">
                {/* Ethics Photo: Recycling Plastic Bottle */}
                <div className="col-span-5 relative w-full h-full bg-slate-900 rounded-xs overflow-hidden">
                  <Image
                    src="/vision/values-ethics-recycling.png"
                    alt="Ethics - Environmental recycling"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Ethics Text Card */}
                <div className="col-span-7 bg-[#011210] border border-[#0A2621] rounded-xs p-5 sm:p-6 flex flex-col justify-center">
                  <h3 className="text-lg font-bold text-white mb-2">Ethics</h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    Achieve the most admired standards of ethics, through integrity and mutual trust
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* ── MOBILE / TABLET RESPONSIVE CARDS (< lg) ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:hidden">
            {/* Value 1: Safety */}
            <div className="bg-[#011210] border border-[#0A2621] rounded-xs overflow-hidden flex flex-col">
              <div className="grid grid-cols-2 gap-1 h-44">
                <div className="relative w-full h-full">
                  <Image
                    src="/vision/values-safety-rooftop.png"
                    alt="Safety rooftop"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative w-full h-full">
                  <Image
                    src="/vision/values-safety-harness.png"
                    alt="Safety harness"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-lg font-bold text-white mb-2">Safety</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Safety is a core value over which no business objective can have a higher priority
                </p>
              </div>
            </div>

            {/* Value 2: Care */}
            <div className="bg-[#011210] border border-[#0A2621] rounded-xs overflow-hidden flex flex-col">
              <div className="relative w-full h-44">
                <Image
                  src="/vision/values-care-sprout.png"
                  alt="Care seedling"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-lg font-bold text-white mb-2">Care</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Care for stakeholders, our environment, customers and shareholders - both existing
                  and potential, our community and our people (our employees and partners)
                </p>
              </div>
            </div>

            {/* Value 3: Agility */}
            <div className="bg-[#011210] border border-[#0A2621] rounded-xs overflow-hidden flex flex-col">
              <div className="grid grid-cols-2 gap-1 h-44">
                <div className="relative w-full h-full">
                  <Image
                    src="/vision/values-agility-team.png"
                    alt="Agility team"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative w-full h-full">
                  <Image
                    src="/vision/values-agility-hands.png"
                    alt="Agility collaboration"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-lg font-bold text-white mb-2">Agility</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Speed, responsiveness and being proactive, achieved through collaboration and
                  empowering employees
                </p>
              </div>
            </div>

            {/* Value 4: Learning */}
            <div className="bg-[#011210] border border-[#0A2621] rounded-xs overflow-hidden flex flex-col">
              <div className="relative w-full h-44">
                <Image
                  src="/vision/values-learning-laptop.png"
                  alt="Learning e-learning"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-lg font-bold text-white mb-2">Learning</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Building future ready skill sets through e-learning platforms
                </p>
              </div>
            </div>

            {/* Value 5: Ethics */}
            <div className="bg-[#011210] border border-[#0A2621] rounded-xs overflow-hidden flex flex-col sm:col-span-2">
              <div className="relative w-full h-44">
                <Image
                  src="/vision/values-ethics-recycling.png"
                  alt="Ethics environmental responsibility"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-center">
                <h3 className="text-lg font-bold text-white mb-2">Ethics</h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Achieve the most admired standards of ethics, through integrity and mutual trust
                </p>
              </div>
            </div>
          </div>

          {/* Bottom CTA Banner */}
          <div className="mt-12 sm:mt-16 p-6 sm:p-8 bg-[#011210] border border-[#0A2621] rounded-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white mb-1">
                Committed to powering a brighter, sustainable tomorrow
              </h4>
              <p className="text-xs text-slate-300">
                Partner with us in delivering clean energy, smart infrastructure, and ethical growth.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#005952] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#00F2C2] hover:text-[#032B28] transition-colors shrink-0"
            >
              <span>CONNECT WITH US</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
