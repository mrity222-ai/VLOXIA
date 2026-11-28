"use client";

import React from "react";
import Link from "next/link";
import { Mail, Play, QrCode } from "lucide-react";

export default function AppDownloadSection() {
  return (
    <section className="bg-[#011B20] text-white border-t border-[#04333A] select-none relative overflow-hidden">
      {/* ── 1. MAIN APP DOWNLOAD & EXPERT CONNECT CONTAINER ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-10 sm:pt-16 pb-0 relative">
        {/* Subtle background ambient curves behind the phone */}
        <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-[540px] h-[540px] border border-white/5 rounded-full pointer-events-none hidden md:block" />

        {/* Scattered Diamond Particle Accents on Top Right */}
        <div className="absolute right-8 top-10 pointer-events-none opacity-20 hidden lg:block">
          <div className="flex flex-col gap-3 items-end">
            <div className="flex gap-2">
              <div className="w-2.5 h-2.5 bg-[#00F2C2] rotate-45" />
              <div className="w-2 h-2 bg-[#00F2C2] rotate-45" />
            </div>
            <div className="flex gap-2.5 mr-4">
              <div className="w-3 h-3 bg-[#00F2C2] rotate-45" />
              <div className="w-2 h-2 bg-[#00F2C2] rotate-45" />
              <div className="w-2.5 h-2.5 bg-[#00F2C2] rotate-45" />
            </div>
            <div className="flex gap-2 mr-2">
              <div className="w-2 h-2 bg-[#00F2C2] rotate-45" />
              <div className="w-3 h-3 bg-[#00F2C2] rotate-45" />
            </div>
          </div>
        </div>

        {/* ── TOP: CONNECT WITH OUR EXPERTS ── */}
        <div className="pb-8 sm:pb-12 border-b border-[#04333A]">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-2 sm:mb-3">
            Connect with our <span className="text-[#00F2C2]">experts</span>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm lg:text-base leading-relaxed mb-4 max-w-3xl font-normal">
            Welcome to the EZ CHARGE family. Let the journey commence for the best overall EV Experience
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-5 text-xs sm:text-sm font-medium">
            <Link
              href="/contact"
              className="text-[#00F2C2] underline underline-offset-2 hover:text-white transition-colors"
            >
              Visit our Help and Support center
            </Link>
            <span className="text-slate-400">|</span>
            <a
              href="mailto:evsupport@tatapower.com"
              className="inline-flex items-center gap-1.5 text-slate-200 hover:text-[#00F2C2] transition-colors"
            >
              <Mail className="w-4 h-4 text-white shrink-0" />
              <span>Email: <span className="text-[#00F2C2] underline underline-offset-2">evsupport@tatapower.com</span></span>
            </a>
          </div>
        </div>

        {/* ── MIDDLE: SMARTPHONE QR MOCKUP & APP DETAILS ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pt-8 sm:pt-12">
          {/* Phone Mockup with Real QR Code */}
          <div className="lg:col-span-5 order-2 lg:order-1 flex justify-center lg:justify-start lg:pl-4">
            <div className="w-[240px] sm:w-[290px] pt-4 px-3.5 pb-0 rounded-t-[36px] bg-[#0c1824] border-t-[3px] border-x-[3px] border-slate-700/60 shadow-2xl flex flex-col items-center select-none mb-0 lg:-mb-12 z-10 relative">
              {/* Phone Speaker Notch */}
              <div className="w-20 sm:w-24 h-3.5 sm:h-4 bg-black rounded-b-xl mb-3 flex items-center justify-center">
                <div className="w-8 h-1 bg-slate-800 rounded-full" />
              </div>

              {/* Phone Screen Container with Exact Deep Royal Blue Gradient */}
              <div className="w-full bg-gradient-to-b from-[#0F325E] to-[#0A2240] rounded-t-2xl pt-4 px-4 pb-6 sm:pb-8 flex flex-col items-center text-center">
                <div className="mb-3 text-center">
                  <span className="text-[11px] font-black tracking-widest text-white uppercase block">
                    TATA POWER
                  </span>
                  <span className="text-xs font-black tracking-widest text-[#00F2C2] uppercase block">
                    EZ CHARGE
                  </span>
                </div>

                {/* QR Code Container in White Box */}
                <div className="bg-white p-2.5 rounded-lg shadow-md mb-3 flex items-center justify-center">
                  <QrCode className="w-24 h-24 sm:w-32 sm:h-32 text-black" strokeWidth={1.5} />
                </div>

                <p className="text-[11px] sm:text-xs text-slate-100 font-medium leading-tight">
                  Scan the QR Code to <br />
                  instantly download the app
                </p>
              </div>
            </div>
          </div>

          {/* Title, Description & Store Download Buttons */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center pb-4 sm:pb-12 lg:pb-16">
            <h3 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-white mb-3 sm:mb-4 leading-tight">
              Power up with the <span className="text-[#00F2C2]">EZ CHARGE App</span>
            </h3>

            <p className="text-slate-300 text-xs sm:text-sm lg:text-base leading-relaxed mb-6 sm:mb-8 max-w-xl font-normal">
              Ease your EV journey with the Tata Power EV app, EZ CHARGE! See EV charging stations
              in real-time, snag an EV charger, and pay online all with a few taps on this top EV
              charging app India users trust. Download the EZ Charge app now.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="https://play.google.com/store/apps/details?id=com.tatapower.evapp&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-7 py-2.5 sm:py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-white/5 transition-all group"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>PLAY STORE</span>
                <span className="text-[#00F2C2] font-bold transition-transform group-hover:translate-x-1">→</span>
              </a>

              <a
                href="https://apps.apple.com/in/app/tata-power-ez-charge/id1496350476"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 sm:gap-2.5 px-5 sm:px-7 py-2.5 sm:py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-white/5 transition-all group"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.89c.63-.78 1.06-1.85.95-2.93-.92.04-2.07.63-2.73 1.4-.58.68-1.09 1.77-.96 2.83 1.04.08 2.11-.53 2.74-1.3" />
                </svg>
                <span>APP STORE</span>
                <span className="text-[#00F2C2] font-bold transition-transform group-hover:translate-x-1">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* ── 2. BOTTOM CYAN RIBBON: SPARK YOUR CURIOSITY (EXACT COLOR & STYLING #00AABB) ── */}
      <div className="w-full bg-[#00AABB] text-[#182020] py-4 sm:py-5 px-4 sm:px-6 lg:px-12 relative overflow-hidden z-20">
        {/* Subtle decorative rotated diamond pattern on left edge */}
        <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-2 opacity-35 pointer-events-none">
          <div className="w-2 h-2 bg-[#011B20] rotate-45" />
          <div className="w-3 h-3 bg-[#011B20] rotate-45" />
          <div className="w-2.5 h-2.5 bg-[#011B20] rotate-45" />
          <div className="w-1.5 h-1.5 bg-[#011B20] rotate-45" />
        </div>

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm sm:text-base lg:text-lg font-bold tracking-tight text-[#182020] text-center sm:text-left">
            Spark your CURIOSITY - Visit the EV Curious zone
          </p>

          <Link
            href="/solutions/ev-charging"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 border border-[#182020] text-[#182020] hover:bg-[#182020] hover:text-white transition-all text-xs font-bold uppercase tracking-wider shrink-0 rounded-none cursor-pointer"
          >
            <span>CLICK HERE</span>
            <span className="font-bold">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
