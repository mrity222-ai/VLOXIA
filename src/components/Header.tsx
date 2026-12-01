"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Search,
  Accessibility,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  ShoppingCart,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import MegaMenu from "./MegaMenu";

const navItems = [
  { label: "Home", href: "/" },
  { label: "TATA Legacy", href: "/our-legacy" },
  { label: "TATA Story", href: "/our-story" },
  { label: "TATA Vision", href: "/our-vision" },
  { label: "About TATA EZ Power", href: "/about" },
  { label: "EV Charging Infrastructure", href: "/solutions/ev-charging" },
  { label: "Tata Power EV Chargers", href: "/ev-chargers" },
  { label: "BPE Power Products", href: "/bpe-products" },
  { label: "BESS Storage Products", href: "/bess-products" },
  { label: "Solar Energy & Captive Parks", href: "/solutions/solar-energy" },
  { label: "Battery Energy Storage (BESS)", href: "/solutions/energy-storage" },
  { label: "Hybrid Inverters & Power", href: "/solutions/power-solutions" },
  { label: "Solar Savings Calculator", href: "/solar-savings-calculator" },
  { label: "Solar ROI Calculator", href: "/solar-roi-calculator" },
  { label: "Carbon Footprint Calculator", href: "/carbon-footprint-calculator" },
  { label: "Industries & Depots", href: "/industries" },
  { label: "Channel Partners", href: "/partners" },
  { label: "TATA Approach", href: "/approach" },
  { label: "Hardware Marketplace", href: "/shop" },
  { label: "Contact & Support", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [contrastHigh, setContrastHigh] = useState(false);
  const { totalItems, setIsCartOpen } = useCart();

  // Close menus on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Lock scroll when drawer is open
  useEffect(() => {
    if (menuOpen || searchOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen, searchOpen]);

  const toggleAccessibility = () => {
    setContrastHigh((prev) => !prev);
    if (!contrastHigh) {
      document.documentElement.classList.add("high-contrast-mode");
    } else {
      document.documentElement.classList.remove("high-contrast-mode");
    }
  };

  return (
    <>
      {/* ── 1. ULTRA-CLEAN DARK NAVBAR (MATCHES IMAGE 1 EXACTLY) ── */}
      <header className="sticky top-0 z-50 bg-[#04101A] text-white border-b border-slate-800/80 font-sans select-none">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-12 min-h-[68px] sm:min-h-[84px] md:min-h-[96px] py-2 flex items-center justify-between gap-2">
          
          {/* Left: VLOXIA & TATA POWER Co-Branded Logos */}
          <div className="shrink-0 flex flex-col justify-center min-w-0">
            <div className="flex items-center gap-1.5 sm:gap-3 md:gap-4">
              <Link href="/" className="flex items-center group">
                <div className="relative h-6 sm:h-9 md:h-11 w-auto flex items-center">
                  <Image
                    src="/vloxia-logo.png"
                    alt="VLOXIA Systems LLP"
                    width={240}
                    height={64}
                    className="h-6 sm:h-9 md:h-11 w-auto object-contain brightness-0 invert transition-transform duration-300 group-hover:scale-105"
                    priority
                  />
                </div>
              </Link>

              <span className="h-4 sm:h-7 md:h-8 w-[1.5px] bg-slate-700/80 shrink-0" />

              <div className="relative h-5 sm:h-8 md:h-9 w-auto flex items-center">
                <Image
                  src="/logos/tata-power-white.png"
                  alt="Tata Power"
                  width={85}
                  height={52}
                  className="h-5 sm:h-8 md:h-9 w-auto object-contain transition-transform duration-300 hover:scale-105"
                  priority
                />
              </div>
            </div>
            <span className="text-[8px] sm:text-[10px] md:text-[11px] font-semibold text-[#00F2C2] tracking-wider uppercase block mt-0.5 whitespace-nowrap select-none">
              Authorised Channel Partner
            </span>
          </div>

          {/* Right: Search | Enquire Now | Accessibility | Cart | Menu */}
          <div className="flex items-center gap-1 sm:gap-3 md:gap-5 text-sm shrink-0">
            
            {/* Search Trigger */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-1.5 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Search website"
            >
              <Search className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
            </button>

            {/* Divider */}
            <span className="hidden sm:block h-5 w-[1px] bg-slate-700/60" />

            {/* Enquire Now Link */}
            <Link
              href="/contact"
              className="hidden min-[400px]:inline-block font-medium text-slate-200 hover:text-[#00F2C2] transition-colors whitespace-nowrap text-xs sm:text-sm"
            >
              Enquire Now
            </Link>

            {/* Divider */}
            <span className="hidden sm:block h-5 w-[1px] bg-slate-700/60" />

            {/* Accessibility Trigger */}
            <button
              type="button"
              onClick={toggleAccessibility}
              className="p-1.5 text-slate-300 hover:text-[#00F2C2] transition-colors cursor-pointer"
              aria-label="Toggle accessibility mode"
              title="Toggle High Contrast"
            >
              <Accessibility className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
            </button>

            {/* Divider */}
            <span className="hidden sm:block h-5 w-[1px] bg-slate-700/60" />

            {/* Cart Trigger */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="p-1.5 text-slate-300 hover:text-[#00F2C2] relative transition-colors cursor-pointer"
              aria-label="Open Cart"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 stroke-[1.75]" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#00F2C2] text-slate-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Divider */}
            <span className="hidden sm:block h-5 w-[1px] bg-slate-700/60" />

            {/* Hamburger Menu Trigger (3 Bars) */}
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              className="p-1.5 text-slate-200 hover:text-[#00F2C2] transition-colors cursor-pointer"
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2]" />
            </button>

          </div>

        </div>
      </header>

      {/* ── 2. FULL-SCREEN MEGA MENU (MATCHES REFERENCE IMAGE EXACTLY) ── */}
      <MegaMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* ── 3. SEARCH OVERLAY MODAL (OPENS VIA SEARCH ICON) ── */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSearchOpen(false)}
          />

          <div className="relative w-full max-w-2xl bg-[#04131D] text-white p-6 rounded-xs border border-[#00d4ff]/30 shadow-2xl z-10 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <span className="text-xs uppercase font-bold tracking-wider text-[#00F2C2]">
                Search VLOXIA Infrastructure
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="text-slate-400 hover:text-white"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-3 bg-[#021822] border border-slate-700 px-4 py-3 rounded-xs focus-within:border-[#00F2C2]">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search EV Chargers (3.3kW, 7.4kW, 30kW, 60kW), Solar, Contact..."
                className="bg-transparent flex-1 text-sm text-white placeholder-slate-400 focus:outline-hidden min-w-0"
                autoFocus
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Clear
                </button>
              )}
            </div>

            {searchQuery.trim().length > 0 && (
              <div className="mt-3 max-h-60 overflow-y-auto divide-y divide-slate-800 border border-slate-800 bg-[#021822]">
                {[
                  ...navItems,
                  { label: "3.3 kW AC Smart Charger", href: "/shop/tata-ez-3-3kw-ac" },
                  { label: "7.4 kW AC Type 2 Charger", href: "/shop/tata-ez-7-4kw-ac" },
                  { label: "30 kW DC Fast Charger (CCS-2)", href: "/shop/tata-ez-30kw-dc" },
                  { label: "60 kW Dual-Gun DC Charger (CCS-2)", href: "/shop/tata-ez-60kw-dc" },
                ]
                  .filter((item) =>
                    item.label.toLowerCase().includes(searchQuery.toLowerCase())
                  )
                  .slice(0, 8)
                  .map((item) => (
                    <Link
                      key={item.href + item.label}
                      href={item.href}
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchQuery("");
                      }}
                      className="flex items-center justify-between px-4 py-2.5 text-xs sm:text-sm text-slate-200 hover:bg-[#005952]/40 hover:text-[#00F2C2] transition-colors"
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#00F2C2] shrink-0" />
                    </Link>
                  ))}
              </div>
            )}

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="text-slate-400">Popular:</span>
              <Link
                href="/solar-savings-calculator"
                onClick={() => setSearchOpen(false)}
                className="text-[#00F2C2] hover:underline"
              >
                Solar Calculator
              </Link>
              <span className="text-slate-600">•</span>
              <Link
                href="/solar-roi-calculator"
                onClick={() => setSearchOpen(false)}
                className="text-[#00F2C2] hover:underline"
              >
                Solar ROI
              </Link>
              <span className="text-slate-600">•</span>
              <Link
                href="/carbon-footprint-calculator"
                onClick={() => setSearchOpen(false)}
                className="text-[#00F2C2] hover:underline"
              >
                Carbon Footprint
              </Link>
              <span className="text-slate-600">•</span>
              <Link
                href="/solutions/ev-charging"
                onClick={() => setSearchOpen(false)}
                className="text-[#00F2C2] hover:underline"
              >
                60kW DC Fast Charger
              </Link>
              <span className="text-slate-600">•</span>
              <Link
                href="/shop"
                onClick={() => setSearchOpen(false)}
                className="text-[#00F2C2] hover:underline"
              >
                RFID Card
              </Link>
              <span className="text-slate-600">•</span>
              <Link
                href="/partners"
                onClick={() => setSearchOpen(false)}
                className="text-[#00F2C2] hover:underline"
              >
                EV Franchise
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
