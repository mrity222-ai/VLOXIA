"use client";

import React from "react";
import { motion } from "framer-motion";
import { Zap, Sun, BatteryCharging, Award, ShieldCheck, Sparkles } from "lucide-react";

const MARQUEE_ITEMS = [
  { text: "5,500+ Public EV Stations Across India", icon: Zap },
  { text: "₹78,000 PM Surya Ghar Direct Central Subsidy", icon: Sun },
  { text: "Automotive-Grade LiFePO4 BESS Storage", icon: BatteryCharging },
  { text: "100% Authentic VLOXIA Certified EPC", icon: ShieldCheck },
  { text: "15-Minute Ultra Fast DC Highway Corridors", icon: Award },
  { text: "SEBI BRSR & Net-Zero ESG Reporting Compliant", icon: Sparkles },
];

export default function Marquee() {
  return (
    <div className="relative overflow-hidden w-full bg-[#031521] border-y border-slate-800/80 py-3.5 select-none z-10">
      {/* Subtle edge fades */}
      <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-[#031521] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-[#031521] to-transparent z-10 pointer-events-none" />

      <div className="flex whitespace-nowrap">
        <motion.div
          className="flex items-center space-x-8 sm:space-x-12 shrink-0"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 32, ease: "linear" }}
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-bold tracking-wide text-slate-200">
                <Icon className="w-4 h-4 text-[#00F2C2] shrink-0" />
                <span>{item.text}</span>
                <span className="text-slate-600 ml-4">•</span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
