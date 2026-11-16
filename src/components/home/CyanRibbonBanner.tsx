"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface CyanRibbonBannerProps {
  title: string;
  buttonText: string;
  buttonHref: string;
  variant?: "electric-cyan" | "deep-teal" | "bright-teal";
}

export default function CyanRibbonBanner({
  title,
  buttonText,
  buttonHref,
  variant = "electric-cyan",
}: CyanRibbonBannerProps) {
  const bgStyles = {
    "electric-cyan": "bg-[#00F2C2] text-slate-950",
    "deep-teal": "bg-[#00A3B4] text-white",
    "bright-teal": "bg-[#00B4C6] text-slate-950",
  }[variant];

  const buttonStyles = {
    "electric-cyan":
      "border-slate-950 text-slate-950 hover:bg-slate-950 hover:text-[#00F2C2]",
    "deep-teal":
      "border-white text-white hover:bg-white hover:text-[#00A3B4]",
    "bright-teal":
      "border-slate-950 text-slate-950 hover:bg-slate-950 hover:text-[#00B4C6]",
  }[variant];

  return (
    <section className={`relative overflow-hidden py-6 sm:py-7 ${bgStyles} transition-colors select-none`}>
      {/* Subtle diamond decorative pattern matching reference */}
      <div className="absolute inset-0 opacity-15 pointer-events-none bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:16px_16px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <h4 className="text-lg sm:text-2xl font-bold tracking-tight text-center sm:text-left">
          {title}
        </h4>

        <Link
          href={buttonHref}
          className={`shrink-0 inline-flex items-center gap-2 px-6 py-2 border text-xs sm:text-sm font-semibold tracking-wider uppercase transition-all duration-200 group ${buttonStyles}`}
        >
          <span>{buttonText}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
