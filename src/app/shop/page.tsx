"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, Product as StaticProduct } from "../../data/products";
import { useCart } from "../../context/CartContext";
import ScrollReveal from "../../components/animations/ScrollReveal";
import {
  Heart,
  ShoppingCart,
  ShieldCheck,
  Truck,
  Sparkles,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Zap,
  Battery,
  Sun,
  ArrowRight,
  ArrowLeft,
  Eye,
  Search,
  Check,
} from "lucide-react";

interface ShopProduct extends StaticProduct {
  images?: string[];
}

interface ShopBannerItem {
  id: string;
  title: string;
  subtitle?: string | null;
  ctaText: string;
  ctaLink: string;
  badge?: string | null;
  imageUrl: string;
  sortOrder: number;
}

interface ShopCategoryItem {
  id: string;
  name: string;
  slug: string;
  imageUrl: string;
  description?: string | null;
  sortOrder: number;
}

const DEFAULT_HERO_SLIDES: ShopBannerItem[] = [
  {
    id: "slide-1",
    badge: "30%",
    title: "Timeless Clean Energy,\nConscious Choices.",
    subtitle: "Sustainably designed, high-efficiency solar, EV charging, and storage solutions built to stand the test of time.",
    ctaText: "Shop Now",
    ctaLink: "#catalog-grid",
    imageUrl: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1600&q=80",
    sortOrder: 1,
  },
  {
    id: "slide-2",
    badge: "BEST",
    title: "Next-Gen EV Fast Charging,\nEngineered for High Uptime.",
    subtitle: "Commercial AC Wallboxes & DC Ultra-fast corridors with cloud CMS telemetry, RFID access, and dynamic load balancing.",
    ctaText: "Explore Fast Chargers",
    ctaLink: "#catalog-grid",
    imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=1600&q=80",
    sortOrder: 2,
  },
  {
    id: "slide-3",
    badge: "NEW",
    title: "Automotive-Grade Lithium Storage,\nZero-Maintenance Reliability.",
    subtitle: "6,000+ cycle LiFePO4 battery packs with intelligent BMS balancing, wall-mounted form factor, and smart hybrid inverters.",
    ctaText: "Explore Energy Storage",
    ctaLink: "#catalog-grid",
    imageUrl: "https://images.unsplash.com/photo-1558441719-8b489c63f7d1?auto=format&fit=crop&w=1600&q=80",
    sortOrder: 3,
  },
];

const DEFAULT_CATEGORIES: ShopCategoryItem[] = [
  {
    id: "cat-1",
    name: "EV Fast Chargers",
    slug: "ev-charging",
    imageUrl: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&w=600&q=80",
    description: "AC Wallboxes & DC Ultra-fast commercial chargers",
    sortOrder: 1,
  },
  {
    id: "cat-2",
    name: "Solar Panels",
    slug: "power-solar",
    imageUrl: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=600&q=80",
    description: "High-efficiency Tier-1 monocrystalline & TOPCon solar arrays",
    sortOrder: 2,
  },
  {
    id: "cat-3",
    name: "Lithium Storage",
    slug: "battery-storage",
    imageUrl: "https://images.unsplash.com/photo-1558441719-8b489c63f7d1?auto=format&fit=crop&w=600&q=80",
    description: "LiFePO4 modular energy storage with smart BMS",
    sortOrder: 3,
  },
  {
    id: "cat-4",
    name: "Smart Inverters",
    slug: "smart-inverters",
    imageUrl: "https://images.unsplash.com/photo-1548611716-ad01fbf9df24?auto=format&fit=crop&w=600&q=80",
    description: "Hybrid dual-MPPT inverters with zero transfer latency",
    sortOrder: 4,
  },
  {
    id: "cat-5",
    name: "Accessories & Cables",
    slug: "accessories",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=600&q=80",
    description: "Type 2 heavy-duty guns, isolators & surge protection switchgear",
    sortOrder: 5,
  },
  {
    id: "cat-6",
    name: "Commercial EPC",
    slug: "commercial",
    imageUrl: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=600&q=80",
    description: "Turnkey captive solar arrays and fleet depot electrification",
    sortOrder: 6,
  },
];

export default function ShopPage() {
  const [products, setProducts] = useState<ShopProduct[]>([]);
  const [isLoadingProducts, setIsLoadingProducts] = useState<boolean>(true);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [priceFilter, setPriceFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("featured");
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [visibleCount, setVisibleCount] = useState<number>(8);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showShopPrices, setShowShopPrices] = useState<boolean>(false);

  // Dynamic Banners & Categories State
  const [banners, setBanners] = useState<ShopBannerItem[]>(DEFAULT_HERO_SLIDES);
  const [categoriesList, setCategoriesList] = useState<ShopCategoryItem[]>(DEFAULT_CATEGORIES);

  // Auto-scrolling Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);

  const { addToCart, totalItems, setIsCartOpen } = useCart();

  // Fetch live banners from DB/API
  useEffect(() => {
    fetch("/api/banners")
      .then((res) => res.json())
      .then((data) => {
        if (data?.banners && data.banners.length > 0) {
          setBanners(data.banners);
        }
      })
      .catch(() => {});
  }, []);

  // Fetch live categories from DB/API
  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => {
        if (data?.categories && data.categories.length > 0) {
          setCategoriesList(data.categories);
        }
      })
      .catch(() => {});
  }, []);

  // Fetch live products from DB/API
  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (data?.success && Array.isArray(data.products)) {
          setProducts(data.products);
        } else {
          setProducts(PRODUCTS.map((p) => ({ ...p, images: [p.image] })));
        }
      })
      .catch((err) => {
        console.error("Failed to fetch products from /api/products:", err);
        setProducts(PRODUCTS.map((p) => ({ ...p, images: [p.image] })));
      })
      .finally(() => {
        setIsLoadingProducts(false);
      });

    fetch("/api/settings/public")
      .then((res) => res.json())
      .then((data) => {
        if (data?.shopBadges) {
          setShowShopPrices(Boolean(data.shopBadges.showShopPrices));
        }
      })
      .catch(() => {});
  }, []);

  // Auto-scroll Timer for Banners
  useEffect(() => {
    if (isPaused || banners.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isPaused, banners.length]);

  const toggleWishlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    e.preventDefault();
    setWishlist((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Filter & Sort Logic
  const filteredProducts = products
    .filter((p) => {
      if (selectedCategory !== "all" && p.category !== selectedCategory) return false;
      if (inStockOnly && !p.inStock) return false;
      if (priceFilter === "under-50k" && p.price >= 50000) return false;
      if (priceFilter === "50k-150k" && (p.price < 50000 || p.price > 150000)) return false;
      if (priceFilter === "above-150k" && p.price <= 150000) return false;
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(query) ||
          p.tagline.toLowerCase().includes(query) ||
          p.categoryLabel.toLowerCase().includes(query)
        );
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return 0; // featured
    });

  const displayedProducts = filteredProducts.slice(0, visibleCount);

  const prevSlideIndex = currentSlide === 0 ? banners.length - 1 : currentSlide - 1;
  const nextSlideIndex = (currentSlide + 1) % banners.length;
  const activeSlide = banners[currentSlide] || banners[0];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? banners.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
  };

  // Mobile Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    setIsPaused(false);
    if (touchStartX === null || touchEndX === null) return;
    const distance = touchStartX - touchEndX;
    if (distance > 45) {
      handleNext();
    } else if (distance < -45) {
      handlePrev();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  return (
    <div className="min-h-screen bg-[#FBFBFE] text-slate-900 pb-24 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-14">

        {/* ── 1. SIDE-PEEK HERO BANNER CAROUSEL (EXACT MATCH TO REFERENCE SCREENSHOT) ── */}
        <section
          className="relative w-full overflow-hidden py-2 select-none"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="flex items-center justify-center gap-3 sm:gap-5 md:gap-6 -mx-4 sm:-mx-8 lg:-mx-12">
            
            {/* ── PREVIOUS SLIDE PEEK (LEFT) ── */}
            <div
              onClick={handlePrev}
              className="w-[10%] sm:w-[12%] lg:w-[14%] h-[300px] min-[480px]:h-[340px] sm:h-[400px] lg:h-[440px] rounded-2xl sm:rounded-3xl lg:rounded-[28px] overflow-hidden opacity-40 hover:opacity-75 transition-all duration-500 shrink-0 relative cursor-pointer hidden min-[480px]:block scale-95 border border-slate-700/50 shadow-md group"
              title="Previous Slide"
            >
              {banners[prevSlideIndex] && (
                <>
                  <Image
                    src={banners[prevSlideIndex].imageUrl}
                    alt={banners[prevSlideIndex].title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors" />
                </>
              )}
            </div>

            {/* ── ACTIVE CENTER SLIDE (MATCHES REFERENCE IMAGE EXACTLY) ── */}
            {activeSlide && (
              <div
                key={activeSlide.id || currentSlide}
                className="relative w-full min-[480px]:w-[80%] sm:w-[76%] lg:w-[72%] min-h-[340px] min-[480px]:min-h-[380px] sm:min-h-[420px] lg:min-h-[460px] xl:min-h-[480px] rounded-2xl sm:rounded-3xl lg:rounded-[28px] overflow-hidden text-white shadow-2xl shrink-0 transition-all duration-500 bg-slate-950 flex flex-col justify-between border border-slate-800"
              >
                {/* Full-bleed background image with subtle cinematic overlay */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={activeSlide.imageUrl}
                    alt={activeSlide.title}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 1200px"
                    className="object-cover object-center scale-100 transition-transform duration-7000 ease-out"
                  />
                  {/* Gradient Vignette: Dark on left for typography readability */}
                  <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />
                </div>

                {/* ── TOP-LEFT RED CIRCULAR BADGE (DYNAMIC CMS VALUE) ── */}
                <div className="relative z-10 p-4 min-[480px]:p-5 sm:p-7 lg:p-9 flex items-start justify-between">
                  {activeSlide.badge && activeSlide.badge.trim() !== "" && activeSlide.badge.toLowerCase() !== "none" ? (
                    <div className={`rounded-full bg-[#E51B24] text-white font-extrabold flex items-center justify-center text-center shadow-lg shadow-red-600/35 shrink-0 select-none ${
                      activeSlide.badge.length <= 5
                        ? "w-11 h-11 sm:w-13 sm:h-13 text-xs sm:text-sm"
                        : "px-3.5 py-1.5 text-xs sm:text-xs tracking-wide uppercase"
                    }`}>
                      {activeSlide.badge}
                    </div>
                  ) : (
                    <div />
                  )}

                  {/* 4-Point Sparkle Star (Top Right) */}
                  <div className="pointer-events-none hidden sm:block opacity-90 animate-pulse">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 sm:w-10 sm:h-10 text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.6)]">
                      <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
                    </svg>
                  </div>
                </div>

                {/* ── CENTER CONTENT: HEADLINE, SUBTITLE & GREEN PILL CTA ── */}
                <div className="relative z-10 px-4 min-[480px]:px-5 sm:px-7 lg:px-9 pb-6 sm:pb-8 max-w-xl lg:max-w-2xl space-y-3 sm:space-y-4">
                  {/* Main Headline (Fluid auto-scaling) */}
                  <h1 className="text-xl min-[480px]:text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-bold tracking-tight text-white leading-[1.14] drop-shadow-md">
                    {activeSlide.title.replace("\n", " ")}
                  </h1>

                  {/* Subtitle / Description (Clean 2-3 lines max) */}
                  <p className="text-xs sm:text-sm md:text-base text-white/90 leading-relaxed font-normal line-clamp-3 max-w-lg drop-shadow">
                    {activeSlide.subtitle}
                  </p>

                  {/* Green Pill CTA Button (Matches Reference Exact Style) */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        const target = activeSlide.ctaLink.startsWith("#")
                          ? document.querySelector(activeSlide.ctaLink)
                          : null;
                        if (target) {
                          target.scrollIntoView({ behavior: "smooth" });
                        } else if (activeSlide.ctaLink) {
                          window.location.href = activeSlide.ctaLink;
                        }
                      }}
                      className="inline-flex items-center gap-2.5 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full bg-[#52B747] hover:bg-[#439c39] text-white font-bold text-xs sm:text-sm shadow-lg shadow-green-900/30 transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <span>{activeSlide.ctaText || "Shop Now"}</span>
                      <ArrowRight className="w-4 h-4 text-white stroke-[2.5]" />
                    </button>
                  </div>
                </div>

                {/* 4-Point Sparkle Star (Mid-Right Floating) */}
                <div className="absolute right-10 sm:right-20 top-1/2 pointer-events-none hidden md:block opacity-85">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 sm:w-7 sm:h-7 text-white drop-shadow-[0_2px_8px_rgba(255,255,255,0.5)]">
                    <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8L12 0Z" />
                  </svg>
                </div>

                {/* ── BOTTOM FULL-WIDTH SCRUBBER LINE WITH MINIMAL CORNER ARROWS ── */}
                <div className="relative z-20 px-4 min-[480px]:px-5 sm:px-7 lg:px-9 pb-4 sm:pb-5 space-y-2.5">
                  {/* Horizontal Scrubber Line */}
                  <div className="relative w-full h-[1px] bg-white/40 overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 bg-white transition-all duration-500 rounded-full"
                      style={{
                        left: `${(currentSlide / banners.length) * 100}%`,
                        width: `${(1 / banners.length) * 100}%`,
                      }}
                    />
                  </div>

                  {/* Minimal Corner Navigation Arrows (← on left, → on right) */}
                  <div className="flex items-center justify-between text-white/90">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="p-1 hover:text-white hover:scale-110 active:scale-90 transition-all cursor-pointer flex items-center justify-center"
                      aria-label="Previous Slide"
                      title="Previous"
                    >
                      <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2]" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      className="p-1 hover:text-white hover:scale-110 active:scale-90 transition-all cursor-pointer flex items-center justify-center"
                      aria-label="Next Slide"
                      title="Next"
                    >
                      <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2]" />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ── NEXT SLIDE PEEK (RIGHT) ── */}
            <div
              onClick={handleNext}
              className="w-[10%] sm:w-[12%] lg:w-[14%] h-[300px] min-[480px]:h-[340px] sm:h-[400px] lg:h-[440px] rounded-2xl sm:rounded-3xl lg:rounded-[28px] overflow-hidden opacity-40 hover:opacity-75 transition-all duration-500 shrink-0 relative cursor-pointer hidden min-[480px]:block scale-95 border border-slate-700/50 shadow-md group"
              title="Next Slide"
            >
              {banners[nextSlideIndex] && (
                <>
                  <Image
                    src={banners[nextSlideIndex].imageUrl}
                    alt={banners[nextSlideIndex].title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/40 transition-colors" />
                </>
              )}
            </div>

          </div>
        </section>

        {/* ── 2. "SHOP OUR TOP CATEGORIES" SECTION (MATCHES IMAGE 2 REFERENCE) ── */}
        <section className="space-y-6">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                  Shop Top <span className="text-shimmer font-bold">Categories</span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Explore dedicated portfolios with certified Tier-1 hardware &amp; turnkey availability
                </p>
              </div>
              {selectedCategory !== "all" && (
                <button
                  type="button"
                  onClick={() => setSelectedCategory("all")}
                  className="text-xs font-semibold text-slate-500 hover:text-[#005952] underline underline-offset-4 flex items-center gap-1 self-start sm:self-auto transition-colors cursor-pointer"
                >
                  <span>✕ Clear Filter ({selectedCategory})</span>
                </button>
              )}
            </div>
          </ScrollReveal>

          {/* Image 2 Style: Visual Photo Cards — 1 Single Row */}
          <div className="flex overflow-x-auto gap-3 pb-2 snap-x no-scrollbar lg:grid lg:grid-cols-6 lg:gap-6 lg:overflow-visible lg:pb-0">
            {categoriesList.map((cat, idx) => {
              const isSelected = selectedCategory === cat.slug;
              return (
                <div key={cat.id || cat.slug} className="w-[128px] sm:w-[155px] shrink-0 snap-start lg:w-auto">
                  <ScrollReveal delay={idx * 0.05}>
                    <div
                      onClick={() => {
                        setSelectedCategory(isSelected ? "all" : cat.slug);
                        const el = document.getElementById("catalog-grid");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className={`group img-zoom-container lift-effect shadow-hover-effect relative aspect-4/5 rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 border-2 select-none h-full ${
                        isSelected
                          ? "border-[#005952] shadow-xl shadow-teal-950/25 scale-[1.03] -translate-y-1"
                          : "border-transparent hover:border-[#005952] hover:shadow-xl hover:-translate-y-1.5"
                      }`}
                    >
                      {/* Photo Background */}
                      <Image
                        src={cat.imageUrl}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 640px) 130px, (max-width: 1024px) 160px, 16vw"
                        className="img-zoom-target object-cover group-hover:scale-115 transition-transform duration-700 ease-out"
                      />

                      {/* Dark Vignette Overlay for Readability */}
                      <div
                        className={`img-overlay-effect absolute inset-0 transition-colors duration-300 ${
                          isSelected
                            ? "bg-[#032B28]/60"
                            : "bg-black/35 group-hover:bg-[#032B28]/50"
                        }`}
                      />

                      {/* Centered White Bold Category Name (Image 2 Typography) */}
                      <div className="absolute inset-0 p-2.5 sm:p-4 flex flex-col items-center justify-center text-center">
                        <h3 className="text-white font-bold text-xs sm:text-base lg:text-lg tracking-tight drop-shadow-md leading-snug">
                          {cat.name}
                        </h3>
                        {cat.description && (
                          <p className="hidden sm:block text-[11px] text-white/80 line-clamp-1 mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            {cat.description}
                          </p>
                        )}
                      </div>

                      {/* Active Selected Badge */}
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-[#005952] text-white flex items-center justify-center shadow-md">
                          <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                        </div>
                      )}
                    </div>
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        </section>

        {/* ── 3. PRODUCT CATALOG WITH DUAL BUTTONS ("Details" & "Add to Cart") ── */}
        <section id="catalog-grid" className="space-y-6 pt-4">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-slate-950">
                  Explore Hardware <span className="text-shimmer font-bold">Products</span>
                </h2>
                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  Showing {displayedProducts.length} of {filteredProducts.length} verified products
                </p>
              </div>

              {/* In-Stock Toggle */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setInStockOnly(!inStockOnly)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                    inStockOnly
                      ? "bg-[#032B28] text-white border-[#032B28] shadow-sm shadow-emerald-950/20"
                      : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {inStockOnly ? "✓ In Stock Only" : "Show In Stock Only"}
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Filter Bar */}
          <ScrollReveal delay={0.08}>
            <div className="bg-white rounded-2xl border border-gray-200/80 p-4 shadow-xs flex flex-col lg:flex-row items-center justify-between gap-4">
              {/* Search Input */}
              <div className="relative w-full lg:w-72">
                <Search className="absolute left-3.5 top-2.5 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, models..."
                  className="w-full pl-9 pr-4 py-1.5 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-slate-900 placeholder:text-gray-400 focus:outline-none focus:border-[#005952] focus:ring-1 focus:ring-[#005952]"
                />
              </div>

              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto w-full lg:w-auto pb-1 sm:pb-0 no-scrollbar shrink-0">
                {[
                  { id: "all", label: "All Items" },
                  { id: "ev-charging", label: "EV Chargers" },
                  { id: "battery-storage", label: "BESS Storage" },
                  { id: "bpe-power", label: "BPE Power" },
                  { id: "power-solar", label: "Solar Inverters" },
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedCategory(c.id)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedCategory === c.id
                        ? "bg-[#032B28] text-white shadow-xs"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              {/* Dropdowns */}
              <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 w-full lg:w-auto">
                {showShopPrices && (
                  <select
                    value={priceFilter}
                    onChange={(e) => setPriceFilter(e.target.value)}
                    className="flex-1 sm:flex-none bg-gray-50 border border-gray-200 text-xs font-medium text-gray-700 rounded-xl px-3 py-1.5 focus:outline-none focus:border-[#005952]"
                  >
                    <option value="all">Price: All Ranges</option>
                    <option value="under-50k">Under ₹50,000</option>
                    <option value="50k-150k">₹50,000 - ₹1,50,000</option>
                    <option value="above-150k">Above ₹1,50,000</option>
                  </select>
                )}

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="flex-1 sm:flex-none bg-gray-50 border border-gray-200 text-xs font-medium text-gray-700 rounded-xl px-3 py-1.5 focus:outline-none focus:border-[#005952]"
                >
                  <option value="featured">Featured First</option>
                  {showShopPrices && (
                    <>
                      <option value="price-low">Price: Low to High</option>
                      <option value="price-high">Price: High to Low</option>
                    </>
                  )}
                </select>
              </div>
            </div>
          </ScrollReveal>

          {/* Product Grid — 2 Columns on Mobile, 4 on Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {displayedProducts.map((product, pIdx) => {
              const isWishlisted = wishlist.has(product.id);
              const targetSlug = product.slug || product.id;
              return (
                <ScrollReveal key={product.id} delay={Math.min(pIdx * 0.05, 0.3)}>
                  <div
                    className="group rounded-2xl sm:rounded-3xl p-3 sm:p-5 transition-all duration-300 flex flex-col justify-between border border-gray-200/80 bg-white hover:border-[#005952] hover:shadow-xl cursor-pointer h-full"
                  >
                    <div>
                      {/* Photo Box Container with Image Zoom */}
                      <Link
                        href={`/shop/${targetSlug}`}
                        className="img-zoom-container relative block w-full h-32 sm:h-48 rounded-xl sm:rounded-2xl bg-[#F8F9FD] p-2 sm:p-3 overflow-hidden mb-2.5 sm:mb-4 border border-gray-100"
                      >
                        {product.badge && (
                          <span className="absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 px-1.5 sm:px-2 py-0.5 rounded-full text-[8px] sm:text-[9px] font-bold uppercase tracking-wider bg-[#005952] text-white z-10 shadow-sm max-w-[75%] truncate">
                            {product.badge}
                          </span>
                        )}

                        <button
                          type="button"
                          onClick={(e) => toggleWishlist(product.id, e)}
                          className="absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 p-1 sm:p-1.5 rounded-full bg-white/80 hover:bg-white text-gray-400 hover:text-red-500 transition-colors z-10 shadow-sm hover:scale-110 active:scale-90"
                          title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                        >
                          <Heart className={`w-3 h-3 sm:w-3.5 sm:h-3.5 ${isWishlisted ? "fill-red-500 text-red-500" : ""}`} />
                        </button>

                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 45vw, 250px"
                          className="img-zoom-target object-contain group-hover:scale-110 transition-transform duration-500 p-1 sm:p-2"
                        />
                      </Link>

                      {/* Meta */}
                      <div className="space-y-0.5 sm:space-y-1">
                        <span className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-[#005952] block truncate">
                          {product.categoryLabel || "Hardware"}
                        </span>
                        <Link
                          href={`/shop/${targetSlug}`}
                          className="block text-xs sm:text-base font-bold text-gray-900 group-hover:text-[#005952] transition-colors line-clamp-2 leading-snug"
                        >
                          {product.name}
                        </Link>
                        <p className="text-[11px] sm:text-xs text-gray-500 line-clamp-1">
                          {product.tagline}
                        </p>
                      </div>
                    </div>

                    {/* Price & DUAL ACTION BUTTONS ("Details" & "Add to Cart" / "Get Quote") */}
                    <div className="mt-2.5 sm:mt-4 pt-2 sm:pt-3 border-t border-gray-100">
                      {showShopPrices ? (
                        <div className="text-gray-900 font-extrabold text-xs sm:text-base font-mono tracking-tight mb-2 sm:mb-3">
                          ₹{product.price.toLocaleString("en-IN")}
                        </div>
                      ) : (
                        <div className="text-[#005952] font-bold text-[10px] sm:text-xs uppercase tracking-wider mb-2 sm:mb-3 truncate">
                          Price on Request
                        </div>
                      )}

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 sm:gap-2">
                        <Link
                          href={`/shop/${targetSlug}`}
                          className="btn-hover-effect px-2 py-1.5 sm:px-2.5 sm:py-2.5 rounded-lg sm:rounded-xl bg-slate-100 hover:bg-slate-200 border border-gray-200 text-slate-700 text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-all shadow-2xs text-center active:scale-95"
                        >
                          <Eye className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-500" />
                          <span>Details</span>
                        </Link>

                        {showShopPrices ? (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(product);
                            }}
                            className="btn-hover-effect px-2 py-1.5 sm:px-2.5 sm:py-2.5 rounded-lg sm:rounded-xl bg-[#032B28] hover:bg-[#005952] text-white text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-all shadow-md text-center active:scale-95"
                          >
                            <ShoppingCart className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            <span>Add</span>
                          </button>
                        ) : (
                          <Link
                            href={`/contact?product=${targetSlug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="btn-hover-effect px-2 py-1.5 sm:px-2.5 sm:py-2.5 rounded-lg sm:rounded-xl bg-[#032B28] hover:bg-[#005952] text-white text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 transition-all shadow-md text-center active:scale-95"
                          >
                            <span>Get Quote</span>
                            <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          {/* View More Hardware */}
          {visibleCount < filteredProducts.length ? (
            <div className="text-center pt-8">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 8)}
                className="px-7 py-3 rounded-full bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 text-gray-700 font-semibold text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm transition-all"
              >
                <span>View More Hardware ({filteredProducts.length - visibleCount} more)</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="text-center pt-8 text-xs text-gray-400">
              Showing all {filteredProducts.length} clean energy products
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
