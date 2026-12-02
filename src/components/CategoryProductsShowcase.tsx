"use client";

import React, { useEffect, useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Phone,
  MessageCircle,
  FileText,
  Send,
  Loader2,
  ShoppingBag,
} from "lucide-react";

export interface ShowcaseProduct {
  id: string;
  slug?: string;
  name: string;
  tagline: string;
  category: string;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  inStock: boolean;
  warranty: string;
  specs: Record<string, string>;
  highlights: string[];
  image: string;
  badge?: string;
}

export interface FilterTab {
  id: string;
  label: string;
}

export interface CategoryShowcaseConfig {
  categorySlug: string;
  categories?: string[];
  partnerLogo?: string;
  partnerLogoAlt?: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  ribbonHighlights: string[];
  sectionEyebrow: string;
  sectionTitle: string;
  sectionSubtitle: string;
  filterTabs?: FilterTab[];
  inquiryType: string;
  inquiryHeading: string;
  inquirySubheading: string;
  turnkeyPoints: { title: string; desc: string }[];
}

export default function CategoryProductsShowcase({
  config,
}: {
  config: CategoryShowcaseConfig;
}) {
  const [products, setProducts] = useState<ShowcaseProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [showShopPrices, setShowShopPrices] = useState(false);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  // Enquiry Form State
  const [selectedProduct, setSelectedProduct] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    let active = true;
    const allowedCategories = config.categories || [config.categorySlug];
    const url =
      allowedCategories.length === 1
        ? `/api/products?category=${encodeURIComponent(allowedCategories[0])}`
        : "/api/products";

    Promise.all([
      fetch(url).then((r) => r.json()),
      fetch("/api/settings/public").then((r) => r.json()),
    ])
      .then(([prodData, settingsData]) => {
        if (!active) return;
        if (prodData?.success && Array.isArray(prodData.products)) {
          const filtered = prodData.products.filter((p: ShowcaseProduct) =>
            allowedCategories.includes(p.category)
          );
          setProducts(filtered);
          if (filtered.length > 0) {
            setSelectedProduct(filtered[0].name);
          }
        }
        if (settingsData?.shopBadges) {
          setShowShopPrices(Boolean(settingsData.shopBadges.showShopPrices));
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [config.categorySlug, config.categories]);

  const filteredProducts = useMemo(() => {
    if (activeFilter === "all") return products;
    return products.filter((p) => {
      const badge = (p.badge || "").toLowerCase();
      const specsText = JSON.stringify(p.specs || {}).toLowerCase();
      const searchText = `${badge} ${p.tagline.toLowerCase()} ${specsText}`;
      if (activeFilter === "indoor") return badge.includes("indoor");
      if (activeFilter === "outdoor") return badge.includes("outdoor");
      if (activeFilter === "1-phase") return searchText.includes("single phase") || searchText.includes("1-phase");
      if (activeFilter === "3-phase") return searchText.includes("three phase") || searchText.includes("3-phase") || badge.includes("3-ph");
      if (activeFilter === "ups") return p.category === "bpe-power";
      return true;
    });
  }, [products, activeFilter]);

  const handleQuickEnquire = (productName: string) => {
    setSelectedProduct(productName);
    const el = document.getElementById("enquire");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitStatus(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: config.inquiryType,
          fullName,
          phone,
          email,
          city,
          solution: selectedProduct || config.sectionTitle,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to submit enquiry");
      }
      setSubmitStatus({
        type: "success",
        text: "Thank you! Your enquiry has been received. Our technical team will contact you shortly.",
      });
      setFullName("");
      setPhone("");
      setEmail("");
      setCity("");
      setMessage("");
    } catch (err: any) {
      setSubmitStatus({
        type: "error",
        text: err?.message || "Something went wrong. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-slate-900 font-sans antialiased select-none">
      {/* ── 1. HERO SECTION (EXACT HOMEPAGE STYLE) ── */}
      <section className="relative overflow-hidden bg-black text-white border-b border-[#082434] py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 relative z-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-3xl">
              <span className="text-[11px] sm:text-xs font-semibold tracking-wider text-slate-300 uppercase mb-2.5 block">
                {config.eyebrow}
              </span>

              <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[48px] font-bold tracking-tight text-white leading-[1.14] mb-3 sm:mb-4">
                {config.heroTitle}
              </h1>

              <p className="text-slate-200 text-xs sm:text-sm leading-relaxed mb-6 sm:mb-8 max-w-2xl">
                {config.heroSubtitle}
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <a
                  href="#enquire"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:bg-white/5 transition-all group"
                >
                  <span>REQUEST A QUOTE</span>
                  <span className="text-[#00F2C2] font-bold text-sm sm:text-base transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </a>

                <Link
                  href={`/shop?category=${config.categorySlug}`}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 sm:gap-2.5 px-5 py-3 border border-slate-600 text-slate-200 text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-white transition-all group"
                >
                  <ShoppingBag className="w-4 h-4 text-[#00F2C2]" />
                  <span>OPEN IN MARKETPLACE</span>
                  <span className="text-[#00F2C2] font-bold text-sm sm:text-base transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>

            {config.partnerLogo && (
              <div className="bg-white/95 px-5 py-3.5 border border-slate-700 self-start md:self-center shrink-0">
                <span className="block text-[9px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                  Strategic Partner
                </span>
                <Image
                  src={config.partnerLogo}
                  alt={config.partnerLogoAlt || "BPE Partner"}
                  width={150}
                  height={48}
                  className="h-9 sm:h-11 w-auto object-contain"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── 2. CYAN RIBBON BANNER ── */}
      <div className="w-full bg-[#00AABB] text-[#182020] py-4 sm:py-5 px-4 sm:px-6 lg:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 sm:gap-4 text-xs sm:text-sm font-bold tracking-tight text-[#182020]">
            {config.ribbonHighlights.map((item, idx) => (
              <React.Fragment key={item}>
                {idx > 0 && <span className="opacity-40">•</span>}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>

          <a
            href="#products-grid"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:py-2 bg-[#011B20] text-white text-xs font-bold tracking-wider uppercase hover:bg-[#02262E] transition-colors shrink-0 group"
          >
            <span>EXPLORE MODELS ({products.length})</span>
            <span className="text-[#00F2C2] transition-transform group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>

      {/* ── 3. LIVE PRODUCTS GRID (SYNCED WITH NEON DB & ADMIN PANEL) ── */}
      <section
        id="products-grid"
        className="bg-white text-slate-900 py-10 sm:py-16 lg:py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-4xl mb-8 sm:mb-10">
            <span className="text-[11px] sm:text-xs font-bold tracking-widest text-[#005952] uppercase mb-2 block">
              {config.sectionEyebrow}
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-3">
              {config.sectionTitle}
            </h2>
            <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed font-normal max-w-2xl">
              {config.sectionSubtitle}
            </p>
          </div>

          {/* Interactive Sub-Category Filter Tabs */}
          {config.filterTabs && config.filterTabs.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
              {config.filterTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    activeFilter === tab.id
                      ? "bg-[#011B20] text-[#00F2C2] border-[#011B20]"
                      : "bg-white text-slate-700 border-[#D9D0BE] hover:border-[#005952]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          {loading ? (
            <div className="py-16 text-center text-slate-500 text-sm flex items-center justify-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-[#005952]" />
              <span>Loading live products from catalogue...</span>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="border border-[#D9D0BE] bg-[#F8FAFC] p-10 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No products match this filter.
              </p>
              <p className="text-xs text-slate-500 mt-1">
                Try selecting &ldquo;All&rdquo; or add products from Admin Panel &rarr; Products.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 items-stretch">
              {filteredProducts.map((product) => {
                const targetSlug = product.slug || product.id;
                const specEntries = Object.entries(product.specs || {}).slice(0, 4);

                return (
                  <div
                    key={product.id}
                    className="border border-[#D9D0BE] bg-white rounded-none flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 group"
                  >
                    {/* Visual Frame */}
                    <div className="relative w-full h-36 sm:h-52 bg-[#F8FAFC] flex items-center justify-center p-3 sm:p-5 border-b border-[#D9D0BE]/60 overflow-hidden">
                      {product.badge && (
                        <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-2.5 sm:py-1 bg-[#011B20] text-[#00F2C2] text-[9px] sm:text-[10px] font-bold uppercase tracking-wider z-10 max-w-[85%] truncate">
                          {product.badge}
                        </span>
                      )}
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 45vw, 320px"
                        className="object-contain p-2 sm:p-4 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Body */}
                    <div className="p-3 sm:p-5 flex flex-col flex-1">
                      <div className="mb-2 sm:mb-3">
                        <span className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-[#005952] block truncate">
                          {product.categoryLabel}
                        </span>
                        <h3 className="text-xs sm:text-base font-bold text-slate-900 leading-snug mt-0.5 sm:mt-1 line-clamp-2">
                          {product.name}
                        </h3>
                        <p className="hidden sm:block text-xs text-slate-600 mt-1 leading-relaxed line-clamp-2">
                          {product.tagline}
                        </p>
                      </div>

                      {/* Dynamic Price (Controlled by Admin Settings toggle) */}
                      <div className="mb-2.5 sm:mb-4 pb-2 sm:pb-3 border-b border-slate-200">
                        {showShopPrices ? (
                          <div className="flex items-baseline gap-2">
                            <span className="text-sm sm:text-xl font-bold text-[#011B20] font-mono">
                              ₹{product.price.toLocaleString("en-IN")}
                            </span>
                            {product.originalPrice && (
                              <span className="hidden sm:inline text-xs text-slate-400 line-through">
                                ₹{product.originalPrice.toLocaleString("en-IN")}
                              </span>
                            )}
                          </div>
                        ) : (
                          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#005952] block truncate">
                            Price on Request
                          </span>
                        )}
                      </div>

                      {/* Specs List (Desktop / Tablet) */}
                      {specEntries.length > 0 && (
                        <ul className="hidden sm:block space-y-1.5 mb-5 flex-1 text-xs">
                          {specEntries.map(([k, v]) => (
                            <li
                              key={k}
                              className="flex justify-between items-start gap-2 py-1 border-t border-slate-100"
                            >
                              <span className="text-slate-500 shrink-0">{k}</span>
                              <span className="text-slate-900 font-semibold text-right line-clamp-1">
                                {v}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Action Buttons */}
                      <div className="space-y-1.5 sm:space-y-2 pt-1.5 sm:pt-2 border-t border-slate-200 mt-auto">
                        <Link
                          href={`/shop/${targetSlug}`}
                          className="w-full flex items-center justify-center gap-1.5 py-2 sm:py-2.5 px-2.5 sm:px-4 bg-[#011B20] hover:bg-[#005952] text-white font-semibold text-[10px] sm:text-xs uppercase tracking-wider transition-colors group/btn"
                        >
                          <span>
                            {showShopPrices ? "BUY / VIEW" : "VIEW SPECS"}
                          </span>
                          <span className="text-[#00F2C2] transition-transform group-hover/btn:translate-x-1">
                            →
                          </span>
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleQuickEnquire(product.name)}
                          className="w-full flex items-center justify-center gap-1 py-1.5 sm:py-2 px-2.5 sm:px-4 border border-slate-300 hover:border-[#011B20] text-slate-700 hover:text-slate-900 text-[10px] sm:text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
                        >
                          <span>ENQUIRE</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ── 4. DARK TEAL TURNKEY EXECUTION SECTION ── */}
      <section className="bg-[#011B20] text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {config.turnkeyPoints.map((pt) => (
              <div
                key={pt.title}
                className="border border-[#092E36] bg-[#02262E] p-6 flex items-start gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#00F2C2] shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-white text-sm">{pt.title}</h4>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    {pt.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. DIRECT ENQUIRY FORM & TECHNICAL DESK (#enquire) ── */}
      <section id="enquire" className="py-12 sm:py-16 lg:py-20 bg-[#F8FAFC] text-slate-900 border-t border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-[11px] sm:text-xs font-bold text-[#005952] uppercase tracking-widest block mb-2">
              DIRECT ENQUIRY &amp; QUOTATION DESK
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-3">
              {config.inquiryHeading}
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              {config.inquirySubheading}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Enquiry Form -> Submits directly to /api/inquiries (Admin Inquiries) */}
            <form
              onSubmit={handleEnquirySubmit}
              className="lg:col-span-7 border border-[#D9D0BE] bg-white p-6 sm:p-8 space-y-4"
            >
              {submitStatus && (
                <div
                  className={`p-3.5 text-xs font-semibold border ${
                    submitStatus.type === "success"
                      ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                      : "bg-red-50 border-red-200 text-red-700"
                  }`}
                >
                  {submitStatus.text}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#005952]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#005952]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#005952]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                    City / Location
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Delhi NCR"
                    className="w-full px-3.5 py-2.5 border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#005952]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Product / Model of Interest
                </label>
                <input
                  type="text"
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  placeholder="Select or type model name"
                  className="w-full px-3.5 py-2.5 border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#005952]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 mb-1">
                  Project Requirement / Quantity
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share kVA / kWh capacity, quantity, or site details..."
                  className="w-full px-3.5 py-2.5 border border-slate-300 text-xs sm:text-sm focus:outline-none focus:border-[#005952]"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-5 bg-[#011B20] hover:bg-[#005952] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-colors disabled:opacity-50 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>SUBMITTING...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4 text-[#00F2C2]" />
                    <span>SUBMIT ENQUIRY →</span>
                  </>
                )}
              </button>
            </form>

            {/* Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-4">
              <a
                href="tel:+919217900529"
                className="border border-[#D9D0BE] bg-white p-5 hover:border-[#005952] transition-all flex items-center gap-4 group"
              >
                <Phone className="w-5 h-5 text-[#005952] shrink-0" />
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    Phone Desk
                  </span>
                  <span className="text-sm sm:text-base font-bold text-slate-900">
                    +91 9217900529
                  </span>
                </div>
              </a>

              <a
                href={`https://wa.me/919217900529?text=${encodeURIComponent(
                  `Hi VLOXIA, I would like to enquire about ${selectedProduct || config.sectionTitle}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#D9D0BE] bg-white p-5 hover:border-[#005952] transition-all flex items-center gap-4 group"
              >
                <MessageCircle className="w-5 h-5 text-[#005952] shrink-0" />
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    WhatsApp Technical Desk
                  </span>
                  <span className="text-sm sm:text-base font-bold text-[#005952]">
                    Instant Chat →
                  </span>
                </div>
              </a>

              <a
                href="mailto:vloxiasystems@gmail.com"
                className="border border-[#D9D0BE] bg-white p-5 hover:border-[#005952] transition-all flex items-center gap-4 group"
              >
                <FileText className="w-5 h-5 text-[#005952] shrink-0" />
                <div>
                  <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block">
                    Official Email
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 break-all">
                    vloxiasystems@gmail.com
                  </span>
                </div>
              </a>

              <div className="border border-[#D9D0BE] bg-white p-5 text-xs text-slate-600 leading-relaxed">
                <strong className="text-slate-900 block mb-1">
                  Registered Corporate Office
                </strong>
                A3/55, Sector 15, Rohini, Delhi 110089
                <br />
                Mon – Sat: 9:00 AM – 7:00 PM IST
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
