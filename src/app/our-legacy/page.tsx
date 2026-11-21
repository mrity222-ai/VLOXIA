import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function OurLegacyPage() {
  return (
    <div className="bg-white text-slate-900 font-sans antialiased select-none">
      {/* ─────────────────────────────────────────────────────────────
          SECTION 1: HERO BANNER (MATCHES IMAGE 1 & 2 EXACTLY)
          ───────────────────────────────────────────────────────────── */}
      <section className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-center bg-black overflow-hidden">
        {/* Background Photo */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/legacy/hero-bg.png"
            alt="Yesterday's pioneers. Today's clean-power architects"
            fill
            priority
            className="object-cover object-right"
            sizes="100vw"
          />
          {/* Deep Cinematic Left Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 md:via-black/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 sm:py-20 lg:py-24 w-full">
          {/* Breadcrumb */}
          <div className="text-xs sm:text-sm text-slate-300 font-medium mb-3 sm:mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-white font-semibold">Who we are</span>
          </div>

          {/* Headline */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-3 sm:mb-4 leading-[1.15] max-w-3xl">
            Yesterday’s pioneers. Today’s
            <br className="hidden sm:inline" /> clean-power architects
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm lg:text-base text-slate-300 max-w-2xl leading-relaxed font-normal">
            A legacy that didn’t stop at history. It started building a sustainable tomorrow
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: "POWERING WITH PURPOSE" (MATCHES IMAGE 3)
          ───────────────────────────────────────────────────────────── */}
      <section className="relative bg-white py-10 sm:py-16 lg:py-20 overflow-hidden">
        {/* Subtle Decorative Geometric Arcs */}
        <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-slate-100 pointer-events-none" />
        <div className="absolute top-1/2 left-28 -translate-y-1/2 w-[380px] h-[380px] rounded-full border border-slate-100 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Title */}
          <div className="mb-6 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              Powering with <span className="text-[#005952]">purpose</span>
            </h2>
          </div>

          {/* Asymmetric 4 Photo Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Left Card: Vision (Earth Globe) */}
            <div className="md:col-span-4 relative min-h-[260px] sm:min-h-[320px] rounded-none overflow-hidden group shadow-xs">
              <Image
                src="/legacy/vision.png"
                alt="Vision"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <div className="w-10 h-0.5 bg-[#00D09C] mb-2" />
                <h3 className="text-white font-bold text-base sm:text-lg">Vision</h3>
              </div>
            </div>

            {/* Middle Column: Values (Top) + Code of Conduct (Bottom) */}
            <div className="md:col-span-4 flex flex-col gap-5 sm:gap-6">
              {/* Values Card */}
              <div className="relative min-h-[160px] sm:min-h-[180px] rounded-none overflow-hidden group shadow-xs flex-1">
                <Image
                  src="/legacy/values.png"
                  alt="Values"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 z-10">
                  <div className="w-10 h-0.5 bg-[#00D09C] mb-2" />
                  <h3 className="text-white font-bold text-base sm:text-lg">Values</h3>
                </div>
              </div>

              {/* Code of Conduct Card */}
              <div className="relative min-h-[160px] sm:min-h-[180px] rounded-none overflow-hidden group shadow-xs flex-1">
                <Image
                  src="/legacy/code-of-conduct.png"
                  alt="Code of conduct"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 z-10">
                  <div className="w-10 h-0.5 bg-[#00D09C] mb-2" />
                  <h3 className="text-white font-bold text-base sm:text-lg">Code of conduct</h3>
                </div>
              </div>
            </div>

            {/* Right Card: Mission (Tall Corporate Building) */}
            <div className="md:col-span-4 relative min-h-[260px] sm:min-h-[360px] rounded-none overflow-hidden group shadow-xs">
              <Image
                src="/legacy/mission.png"
                alt="Mission"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <div className="w-10 h-0.5 bg-[#00D09C] mb-2" />
                <h3 className="text-white font-bold text-base sm:text-lg">Mission</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: "REACHING FOR ENDLESS GROWTH" (MATCHES IMAGE 4)
          ───────────────────────────────────────────────────────────── */}
      <section className="relative bg-[#FAF7F2] text-slate-900 border-t border-b border-[#ece6db] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Column: Metrics Grid & Copy */}
            <div className="lg:col-span-7 p-4 sm:p-8 lg:p-14 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-3">
                  Reaching for endless <span className="text-[#005952]">growth</span>
                </h2>
                <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mb-8 sm:mb-10 max-w-xl font-normal">
                  For over a hundred years, we have been a part of India&apos;s growth story. Through these years, our goal has been to provide the nation with the power it needs to fuel the next great endeavor in sight
                </p>

                {/* 3x3 Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-6 sm:gap-y-8 gap-x-4 sm:gap-x-6">
                  {/* Metric 1 */}
                  <div>
                    <div className="text-lg sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      8,385 MW
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Clean & green energy*
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      *Including in Pipeline
                    </div>
                  </div>

                  {/* Metric 2 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      7,311 Ckms
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Transmission capacity*
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      *Including in Pipeline
                      <br />*Including under construction
                    </div>
                  </div>

                  {/* Metric 3 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      5,729 MW
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Solar Capacity
                    </div>
                  </div>

                  {/* Metric 4 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      13 Mn
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Total distribution customers served
                    </div>
                  </div>

                  {/* Metric 5 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      7,894 Ckms
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Transmission capacity**
                    </div>
                  </div>

                  {/* Metric 6 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      49%
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Clean and green energy portfolio
                    </div>
                  </div>

                  {/* Metric 7 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      7 GW
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Operational Capacity
                    </div>
                  </div>

                  {/* Metric 8 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      5,600
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Public EV charging points
                    </div>
                  </div>

                  {/* Metric 9 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      17,000
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Lives made smarter with EZ HOME
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 5 Vertical Stacked Sector Cards with Cyan [ → ] */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#ece6db]">
              {/* Card 1: Transmission */}
              <div className="relative h-28 sm:h-32 w-full overflow-hidden group border-b border-[#ece6db]">
                <Image
                  src="/legacy/sector-transmission.png"
                  alt="Transmission"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 px-6 sm:px-8 flex items-center justify-between z-10">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight">
                    Transmission
                  </h3>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#00F2C2] text-slate-950 flex items-center justify-center font-bold text-sm shadow-md transition-transform group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Card 2: Distribution */}
              <div className="relative h-28 sm:h-32 w-full overflow-hidden group border-b border-[#ece6db]">
                <Image
                  src="/legacy/sector-distribution.png"
                  alt="Distribution"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 px-6 sm:px-8 flex items-center justify-between z-10">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight">
                    Distribution
                  </h3>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#00F2C2] text-slate-950 flex items-center justify-center font-bold text-sm shadow-md transition-transform group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Card 3: EZ CHARGE */}
              <div className="relative h-28 sm:h-32 w-full overflow-hidden group border-b border-[#ece6db]">
                <Image
                  src="/legacy/sector-ezcharge.png"
                  alt="EZ CHARGE"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 px-6 sm:px-8 flex items-center justify-between z-10">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight">
                    EZ CHARGE
                  </h3>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#00F2C2] text-slate-950 flex items-center justify-center font-bold text-sm shadow-md transition-transform group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Card 4: EZ HOME */}
              <div className="relative h-28 sm:h-32 w-full overflow-hidden group border-b border-[#ece6db]">
                <Image
                  src="/legacy/sector-ezhome.png"
                  alt="EZ HOME"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 px-6 sm:px-8 flex items-center justify-between z-10">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight">
                    EZ HOME
                  </h3>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#00F2C2] text-slate-950 flex items-center justify-center font-bold text-sm shadow-md transition-transform group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Card 5: Energy as a Service */}
              <div className="relative h-28 sm:h-32 w-full overflow-hidden group">
                <Image
                  src="/legacy/sector-energy-service.png"
                  alt="Energy as a Service"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 px-6 sm:px-8 flex items-center justify-between z-10">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight">
                    Energy as a Service
                  </h3>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#00F2C2] text-slate-950 flex items-center justify-center font-bold text-sm shadow-md transition-transform group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
