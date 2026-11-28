"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, Check, Sparkles } from "lucide-react";
import ScrollReveal from "./animations/ScrollReveal";

export interface WhyPartnerCard {
  iconText?: string;
  title: string;
  desc: string;
}

export interface ProductShowcase {
  title: string;
  desc: string;
  image?: string;
  tag?: string;
  stats?: { label: string; value: string }[];
  href: string;
}

export interface DeploymentStep {
  number: string;
  title: string;
  desc: string;
  points?: string[];
}

export interface ServicePageData {
  categoryEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImage?: string;
  heroImageAlt?: string;
  quoteLink: string;
  whyPartnerTitle?: string;
  whyPartnerSubtitle?: string;
  whyPartnerCards: WhyPartnerCard[];
  productsTitle: string;
  productsSubtitle: string;
  products: ProductShowcase[];
  howToTitle?: string;
  howToSubtitle?: string;
  categoryTags?: string[];
  deploymentSteps: DeploymentStep[];
}

export default function ServicePageTemplate({ data }: { data: ServicePageData }) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [selectedTag, setSelectedTag] = useState<number>(0);

  const tags = data.categoryTags || [
    "Commercial & Enterprise",
    "Residential Societies",
    "Fleet Operators",
  ];

  return (
    <div className="bg-white text-slate-900 min-h-screen selection:bg-[#005952] selection:text-white font-sans antialiased">
      {/* ─────────────────────────────────────────────────────────────
          1. HERO SECTION (HOMEPAGE FULL-BLEED CINEMATIC DARK STYLE)
          ───────────────────────────────────────────────────────────── */}
      <section className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] flex items-center bg-black overflow-hidden select-none border-b border-[#082434]">
        {/* Full-bleed background image aligned to right or plain dark background */}
        {data.heroImage ? (
          <div className="absolute inset-0 z-0">
            <Image
              src={data.heroImage}
              alt={data.heroImageAlt || data.heroTitle}
              fill
              priority
              className="object-cover object-right md:object-right"
              sizes="100vw"
            />
            {/* Cinematic Left Vignette Overlay ensuring text readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 lg:via-black/75 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          </div>
        ) : (
          <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#020b14] via-[#04101A] to-black" />
        )}

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 w-full">
          {/* Breadcrumb */}
          <div className="text-xs font-semibold tracking-wider text-slate-300 uppercase mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-slate-400">Solutions</span>
            <span className="text-slate-500">/</span>
            <span className="text-white font-semibold">{data.categoryEyebrow || "Service"}</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.14] mb-4 sm:mb-5 max-w-3xl">
            {data.heroTitle}
          </h1>

          {/* Subtitle */}
          <p className="text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed mb-8 max-w-2xl font-normal">
            {data.heroSubtitle}
          </p>

          {/* Outlined Action Button with Mint Arrow */}
          <div className="flex flex-wrap items-center gap-4">
            <Link
              href={data.quoteLink || "/contact"}
              className="inline-flex items-center gap-2.5 px-6 py-2.5 sm:py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-white/5 transition-all group"
            >
              <span>GET A CUSTOM QUOTE</span>
              <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 text-white/80 hover:text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors"
            >
              <span>CONNECT WITH US →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          2. WHY SHOULD YOU PARTNER?
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-slate-100">
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
            <div className="lg:col-span-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950">
                Why Should You <span className="text-[#005952]">Partner?</span>
              </h2>
            </div>
            <div className="lg:col-span-6 lg:pl-8">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                {data.whyPartnerSubtitle ||
                  "Get a detailed understanding of the features we offer in our clean energy services, according to your key requirements so we can provide assistance adapted to your needs."}
              </p>
            </div>
          </div>
        </ScrollReveal>

        {/* 2x2 Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {data.whyPartnerCards.map((card, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.1}>
              <div
                className="p-7 rounded-xs border border-[#D9D0BE]/80 bg-white hover:border-[#005952] hover:shadow-lg transition-all duration-300 space-y-4 h-full"
              >
                <div className="w-10 h-10 rounded-xs bg-[#032B28] text-[#00F2C2] flex items-center justify-center font-bold text-sm tracking-wider shadow-xs">
                  {card.iconText || "✓"}
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  {card.desc}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          3. VARIOUS SOLUTIONS / PRODUCTS AVAILABLE
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-slate-100 bg-[#FAF7F2]/50">
        <ScrollReveal>
          <div className="space-y-4 mb-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950">
                  {data.productsTitle}
                </h2>
              </div>
              <div className="lg:col-span-5 lg:pl-6">
                <p className="text-sm text-slate-600 leading-relaxed">
                  {data.productsSubtitle}
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Product Cards Grid with Homepage Warm Borders (#D9D0BE) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {data.products.map((prod, idx) => (
            <ScrollReveal key={idx} delay={idx * 0.12}>
              <div
                className="rounded-xs border border-[#D9D0BE] bg-white overflow-hidden shadow-xs hover:shadow-xl hover:border-[#005952] transition-all duration-300 flex flex-col h-full group"
              >
                {/* Product Preview Area */}
                <div className="relative bg-slate-50 border-b border-slate-100 h-64 sm:h-72 w-full p-6 flex items-center justify-center overflow-hidden">
                  {prod.image ? (
                    <div className="relative w-full h-full rounded-xs overflow-hidden border border-slate-200/60 bg-white">
                      <Image
                        src={prod.image}
                        alt={prod.title}
                        fill
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  ) : (
                    <div className="w-full h-full rounded-xs bg-white border border-slate-200/70 p-6 flex flex-col justify-between shadow-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                          Hardware &amp; CMS
                        </span>
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                      </div>
                      <div className="space-y-1">
                        <div className="text-xl font-bold text-slate-900">
                          {prod.tag || "Enterprise Grade"}
                        </div>
                        <div className="text-xs text-slate-500">
                          Fully Certified &amp; Automated
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
                        <div className="text-xs text-slate-600 font-medium">
                          Uptime: 99.8%
                        </div>
                        <div className="text-xs text-slate-600 font-medium">
                          Standard: BIS / IEC
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Product Details Area */}
                <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-slate-950 tracking-tight mb-2 group-hover:text-[#005952] transition-colors">
                      {prod.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {prod.desc}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={prod.href}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#005952] hover:text-[#00F2C2] uppercase tracking-wider transition-colors group/link"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          4. HOW TO DEPLOY / DEPLOYMENT WORKFLOW
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 border-t border-slate-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Column: Title & Category Tags */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950">
                {data.howToTitle || "How to Deploy"}{" "}
                <span className="text-[#005952]">VLOXIA Solutions</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mt-3 font-normal">
                {data.howToSubtitle ||
                  "Accelerate your clean energy transition by registering for our turnkey deployment workflow."}
              </p>

              {/* Category Tags */}
              <div className="space-y-2 pt-4">
                {tags.map((tag, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedTag(idx)}
                    className={`block text-left text-sm font-semibold transition-colors py-1 cursor-pointer ${
                      selectedTag === idx
                        ? "text-[#005952] font-bold border-l-2 border-[#005952] pl-2"
                        : "text-slate-400 hover:text-slate-700 pl-2"
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Numbered Step Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {data.deploymentSteps.map((step, idx) => {
              const isActive = activeStep === idx;

              return (
                <ScrollReveal key={idx} delay={idx * 0.08}>
                  <div
                    className={`rounded-xs transition-all duration-300 overflow-hidden border cursor-pointer ${
                      isActive
                        ? "bg-[#032B28] text-white border-[#032B28] shadow-md"
                        : "bg-white border-[#D9D0BE]/80 hover:border-slate-400"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      className="w-full flex items-center justify-between p-5 text-left gap-4"
                      aria-expanded={isActive}
                    >
                      <div className="flex items-center gap-4">
                        <span
                          className={`text-sm sm:text-base font-mono font-extrabold ${
                            isActive ? "text-[#00F2C2]" : "text-[#005952]"
                          }`}
                        >
                          {step.number}
                        </span>
                        <span
                          className={`text-sm sm:text-base font-bold ${
                            isActive ? "text-white" : "text-slate-900"
                          }`}
                        >
                          {step.title}
                        </span>
                      </div>

                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-transform duration-300 ${
                          isActive ? "rotate-180 text-white" : "text-slate-400"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    {/* Expanded Step Body */}
                    {isActive && (
                      <div className="px-5 pb-5 pt-3 text-sm border-t border-white/20 mt-1 space-y-3 text-slate-200">
                        <p className="leading-relaxed font-normal">
                          {step.desc}
                        </p>
                        {step.points && step.points.length > 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                            {step.points.map((pt, pIdx) => (
                              <div
                                key={pIdx}
                                className="flex items-center gap-2 text-xs font-semibold text-white"
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-[#00F2C2] flex-shrink-0" />
                                <span>{pt}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          5. BOTTOM CTA STRIP
          ───────────────────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-8 pb-16">
        <ScrollReveal>
          <div className="rounded-xs bg-[#032B28] border border-[#0F352E] text-white p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Ready to Upgrade Your{" "}
                <span className="text-[#00F2C2]">Energy Infrastructure?</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                Connect with our certified clean energy engineers to conduct a detailed site audit
                and custom deployment plan.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#005952] hover:bg-[#00F2C2] hover:text-[#032B28] text-white font-bold text-xs uppercase tracking-wider rounded-xs transition-all flex-shrink-0"
            >
              <span>Talk to an Expert</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
