"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, QrCode, Mail, HelpCircle, Smartphone } from "lucide-react";

export default function AppDownloadSection() {
  return (
    <section className="bg-[#04151F] text-white py-16 sm:py-24 border-b border-[#082a3d] relative overflow-hidden">
      {/* Subtle background ambient curves */}
      <div className="absolute right-0 top-0 w-[500px] h-[500px] border border-[#00d4ff]/10 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* ── TOP: CONNECT WITH OUR EXPERTS ── */}
        <div className="border-b border-[#00d4ff]/20 pb-12 mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-2">
            Connect with our <span className="text-[#00F2C2]">experts</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            Welcome to the EZ CHARGE family. Let the journey commence for the best overall EV Experience.
          </p>

          <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm text-slate-300 font-medium">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-[#00F2C2] hover:underline"
            >
              <HelpCircle className="w-4 h-4" />
              <span>Visit our Help and Support center</span>
            </Link>
            <span className="text-slate-600 hidden sm:inline">|</span>
            <a
              href="mailto:support@vloxia.in"
              className="inline-flex items-center gap-2 hover:text-[#00F2C2] transition-colors"
            >
              <Mail className="w-4 h-4 text-[#00F2C2]" />
              <span>Email: support@vloxia.in</span>
            </a>
          </div>
        </div>

        {/* ── BOTTOM: APP PROMOTION & QR CODE ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Smartphone Mockup with QR Code */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="w-[280px] sm:w-[320px] rounded-[36px] bg-[#020e17] border-4 border-slate-700/80 p-5 shadow-2xl relative flex flex-col items-center text-center">
              {/* Phone Speaker Notch */}
              <div className="w-24 h-4 bg-slate-800 rounded-full mb-6" />

              <div className="mb-4">
                <span className="text-xs font-bold tracking-widest text-[#00F2C2] uppercase block">
                  VLOXIA
                </span>
                <span className="text-sm font-extrabold tracking-wider text-white">
                  EZ CHARGE
                </span>
              </div>

              {/* QR Code Container */}
              <div className="bg-white p-4 rounded-xl shadow-inner mb-6 flex flex-col items-center justify-center">
                {/* Stylized QR Code SVG */}
                <div className="w-44 h-44 bg-white flex items-center justify-center text-slate-950">
                  <QrCode className="w-40 h-40" />
                </div>
              </div>

              <p className="text-xs text-slate-300 font-medium leading-relaxed px-4">
                Scan the QR Code to <br />
                <span className="text-[#00F2C2] font-bold">instantly download the app</span>
              </p>

              {/* Phone Home Bar */}
              <div className="w-28 h-1 bg-slate-600 rounded-full mt-6" />
            </div>
          </div>

          {/* Right: Description & Store Download Buttons */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
              Power up with the <br />
              <span className="text-[#00F2C2]">EZ CHARGE App</span>
            </h3>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-xl">
              Ease your EV journey with the VLOXIA EV app, EZ CHARGE! See EV charging stations in real-time,
              snag an EV charger slot, and pay online all with a few taps on this top EV charging app India users trust.
              Download the EZ Charge app now.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                className="inline-flex items-center gap-3 px-6 py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-[#00F2C2]/10 transition-all duration-200 group"
              >
                <span>PLAY STORE</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/shop"
                className="inline-flex items-center gap-3 px-6 py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-[#00F2C2]/10 transition-all duration-200 group"
              >
                <span>APP STORE</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
