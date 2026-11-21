"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

interface CalculatorHeroProps {
  breadcrumbs: Array<{ label: string; href?: string }>;
  titlePrefix: string;
  titleHighlight: string;
  subtitle: string;
  badge?: string;
}

export default function CalculatorHero({
  breadcrumbs,
  titlePrefix,
  titleHighlight,
  subtitle,
  badge,
}: CalculatorHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#020E17] text-white border-b border-slate-800/80 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 select-none">
      {/* Background Subtle Floating Rhomboid Polygons with Gentle Levitation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <motion.svg
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-0 top-0 h-full w-2/3 max-w-2xl opacity-20 transform translate-x-12 -translate-y-6"
          viewBox="0 0 600 400"
          fill="none"
        >
          <polygon points="450,40 510,90 470,160 410,110" fill="#00F2C2" opacity="0.35" />
          <polygon points="520,120 570,160 540,220 490,180" fill="#00d4ff" opacity="0.25" />
          <polygon points="380,180 430,220 400,280 350,240" fill="#00F2C2" opacity="0.2" />
          <polygon points="460,240 520,290 480,360 420,310" fill="#00d4ff" opacity="0.3" />
          <polygon points="280,80 320,120 290,170 250,130" fill="#00F2C2" opacity="0.15" />
        </motion.svg>

        {/* Ambient Radial Gradient Glow */}
        <div className="absolute -top-32 right-1/4 w-96 h-96 bg-[#00F2C2]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-10 w-72 h-72 bg-[#005952]/15 rounded-full blur-2xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Breadcrumb Hierarchy */}
        <nav aria-label="Breadcrumb" className="mb-4 sm:mb-6 flex items-center flex-wrap gap-2 text-[11px] sm:text-xs font-semibold tracking-widest text-slate-400 uppercase">
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={crumb.label}>
              {idx > 0 && <span className="text-slate-600">/</span>}
              {crumb.href ? (
                <Link
                  href={crumb.href}
                  className="hover:text-[#00F2C2] transition-colors"
                >
                  {crumb.label}
                </Link>
              ) : (
                <span className="text-slate-300">{crumb.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>

        {/* Floating Authority / Scheme Badge (Step 5: Levitation) */}
        {badge && (
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#003B33] border border-[#00F2C2]/40 text-[#00F2C2] text-xs font-semibold tracking-wide mb-4 shadow-sm"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#00F2C2] animate-pulse" />
            <span>{badge}</span>
          </motion.div>
        )}

        {/* Headline with Distinctive Dual-Tone Accent (Step 2: Scroll Reveal) */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 sm:mb-6 max-w-4xl leading-[1.15]"
        >
          <span>{titlePrefix} </span>
          <span className="text-[#00F2C2]">{titleHighlight}</span>
        </motion.h1>

        {/* Subtitle with Fade & Slide */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.15, ease: "easeOut" }}
          className="text-slate-300 text-sm sm:text-base md:text-lg max-w-2xl leading-relaxed font-normal"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
