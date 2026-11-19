"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, RefreshCw, CheckCircle2 } from "lucide-react";

export default function OurLegacyPage() {
  // Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    enquiryType: "",
    state: "",
    city: "",
    message: "",
    captchaInput: "",
  });

  const [captchaCode, setCaptchaCode] = useState("AL96uw");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const refreshCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
    let res = "";
    for (let i = 0; i < 6; i++) {
      res += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(res);
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (
      !formData.fullName ||
      !formData.email ||
      !formData.phone ||
      !formData.enquiryType
    ) {
      setErrorMsg("Please fill in all mandatory fields marked with *");
      return;
    }

    if (formData.captchaInput.trim() !== captchaCode) {
      setErrorMsg("Invalid captcha text. Please enter the displayed captcha code.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "QUOTE",
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          companyName: formData.company || undefined,
          solution: formData.enquiryType,
          city: formData.city
            ? `${formData.city}${formData.state ? `, ${formData.state}` : ""}`
            : undefined,
          message: formData.message || "Consultation request from Legacy page",
          customerType: "Commercial / Institutional",
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to submit enquiry");

      setSubmitted(true);
    } catch (err: any) {
      setErrorMsg(err.message || "An error occurred while submitting. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-slate-900 font-sans antialiased select-none">
      {/* ─────────────────────────────────────────────────────────────
          SECTION 1: HERO BANNER (MATCHES IMAGE 1 & 2 EXACTLY)
          ───────────────────────────────────────────────────────────── */}
      <section className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[520px] flex items-center bg-black overflow-hidden">
        {/* Background Photo */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/legacy/hero-bg.png"
            alt="Yesterday's pioneers. Today's clean-power architects"
            fill
            priority
            className="object-cover object-right"
            sizes="100vw"
          />
          {/* Deep Cinematic Left Vignette Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 md:via-black/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 w-full">
          {/* Breadcrumb */}
          <div className="text-xs sm:text-sm text-slate-300 font-medium mb-4 sm:mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-white font-semibold">Who we are</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-4 leading-[1.15] max-w-3xl">
            Yesterday’s pioneers. Today’s
            <br className="hidden sm:inline" /> clean-power architects
          </h1>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm lg:text-base text-slate-300 max-w-2xl leading-relaxed font-normal">
            A legacy that didn’t stop at history. It started building a sustainable tomorrow
          </p>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 2: "POWERING WITH PURPOSE" (MATCHES IMAGE 3)
          ───────────────────────────────────────────────────────────── */}
      <section className="relative bg-white py-14 sm:py-16 lg:py-20 overflow-hidden">
        {/* Subtle Decorative Geometric Arcs */}
        <div className="absolute top-1/2 left-10 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-slate-100 pointer-events-none" />
        <div className="absolute top-1/2 left-28 -translate-y-1/2 w-[380px] h-[380px] rounded-full border border-slate-100 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Title */}
          <div className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              Powering with <span className="text-[#005952]">purpose</span>
            </h2>
          </div>

          {/* Asymmetric 4 Photo Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Left Card: Vision (Earth Globe) */}
            <div className="md:col-span-4 relative min-h-[260px] sm:min-h-[320px] rounded-none overflow-hidden group shadow-xs">
              <Image
                src="/legacy/vision.png"
                alt="Vision"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <div className="w-10 h-0.5 bg-[#00D09C] mb-2" />
                <h3 className="text-white font-bold text-base sm:text-lg">Vision</h3>
              </div>
            </div>

            {/* Middle Column: Values (Top) + Code of Conduct (Bottom) */}
            <div className="md:col-span-4 flex flex-col gap-5 sm:gap-6">
              {/* Values Card */}
              <div className="relative min-h-[160px] sm:min-h-[180px] rounded-none overflow-hidden group shadow-xs flex-1">
                <Image
                  src="/legacy/values.png"
                  alt="Values"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 z-10">
                  <div className="w-10 h-0.5 bg-[#00D09C] mb-2" />
                  <h3 className="text-white font-bold text-base sm:text-lg">Values</h3>
                </div>
              </div>

              {/* Code of Conduct Card */}
              <div className="relative min-h-[160px] sm:min-h-[180px] rounded-none overflow-hidden group shadow-xs flex-1">
                <Image
                  src="/legacy/code-of-conduct.png"
                  alt="Code of conduct"
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-5 right-5 z-10">
                  <div className="w-10 h-0.5 bg-[#00D09C] mb-2" />
                  <h3 className="text-white font-bold text-base sm:text-lg">Code of conduct</h3>
                </div>
              </div>
            </div>

            {/* Right Card: Mission (Tall Corporate Building) */}
            <div className="md:col-span-4 relative min-h-[260px] sm:min-h-[360px] rounded-none overflow-hidden group shadow-xs">
              <Image
                src="/legacy/mission.png"
                alt="Mission"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 z-10">
                <div className="w-10 h-0.5 bg-[#00D09C] mb-2" />
                <h3 className="text-white font-bold text-base sm:text-lg">Mission</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 3: "REACHING FOR ENDLESS GROWTH" (MATCHES IMAGE 4)
          ───────────────────────────────────────────────────────────── */}
      <section className="relative bg-[#FAF7F2] text-slate-900 border-t border-b border-[#ece6db] overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Column: Metrics Grid & Copy */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-14 flex flex-col justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-3">
                  Reaching for endless <span className="text-[#005952]">growth</span>
                </h2>
                <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mb-10 max-w-xl font-normal">
                  For over a hundred years, we have been a part of India&apos;s growth story. Through these years, our goal has been to provide the nation with the power it needs to fuel the next great endeavor in sight
                </p>

                {/* 3x3 Metrics Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-8 gap-x-6">
                  {/* Metric 1 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      8,385 MW
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Clean & green energy*
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      *Including in Pipeline
                    </div>
                  </div>

                  {/* Metric 2 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      7,311 Ckms
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Transmission capacity*
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      *Including in Pipeline
                      <br />*Including under construction
                    </div>
                  </div>

                  {/* Metric 3 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      5,729 MW
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Solar Capacity
                    </div>
                  </div>

                  {/* Metric 4 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      13 Mn
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Total distribution customers served
                    </div>
                  </div>

                  {/* Metric 5 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      7,894 Ckms
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Transmission capacity**
                    </div>
                  </div>

                  {/* Metric 6 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      49%
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Clean and green energy portfolio
                    </div>
                  </div>

                  {/* Metric 7 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      7 GW
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Operational Capacity
                    </div>
                  </div>

                  {/* Metric 8 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      5,600
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Public EV charging points
                    </div>
                  </div>

                  {/* Metric 9 */}
                  <div>
                    <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 tracking-tight">
                      17,000
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-600 font-medium leading-tight mt-1">
                      Lives made smarter with EZ HOME
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: 5 Vertical Stacked Sector Cards with Cyan [ → ] */}
            <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#ece6db]">
              {/* Card 1: Transmission */}
              <div className="relative h-28 sm:h-32 w-full overflow-hidden group border-b border-[#ece6db]">
                <Image
                  src="/legacy/sector-transmission.png"
                  alt="Transmission"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 px-6 sm:px-8 flex items-center justify-between z-10">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight">
                    Transmission
                  </h3>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#00F2C2] text-slate-950 flex items-center justify-center font-bold text-sm shadow-md transition-transform group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Card 2: Distribution */}
              <div className="relative h-28 sm:h-32 w-full overflow-hidden group border-b border-[#ece6db]">
                <Image
                  src="/legacy/sector-distribution.png"
                  alt="Distribution"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 px-6 sm:px-8 flex items-center justify-between z-10">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight">
                    Distribution
                  </h3>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#00F2C2] text-slate-950 flex items-center justify-center font-bold text-sm shadow-md transition-transform group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Card 3: EZ CHARGE */}
              <div className="relative h-28 sm:h-32 w-full overflow-hidden group border-b border-[#ece6db]">
                <Image
                  src="/legacy/sector-ezcharge.png"
                  alt="EZ CHARGE"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 px-6 sm:px-8 flex items-center justify-between z-10">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight">
                    EZ CHARGE
                  </h3>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#00F2C2] text-slate-950 flex items-center justify-center font-bold text-sm shadow-md transition-transform group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Card 4: EZ HOME */}
              <div className="relative h-28 sm:h-32 w-full overflow-hidden group border-b border-[#ece6db]">
                <Image
                  src="/legacy/sector-ezhome.png"
                  alt="EZ HOME"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 px-6 sm:px-8 flex items-center justify-between z-10">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight">
                    EZ HOME
                  </h3>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#00F2C2] text-slate-950 flex items-center justify-center font-bold text-sm shadow-md transition-transform group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>

              {/* Card 5: Energy as a Service */}
              <div className="relative h-28 sm:h-32 w-full overflow-hidden group">
                <Image
                  src="/legacy/sector-energy-service.png"
                  alt="Energy as a Service"
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
                <div className="absolute inset-0 px-6 sm:px-8 flex items-center justify-between z-10">
                  <h3 className="text-white font-bold text-base sm:text-lg tracking-tight">
                    Energy as a Service
                  </h3>
                  <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#00F2C2] text-slate-950 flex items-center justify-center font-bold text-sm shadow-md transition-transform group-hover:translate-x-1">
                    <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          SECTION 4: "CONTACT US" (MATCHES IMAGE 5)
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-white text-slate-900 py-14 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          {/* Section Header */}
          <div className="mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
              Contact <span className="text-[#005952]">us</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Form (~58%) */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="p-8 bg-emerald-50 border border-emerald-200 text-center rounded-none">
                  <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-3" />
                  <h3 className="text-lg font-bold text-emerald-950 mb-1">
                    Inquiry Submitted Successfully
                  </h3>
                  <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto">
                    Thank you for reaching out to us. Our administrative team will verify your contact details and get in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-[13px]">
                  {errorMsg && (
                    <div className="p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-none">
                      {errorMsg}
                    </div>
                  )}

                  {/* Row 1: Full Name & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-700 font-medium mb-1">
                        Full Name<span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Input Text"
                        required
                        className="w-full px-3.5 py-2.5 border border-gray-300 text-slate-900 placeholder:text-gray-400 focus:outline-none focus:border-[#005952] rounded-none"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-700 font-medium mb-1">
                        Email address<span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="example@email.com"
                        required
                        className="w-full px-3.5 py-2.5 border border-gray-300 text-slate-900 placeholder:text-gray-400 focus:outline-none focus:border-[#005952] rounded-none"
                      />
                    </div>
                  </div>

                  {/* Row 2: Phone & Company */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-700 font-medium mb-1">
                        Phone<span className="text-red-500">*</span>
                      </label>
                      <div className="flex">
                        <span className="inline-flex items-center px-3 border border-r-0 border-gray-300 bg-gray-50 text-slate-700 text-xs">
                          +91 (India)
                        </span>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="Your phone"
                          required
                          className="w-full px-3.5 py-2.5 border border-gray-300 text-slate-900 placeholder:text-gray-400 focus:outline-none focus:border-[#005952] rounded-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-medium mb-1">
                        Company<span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        placeholder="Your company"
                        className="w-full px-3.5 py-2.5 border border-gray-300 text-slate-900 placeholder:text-gray-400 focus:outline-none focus:border-[#005952] rounded-none"
                      />
                    </div>
                  </div>

                  {/* Row 3: Enquiry Type */}
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">
                      Enquiry Type<span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        name="enquiryType"
                        value={formData.enquiryType}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3.5 py-2.5 border border-gray-300 text-slate-900 bg-white appearance-none focus:outline-none focus:border-[#005952] rounded-none cursor-pointer"
                      >
                        <option value="">Select Option</option>
                        <option value="business">Business Partnership</option>
                        <option value="ev-charging">EV Charging Station Solutions</option>
                        <option value="solar">Solar Energy & Storage</option>
                        <option value="corporate">Corporate Power Solutions</option>
                        <option value="general">General Inquiry</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Row 4: State & City */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-slate-700 font-medium mb-1">
                        State<span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 border border-gray-300 text-slate-900 bg-white appearance-none focus:outline-none focus:border-[#005952] rounded-none cursor-pointer"
                        >
                          <option value="">Select State</option>
                          <option value="delhi">Delhi NCR</option>
                          <option value="maharashtra">Maharashtra</option>
                          <option value="karnataka">Karnataka</option>
                          <option value="gujarat">Gujarat</option>
                          <option value="tamilnadu">Tamil Nadu</option>
                          <option value="other">Other State</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-slate-700 font-medium mb-1">
                        City<span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full px-3.5 py-2.5 border border-gray-300 text-slate-900 bg-white appearance-none focus:outline-none focus:border-[#005952] rounded-none cursor-pointer"
                        >
                          <option value="">Select City</option>
                          <option value="new-delhi">New Delhi</option>
                          <option value="mumbai">Mumbai</option>
                          <option value="bengaluru">Bengaluru</option>
                          <option value="pune">Pune</option>
                          <option value="ahmedabad">Ahmedabad</option>
                          <option value="other">Other City</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Row 5: Your Message */}
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">
                      Your Message<span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={3}
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Write your message here"
                      required
                      className="w-full px-3.5 py-2.5 border border-gray-300 text-slate-900 placeholder:text-gray-400 focus:outline-none focus:border-[#005952] rounded-none resize-none"
                    />
                  </div>

                  {/* Row 6: Captcha */}
                  <div>
                    <label className="block text-slate-700 font-medium mb-1">
                      Enter Displayed Text<span className="text-red-500">*</span>
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        name="captchaInput"
                        value={formData.captchaInput}
                        onChange={handleInputChange}
                        placeholder="Enter the captcha"
                        required
                        className="w-48 px-3.5 py-2.5 border border-gray-300 text-slate-900 placeholder:text-gray-400 focus:outline-none focus:border-[#005952] rounded-none"
                      />
                      <div className="px-4 py-2 bg-gray-200 tracking-widest font-mono font-bold text-slate-800 text-base select-none border border-gray-300">
                        {captchaCode}
                      </div>
                      <button
                        type="button"
                        onClick={refreshCaptcha}
                        className="text-xs font-semibold text-slate-700 hover:text-[#005952] flex items-center gap-1 transition-colors"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Change Image</span>
                      </button>
                    </div>
                  </div>

                  {/* Disclaimer */}
                  <p className="text-[11px] text-slate-500 pt-1">
                    *By submitting the form, you are agreeing to Tata Power&apos;s{" "}
                    <Link href="/terms" className="underline hover:text-slate-900">
                      terms & conditions
                    </Link>
                  </p>

                  {/* Action Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-3 px-8 py-3 bg-[#032B28] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#005952] transition-colors rounded-none cursor-pointer"
                    >
                      <span>{isSubmitting ? "PROCESSING..." : "GENERATE OTP"}</span>
                      <ArrowRight className="w-4 h-4 text-[#00F2C2]" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right Column: Information (~42%) */}
            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-gray-200 pt-8 lg:pt-0 lg:pl-10 space-y-7 text-xs sm:text-[13px]">
              {/* Block 1: Contact Information */}
              <div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900 mb-4">
                  Contact information
                </h3>

                <div className="space-y-4">
                  <div>
                    <span className="font-semibold text-slate-700 block">
                      Toll free number
                    </span>
                    <span className="text-slate-600 block">1800-209-5161</span>
                  </div>

                  <div>
                    <span className="font-semibold text-slate-700 block">
                      Corporate identity no. (CIN)
                    </span>
                    <span className="text-slate-600 block">L28920MH1919PLC000567</span>
                  </div>

                  <div>
                    <span className="font-semibold text-slate-700 block">
                      Registered address
                    </span>
                    <p className="text-slate-600 leading-relaxed">
                      Bombay House, 24, Homi Mody Street, Mumbai - 400 001, Maharashtra, India.
                      <br />
                      Tel: (91 22) 6665 8282 (Contact time: 9am - 5pm)
                    </p>
                  </div>

                  <div>
                    <span className="font-semibold text-slate-700 block">
                      Email address
                    </span>
                    <span className="text-slate-600 block">mediaquery@tatapower.com</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200" />

              {/* Block 2: Shareholders' Relation Team */}
              <div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900 mb-3">
                  Shareholders&apos; relation team
                </h3>

                <div className="space-y-3">
                  <div>
                    <span className="font-semibold text-slate-700 block">
                      Retail Investors/Shareholders
                    </span>
                    <p className="text-slate-600 leading-normal">
                      Mr. Vispi S. Patel
                      <br />
                      Tel: 022 6665 8282
                      <br />
                      Email: investorcomplaints@tatapower.com
                    </p>
                  </div>

                  <div>
                    <span className="font-semibold text-slate-700 block">
                      Institutional Investors
                    </span>
                    <p className="text-slate-600 leading-normal">
                      Mr. Gautam Attravanam (attravanam.gautam@tatapower.com)
                      <br />
                      Mr. Rajesh Lochhani (rajesh.lochhani@tatapower.com)
                    </p>
                  </div>
                </div>
              </div>

              <div className="border-t border-gray-200" />

              {/* Block 3: Authority Under IEPF */}
              <div>
                <h3 className="font-bold text-sm sm:text-base text-slate-900 mb-3">
                  Authority Under IEPF
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="font-semibold text-slate-700 block">
                      Nodal officer
                    </span>
                    <p className="text-slate-600 leading-normal">
                      Vispi S. Patel
                      <br />
                      iepf@tatapower.com
                      <br />
                      022 6665 8282
                    </p>
                  </div>

                  <div>
                    <span className="font-semibold text-slate-700 block">
                      Deputy nodal officer
                    </span>
                    <p className="text-slate-600 leading-normal">
                      Hiteshi Rajyoguru
                      <br />
                      iepf@tatapower.com
                      <br />
                      022 6665 8282
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
