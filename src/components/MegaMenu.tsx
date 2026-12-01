"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Accessibility, X, ArrowRight, ChevronDown } from "lucide-react";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenSearch?: () => void;
}

interface MenuCard {
  title: string;
  href: string;
  illustration: React.ReactNode;
}

interface MenuCategory {
  id: string;
  label: string;
  cards: MenuCard[];
}

export default function MegaMenu({ isOpen, onClose, onOpenSearch }: MegaMenuProps) {
  const [activeCategory, setActiveCategory] = useState<string>("who-we-are");
  const [mobileOpenCategory, setMobileOpenCategory] = useState<string | null>("what-we-do");

  // Prevent background scrolling while open & allow ESC to close
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "";
        window.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // ─────────────────────────────────────────────────────────────
  // NEON MINT VECTOR ILLUSTRATIONS (MATCHING SCREENSHOT STYLE)
  // ─────────────────────────────────────────────────────────────

  // 1. Infinity Loop / Roadmap (Our Legacy)
  const LegacyIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      {/* Ground arc */}
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Infinity Path */}
      <path
        d="M 45 48 C 30 48 20 58 20 66 C 20 74 30 80 44 80 C 62 80 75 58 88 48 C 102 38 116 38 126 44 C 138 52 138 66 128 74 C 118 80 102 78 88 64"
        strokeLinecap="round"
      />
      {/* Node Circles */}
      <circle cx="36" cy="62" r="4.5" fill="#004D40" stroke="#00F2C2" strokeWidth="1.5" />
      <circle cx="80" cy="54" r="3.5" fill="#00F2C2" />
      <circle cx="124" cy="56" r="4.5" fill="#004D40" stroke="#00F2C2" strokeWidth="1.5" />
      <circle cx="132" cy="70" r="2.5" fill="#00F2C2" />
      {/* Subtle Milestone Marks */}
      <line x1="36" y1="50" x2="36" y2="44" stroke="#00F2C2" strokeOpacity="0.7" />
      <line x1="124" y1="44" x2="124" y2="38" stroke="#00F2C2" strokeOpacity="0.7" />
    </svg>
  );

  // 2. Classical Heritage Building / Temple (Our Story)
  const StoryIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      {/* Ground arc */}
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Pediment (Triangle Roof) */}
      <polygon points="40,36 80,18 120,36" stroke="#00F2C2" strokeWidth="2" fill="#004D40" fillOpacity="0.4" />
      {/* Entablature */}
      <rect x="36" y="36" width="88" height="6" stroke="#00F2C2" strokeWidth="1.5" fill="#002B24" />
      {/* 4 Classical Columns */}
      <line x1="48" y1="42" x2="48" y2="70" strokeWidth="2.5" />
      <line x1="68" y1="42" x2="68" y2="70" strokeWidth="2.5" />
      <line x1="92" y1="42" x2="92" y2="70" strokeWidth="2.5" />
      <line x1="112" y1="42" x2="112" y2="70" strokeWidth="2.5" />
      {/* Base Steps */}
      <rect x="32" y="70" width="96" height="5" stroke="#00F2C2" strokeWidth="1.5" fill="#002B24" />
      <rect x="28" y="75" width="104" height="5" stroke="#00F2C2" strokeWidth="1.5" fill="#002B24" />
      {/* Forward Arrow */}
      <path d="M 130 54 L 146 54 M 140 48 L 146 54 L 140 60" stroke="#00F2C2" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );

  // 3. Glowing Lightbulb & Visionary Balloons (Our Vision)
  const VisionIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      {/* Ground arc */}
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Center Lightbulb */}
      <path
        d="M 70 54 C 64 50 62 42 66 34 C 70 26 82 24 88 30 C 94 36 94 46 88 52 C 86 54 84 58 84 64 L 74 64 C 74 58 72 56 70 54 Z"
        stroke="#00F2C2"
        strokeWidth="1.75"
        fill="#004D40"
        fillOpacity="0.3"
      />
      {/* Filament */}
      <path d="M 76 42 Q 79 36 82 42 Q 85 48 88 42" stroke="#00F2C2" strokeWidth="1.25" />
      <line x1="74" y1="67" x2="84" y2="67" strokeWidth="1.5" />
      <line x1="76" y1="70" x2="82" y2="70" strokeWidth="1.5" />
      {/* Left Small Hot-Air Balloon */}
      <circle cx="44" cy="48" r="9" strokeWidth="1.5" />
      <polygon points="38,53 50,53 46,62 42,62" strokeWidth="1" />
      <rect x="42.5" y="63" width="3" height="3" strokeWidth="1" />
      {/* Right Small Hot-Air Balloon */}
      <circle cx="114" cy="46" r="10" strokeWidth="1.5" />
      <polygon points="107,52 121,52 116,62 112,62" strokeWidth="1" />
      <rect x="112.5" y="63" width="3" height="3" strokeWidth="1" />
    </svg>
  );

  // 4. Clean-Power Architects & Fleet Flight (About VLOXIA)
  const AboutIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      {/* Ground arc */}
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Paper planes in formation */}
      <path d="M 40 68 L 74 52 L 52 56 Z" stroke="#00F2C2" strokeWidth="1.5" fill="#004D40" fillOpacity="0.4" />
      <path d="M 64 54 L 98 38 L 76 42 Z" stroke="#00F2C2" strokeWidth="1.75" fill="#005952" fillOpacity="0.5" />
      <path d="M 88 40 L 126 22 L 102 28 Z" stroke="#00F2C2" strokeWidth="2" fill="#00F2C2" fillOpacity="0.25" />
      <path d="M 116 52 L 142 38 L 124 42 Z" stroke="#00F2C2" strokeWidth="1.5" fill="#004D40" fillOpacity="0.4" />
      {/* Dashed flight trail */}
      <path d="M 28 74 Q 50 68 88 40" stroke="#00F2C2" strokeDasharray="3 3" strokeOpacity="0.6" strokeWidth="1" />
    </svg>
  );

  // 5. Curved Innovation Tower & Telemetry (Our Approach)
  const ApproachIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      {/* Ground arc */}
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Futuristic Curved Skyscraper */}
      <path
        d="M 58 78 L 58 38 Q 62 18 84 18 L 84 78 Z"
        stroke="#00F2C2"
        strokeWidth="2"
        fill="#003D33"
        fillOpacity="0.4"
      />
      {/* Horizontal floor louvers */}
      <line x1="62" y1="28" x2="80" y2="28" strokeWidth="1" />
      <line x1="62" y1="36" x2="80" y2="36" strokeWidth="1" />
      <line x1="62" y1="44" x2="80" y2="44" strokeWidth="1" />
      <line x1="62" y1="52" x2="80" y2="52" strokeWidth="1" />
      <line x1="62" y1="60" x2="80" y2="60" strokeWidth="1" />
      <line x1="62" y1="68" x2="80" y2="68" strokeWidth="1" />
      {/* Telemetry wave rings on right */}
      <path d="M 94 40 Q 104 50 94 60" stroke="#00F2C2" strokeWidth="1.5" />
      <path d="M 102 32 Q 116 50 102 68" stroke="#00F2C2" strokeWidth="1.5" />
      <path d="M 110 24 Q 128 50 110 76" stroke="#00F2C2" strokeOpacity="0.6" strokeWidth="1.25" />
    </svg>
  );

  // 6. EV Fast Charger Kiosk (EV Charging)
  const EVIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      {/* Ground arc */}
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Charging Station Kiosk */}
      <rect x="52" y="24" width="34" height="54" rx="3" stroke="#00F2C2" strokeWidth="2" fill="#003D33" fillOpacity="0.4" />
      {/* Screen */}
      <rect x="59" y="32" width="20" height="14" rx="1.5" stroke="#00F2C2" strokeWidth="1.25" fill="#001F1A" />
      {/* Bolt on screen */}
      <path d="M 70 34 L 66 40 L 70 40 L 68 44" stroke="#00F2C2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Cable loop */}
      <path d="M 86 38 C 104 38 108 66 94 66 L 94 58" stroke="#00F2C2" strokeWidth="2" strokeLinecap="round" />
      {/* Charging Gun */}
      <rect x="92" y="52" width="7" height="12" rx="1.5" stroke="#00F2C2" strokeWidth="1.5" fill="#00F2C2" fillOpacity="0.4" />
    </svg>
  );

  // 7. Solar Array & Sun (Solar Energy)
  const SolarIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      {/* Ground arc */}
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Sun in top right */}
      <circle cx="118" cy="28" r="9" stroke="#00F2C2" strokeWidth="1.75" fill="#005952" fillOpacity="0.4" />
      <line x1="118" y1="14" x2="118" y2="10" strokeWidth="1.5" />
      <line x1="132" y1="28" x2="136" y2="28" strokeWidth="1.5" />
      <line x1="128" y1="38" x2="132" y2="42" strokeWidth="1.5" />
      <line x1="104" y1="28" x2="100" y2="28" strokeWidth="1.5" />
      {/* Solar Panel (Angled Perspective) */}
      <polygon points="34,74 60,44 114,44 88,74" stroke="#00F2C2" strokeWidth="2" fill="#003D33" fillOpacity="0.4" />
      {/* Panel Grid Lines */}
      <line x1="61" y1="59" x2="101" y2="59" strokeWidth="1.25" />
      <line x1="56" y1="44" x2="48" y2="74" strokeWidth="1.25" />
      <line x1="78" y1="44" x2="68" y2="74" strokeWidth="1.25" />
      <line x1="98" y1="44" x2="88" y2="74" strokeWidth="1.25" />
    </svg>
  );

  // 8. Lithium Battery Rack (BESS)
  const StorageIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      {/* Ground arc */}
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Cabinet Frame */}
      <rect x="54" y="22" width="46" height="56" rx="2" stroke="#00F2C2" strokeWidth="2" fill="#003D33" fillOpacity="0.4" />
      {/* Battery Cell Shelves */}
      <rect x="58" y="28" width="38" height="8" rx="1" stroke="#00F2C2" strokeWidth="1.25" fill="#00241E" />
      <rect x="58" y="40" width="38" height="8" rx="1" stroke="#00F2C2" strokeWidth="1.25" fill="#00241E" />
      <rect x="58" y="52" width="38" height="8" rx="1" stroke="#00F2C2" strokeWidth="1.25" fill="#00241E" />
      <rect x="58" y="64" width="38" height="8" rx="1" stroke="#00F2C2" strokeWidth="1.25" fill="#00241E" />
      {/* Green Power LEDs */}
      <circle cx="64" cy="32" r="1.5" fill="#00F2C2" />
      <circle cx="64" cy="44" r="1.5" fill="#00F2C2" />
      <circle cx="64" cy="56" r="1.5" fill="#00F2C2" />
      <circle cx="64" cy="68" r="1.5" fill="#00F2C2" />
      {/* Charge indicator bars */}
      <line x1="72" y1="32" x2="88" y2="32" strokeWidth="2" stroke="#00F2C2" />
      <line x1="72" y1="44" x2="88" y2="44" strokeWidth="2" stroke="#00F2C2" />
      <line x1="72" y1="56" x2="84" y2="56" strokeWidth="2" stroke="#00F2C2" />
    </svg>
  );

  // 9. Transmission Tower & Inverters (Power Solutions)
  const PowerIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      {/* Ground arc */}
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Electricity Pylon */}
      <polygon points="80,18 70,78 90,78" stroke="#00F2C2" strokeWidth="1.75" />
      <line x1="62" y1="34" x2="98" y2="34" strokeWidth="2" />
      <line x1="56" y1="50" x2="104" y2="50" strokeWidth="2" />
      <line x1="72" y1="42" x2="88" y2="42" strokeWidth="1.25" />
      <line x1="72" y1="62" x2="88" y2="62" strokeWidth="1.25" />
      {/* Cross braces */}
      <line x1="62" y1="34" x2="80" y2="50" strokeWidth="1" />
      <line x1="98" y1="34" x2="80" y2="50" strokeWidth="1" />
      {/* Power Lines */}
      <path d="M 20 44 Q 56 50 62 34" stroke="#00F2C2" strokeDasharray="2 2" strokeOpacity="0.6" strokeWidth="1" />
      <path d="M 98 34 Q 104 50 140 44" stroke="#00F2C2" strokeDasharray="2 2" strokeOpacity="0.6" strokeWidth="1" />
    </svg>
  );

  // 10. Commercial Real Estate Skylines (Commercial)
  const CommercialIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      <rect x="42" y="38" width="28" height="40" stroke="#00F2C2" strokeWidth="1.75" fill="#003D33" fillOpacity="0.4" />
      <rect x="74" y="22" width="34" height="56" stroke="#00F2C2" strokeWidth="2" fill="#004D40" fillOpacity="0.5" />
      <rect x="112" y="44" width="22" height="34" stroke="#00F2C2" strokeWidth="1.5" fill="#003D33" fillOpacity="0.4" />
      {/* Windows */}
      <circle cx="82" cy="30" r="1.5" fill="#00F2C2" />
      <circle cx="92" cy="30" r="1.5" fill="#00F2C2" />
      <circle cx="100" cy="30" r="1.5" fill="#00F2C2" />
      <circle cx="82" cy="40" r="1.5" fill="#00F2C2" />
      <circle cx="92" cy="40" r="1.5" fill="#00F2C2" />
      <circle cx="100" cy="40" r="1.5" fill="#00F2C2" />
    </svg>
  );

  // 11. Industrial Factory / Manufacturing (Industrial)
  const IndustrialIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Sawtooth Roof Factory */}
      <path
        d="M 36 78 L 36 50 L 58 36 L 58 50 L 80 36 L 80 50 L 102 36 L 102 78 Z"
        stroke="#00F2C2"
        strokeWidth="2"
        fill="#003D33"
        fillOpacity="0.4"
      />
      {/* Chimney */}
      <line x1="114" y1="26" x2="114" y2="78" strokeWidth="3" />
      <line x1="120" y1="26" x2="120" y2="78" strokeWidth="1.5" />
      <circle cx="117" cy="18" r="4" strokeDasharray="2 2" strokeOpacity="0.5" />
    </svg>
  );

  // 12. EV Fleet Depot & Bus (Mobility)
  const FleetIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Bus body */}
      <rect x="36" y="38" width="88" height="32" rx="4" stroke="#00F2C2" strokeWidth="2" fill="#003D33" fillOpacity="0.4" />
      {/* Bus windows */}
      <rect x="42" y="44" width="16" height="12" rx="1.5" strokeWidth="1.25" />
      <rect x="62" y="44" width="16" height="12" rx="1.5" strokeWidth="1.25" />
      <rect x="82" y="44" width="16" height="12" rx="1.5" strokeWidth="1.25" />
      <rect x="102" y="44" width="16" height="12" rx="1.5" strokeWidth="1.25" />
      {/* Wheels */}
      <circle cx="56" cy="70" r="6" fill="#001F1A" stroke="#00F2C2" strokeWidth="2" />
      <circle cx="106" cy="70" r="6" fill="#001F1A" stroke="#00F2C2" strokeWidth="2" />
      {/* Pantograph / Fast Charge Rod */}
      <path d="M 74 38 L 84 26 L 94 38" stroke="#00F2C2" strokeWidth="1.75" />
      <line x1="80" y1="26" x2="88" y2="26" strokeWidth="2.5" />
    </svg>
  );

  // 13. Channel Partners Handshake (Partners)
  const PartnersIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Handshake Clasp */}
      <path d="M 40 42 L 64 56 L 80 44 L 96 56 L 120 42" stroke="#00F2C2" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M 64 56 L 72 64 L 88 64 L 96 56" stroke="#00F2C2" strokeWidth="2" fill="#004D40" fillOpacity="0.4" />
      {/* Network Nodes */}
      <circle cx="80" cy="30" r="4" fill="#00F2C2" />
      <circle cx="50" cy="28" r="3" fill="#004D40" stroke="#00F2C2" strokeWidth="1.5" />
      <circle cx="110" cy="28" r="3" fill="#004D40" stroke="#00F2C2" strokeWidth="1.5" />
      <line x1="53" y1="28" x2="77" y2="30" stroke="#00F2C2" strokeDasharray="2 2" strokeOpacity="0.6" />
      <line x1="83" y1="30" x2="107" y2="28" stroke="#00F2C2" strokeDasharray="2 2" strokeOpacity="0.6" />
    </svg>
  );

  // 14. Hardware Catalog / Shop Box (Shop)
  const ShopIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Isometric 3D Delivery Crate */}
      <polygon points="80,24 116,40 80,56 44,40" stroke="#00F2C2" strokeWidth="2" fill="#004D40" fillOpacity="0.5" />
      <polygon points="44,40 80,56 80,80 44,64" stroke="#00F2C2" strokeWidth="1.75" fill="#00332B" />
      <polygon points="116,40 80,56 80,80 116,64" stroke="#00F2C2" strokeWidth="1.75" fill="#002620" />
      {/* Tape & Verified Star */}
      <line x1="80" y1="24" x2="80" y2="56" stroke="#00F2C2" strokeWidth="1.25" />
      <circle cx="80" cy="40" r="3.5" fill="#00F2C2" />
    </svg>
  );

  // 15. Contact / Support Headset (Contact)
  const ContactIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Headset Arc */}
      <path d="M 52 56 C 52 36 64 26 80 26 C 96 26 108 36 108 56" stroke="#00F2C2" strokeWidth="2.5" strokeLinecap="round" />
      {/* Ear Pads */}
      <rect x="46" y="52" width="10" height="18" rx="3" stroke="#00F2C2" strokeWidth="2" fill="#004D40" fillOpacity="0.6" />
      <rect x="104" y="52" width="10" height="18" rx="3" stroke="#00F2C2" strokeWidth="2" fill="#004D40" fillOpacity="0.6" />
      {/* Microphone Arm */}
      <path d="M 54 66 C 54 78 72 78 76 74" stroke="#00F2C2" strokeWidth="2" strokeLinecap="round" />
      <circle cx="78" cy="74" r="2.5" fill="#00F2C2" />
    </svg>
  );

  // 16. Admin Shield Console (Admin)
  const AdminIllustration = (
    <svg viewBox="0 0 160 90" className="w-full h-24 stroke-[#00F2C2] fill-none" strokeWidth="1.75">
      <path d="M 10 82 Q 80 76 150 82" stroke="#00F2C2" strokeOpacity="0.4" strokeWidth="1.25" />
      {/* Shield */}
      <path
        d="M 80 22 L 106 32 C 106 54 94 68 80 74 C 66 68 54 54 54 32 Z"
        stroke="#00F2C2"
        strokeWidth="2"
        fill="#003D33"
        fillOpacity="0.4"
      />
      {/* Keyhole / Lock */}
      <circle cx="80" cy="44" r="4.5" stroke="#00F2C2" strokeWidth="1.5" />
      <polygon points="78,47 82,47 83,56 77,56" fill="#00F2C2" stroke="#00F2C2" />
    </svg>
  );

  // ─────────────────────────────────────────────────────────────
  // MENU CATEGORIES (STRICTLY REAL PAGES ONLY)
  // ─────────────────────────────────────────────────────────────
  const MENU_CATEGORIES: MenuCategory[] = [
    {
      id: "who-we-are",
      label: "Who we are",
      cards: [
        {
          title: "Tata Legacy",
          href: "/our-legacy",
          illustration: LegacyIllustration,
        },
        {
          title: "Tata Story",
          href: "/our-story",
          illustration: StoryIllustration,
        },
        {
          title: "Tata Vision",
          href: "/our-vision",
          illustration: VisionIllustration,
        },
        {
          title: "About TATA EZ Power",
          href: "/about",
          illustration: AboutIllustration,
        },
        {
          title: "TATA Approach",
          href: "/approach",
          illustration: ApproachIllustration,
        },
      ],
    },
    {
      id: "what-we-do",
      label: "What we do",
      cards: [
        {
          title: "EV Charging Infrastructure",
          href: "/solutions/ev-charging",
          illustration: EVIllustration,
        },
        {
          title: "Tata Power EV Chargers",
          href: "/ev-chargers",
          illustration: EVIllustration,
        },
        {
          title: "BPE Power Products",
          href: "/bpe-products",
          illustration: PowerIllustration,
        },
        {
          title: "BESS Storage Products",
          href: "/bess-products",
          illustration: StorageIllustration,
        },
        {
          title: "Solar Energy & Rooftops",
          href: "/solutions/solar-energy",
          illustration: SolarIllustration,
        },
        {
          title: "Battery Energy Storage (BESS)",
          href: "/solutions/energy-storage",
          illustration: StorageIllustration,
        },
        {
          title: "Power & Hybrid Inverters",
          href: "/solutions/power-solutions",
          illustration: PowerIllustration,
        },
      ],
    },
    {
      id: "industries",
      label: "Industries & Sectors",
      cards: [
        {
          title: "Commercial Real Estate",
          href: "/industries#commercial",
          illustration: CommercialIllustration,
        },
        {
          title: "Industrial Parks & MW Solar",
          href: "/industries#industrial",
          illustration: IndustrialIllustration,
        },
        {
          title: "Fleet & Logistics Depots",
          href: "/industries#mobility",
          illustration: FleetIllustration,
        },
        {
          title: "Residential Societies",
          href: "/industries#residential",
          illustration: CommercialIllustration,
        },
      ],
    },
    {
      id: "business-network",
      label: "Business & Network",
      cards: [
        {
          title: "Channel Partners",
          href: "/partners",
          illustration: PartnersIllustration,
        },
        {
          title: "Hardware Marketplace",
          href: "/shop",
          illustration: ShopIllustration,
        },
        {
          title: "Partner & Admin Portal",
          href: "/admin/login",
          illustration: AdminIllustration,
        },
      ],
    },
    {
      id: "calculators-tools",
      label: "Calculators & Tools",
      cards: [
        {
          title: "Solar Savings Calculator",
          href: "/solar-savings-calculator",
          illustration: SolarIllustration,
        },
        {
          title: "Solar ROI Calculator",
          href: "/solar-roi-calculator",
          illustration: EVIllustration,
        },
        {
          title: "Carbon Footprint Calculator",
          href: "/carbon-footprint-calculator",
          illustration: StorageIllustration,
        },
      ],
    },
    {
      id: "connect-support",
      label: "Connect & Support",
      cards: [
        {
          title: "Contact Desks",
          href: "/contact",
          illustration: ContactIllustration,
        },
        {
          title: "Request EPC Proposal",
          href: "/contact?service=quote",
          illustration: ApproachIllustration,
        },
      ],
    },
  ];

  const currentCategoryData =
    MENU_CATEGORIES.find((c) => c.id === activeCategory) || MENU_CATEGORIES[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] bg-[#011915] text-white flex flex-col overflow-hidden animate-in fade-in duration-200 select-none"
    >
      {/* ── 1. TOP HEADER BAR (MATCHES SCREENSHOT EXACTLY) ── */}
      <header className="shrink-0 w-full border-b border-[#05322B] px-3 sm:px-6 lg:px-12 min-h-[68px] sm:min-h-[84px] md:min-h-[96px] py-2 flex items-center justify-between gap-2">
        {/* Left: VLOXIA & TATA POWER Logos */}
        <div className="flex flex-col justify-center shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-3 md:gap-4">
            <Link href="/" onClick={onClose} className="flex items-center group">
              <Image
                src="/vloxia-logo.png"
                alt="VLOXIA Systems LLP"
                width={240}
                height={64}
                className="h-6 sm:h-9 md:h-11 w-auto object-contain brightness-0 invert transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </Link>

            <span className="h-4 sm:h-7 md:h-8 w-[1.5px] bg-[#055E4F]" />

            <div className="relative h-5 sm:h-8 md:h-9 w-auto flex items-center">
              <Image
                src="/logos/tata-power-white.png"
                alt="Tata Power"
                width={85}
                height={52}
                className="h-5 sm:h-8 md:h-9 w-auto object-contain"
                priority
              />
            </div>
          </div>
          <span className="text-[8px] sm:text-[10px] md:text-[11px] font-semibold text-[#00F2C2] tracking-wider uppercase block mt-0.5 whitespace-nowrap">
            Authorised Channel Partner
          </span>
        </div>

        {/* Right: Search | Accessibility | Close (X) */}
        <div className="flex items-center gap-2 sm:gap-6">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={() => {
              onClose();
              if (onOpenSearch) onOpenSearch();
            }}
            className="p-1.5 text-white/80 hover:text-[#00F2C2] transition-colors cursor-pointer"
            aria-label="Search"
            title="Search"
          >
            <Search className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.75]" />
          </button>

          {/* Accessibility Indicator */}
          <button
            type="button"
            onClick={() => {
              if (typeof document !== "undefined") {
                document.documentElement.classList.toggle("high-contrast-mode");
              }
            }}
            className="p-1.5 text-white/80 hover:text-[#00F2C2] transition-colors cursor-pointer"
            aria-label="Accessibility"
            title="Accessibility Mode"
          >
            <Accessibility className="w-5 h-5 sm:w-6 sm:h-6 stroke-[1.75]" />
          </button>

          {/* Close (X) Button */}
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-white hover:text-[#00F2C2] transition-colors cursor-pointer"
            aria-label="Close Mega Menu"
            title="Close Menu"
          >
            <X className="w-7 h-7 sm:w-8 sm:h-8 stroke-[1.75]" />
          </button>
        </div>
      </header>

      {/* ── 2A. MOBILE ACCORDION DROPDOWN VIEW (< md) ── */}
      <div className="flex-1 overflow-y-auto md:hidden divide-y divide-[#05322B]">
        {MENU_CATEGORIES.map((cat) => {
          const isExpanded = mobileOpenCategory === cat.id;
          return (
            <div key={cat.id} className="bg-[#011915]">
              <button
                type="button"
                onClick={() => setMobileOpenCategory(isExpanded ? null : cat.id)}
                className={`w-full flex items-center justify-between px-4 py-4 text-left text-sm font-bold tracking-tight transition-colors ${
                  isExpanded
                    ? "bg-[#005952]/30 text-[#00F2C2]"
                    : "text-white hover:text-[#00F2C2]"
                }`}
              >
                <span>{cat.label}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#00F2C2] transition-transform duration-200 ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              {isExpanded && (
                <div className="bg-[#02221D] px-4 py-2.5 space-y-1.5 border-t border-[#05322B]/60">
                  {cat.cards.map((card, idx) => (
                    <Link
                      key={card.title || idx}
                      href={card.href}
                      onClick={onClose}
                      className="flex items-center justify-between py-2.5 px-3 rounded-xs bg-[#032620]/70 border border-[#093D33]/60 hover:border-[#00F2C2] text-xs font-semibold text-slate-100 hover:text-[#00F2C2] transition-colors"
                    >
                      <span>{card.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#00F2C2] shrink-0" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {/* Mobile Quick Contact Bar inside Drawer */}
        <div className="p-4 flex flex-col gap-2.5 bg-[#011915]">
          <Link
            href="/contact"
            onClick={onClose}
            className="w-full py-3 px-4 bg-[#00AABB] text-[#011915] font-bold text-xs uppercase tracking-wider text-center"
          >
            Enquire Now →
          </Link>
          <a
            href="tel:+919217900529"
            className="w-full py-2.5 px-4 border border-[#00F2C2]/40 text-[#00F2C2] font-semibold text-xs uppercase tracking-wider text-center"
          >
            Call +91 9217900529
          </a>
        </div>
      </div>

      {/* ── 2B. DESKTOP TWO-COLUMN SPLIT BODY LAYOUT (md+) ── */}
      <div className="hidden md:flex flex-1 flex-row overflow-hidden">
        
        {/* LEFT COLUMN: CATEGORY LIST SIDEBAR */}
        <nav
          aria-label="Mega menu categories"
          className="w-72 lg:w-80 shrink-0 border-r border-[#05322B] flex flex-col overflow-y-auto no-scrollbar pt-2 pb-6"
        >
          {MENU_CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                onMouseEnter={() => setActiveCategory(cat.id)}
                className={`flex items-center justify-between px-6 lg:px-8 py-5 text-left text-base lg:text-lg font-semibold tracking-tight transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#005952] text-[#00F2C2] shadow-sm"
                    : "text-slate-200 hover:text-[#00F2C2] hover:bg-[#032620]/50 border-b border-[#05322B]/60"
                }`}
              >
                <span>{cat.label}</span>
                {isActive && (
                  <ArrowRight className="w-5 h-5 text-[#00F2C2] shrink-0 ml-2" />
                )}
              </button>
            );
          })}
        </nav>

        {/* RIGHT COLUMN: VISUAL TILE CARDS GRID */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-12">
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-6 max-w-7xl">
            {currentCategoryData.cards.map((card, idx) => (
              <Link
                key={card.title || idx}
                href={card.href}
                onClick={onClose}
                className="group relative aspect-4/3 lg:aspect-square bg-[#032620] border border-[#093D33] hover:border-[#00F2C2] p-6 flex flex-col justify-between rounded-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#00F2C2]/10 overflow-hidden"
              >
                {/* Top: Title */}
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-lg font-bold text-white tracking-tight leading-snug group-hover:text-[#00F2C2] transition-colors">
                    {card.title}
                  </h4>
                  <ArrowRight className="w-4 h-4 text-transparent group-hover:text-[#00F2C2] transition-all transform group-hover:translate-x-1 shrink-0 mt-0.5" />
                </div>

                {/* Bottom: Neon Mint Vector Illustration */}
                <div className="relative w-full h-28 lg:h-32 flex items-end justify-center">
                  {card.illustration}
                </div>
              </Link>
            ))}
          </div>
        </main>

      </div>
    </div>
  );
}