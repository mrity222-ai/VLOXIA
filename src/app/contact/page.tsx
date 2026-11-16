"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../../components/animations/ScrollReveal";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Send,
} from "lucide-react";

const CONTACT_CHANNELS = [
  {
    icon: MapPin,
    title: "Registered Corporate Office",
    desc: "A3/55, Sector 15, Rohini, Delhi 110089. Accessible via Delhi Metro (Rohini West / Sector 18).",
    action: "View on Google Maps",
    href: "https://maps.google.com/?q=Sector+15+Rohini+Delhi",
  },
  {
    icon: Phone,
    title: "Phone & WhatsApp Desk",
    desc: "+91 8178810456. Direct technical desk for site audits, hardware inquiries, and vendor alliances.",
    action: "Call +91 8178810456",
    href: "tel:+918178810456",
  },
  {
    icon: Mail,
    title: "Official Email Inquiries",
    desc: "vloxiasystems@gmail.com. Verified official email for RFPs, tenders, single-line diagrams, and quotes.",
    action: "Send Email Direct",
    href: "mailto:vloxiasystems@gmail.com",
  },
  {
    icon: Clock,
    title: "Operating Hours & NOC",
    desc: "Mon – Sat: 9:00 AM – 7:00 PM IST. 24/7 emergency telemetry and NOC monitoring for SLA contract holders.",
    action: "Schedule Meeting",
    href: "#enquiry-form",
  },
];

const WHAT_TO_EXPECT = [
  {
    n: "01",
    title: "Site Audit & Technical Feasibility Assessment",
    desc: "Our senior electrical engineers review your consumption bills, roof or ground dimensions, existing transformer capacity, and grid interconnection limits within 24 hours.",
  },
  {
    n: "02",
    title: "Custom Single-Line Diagram & Commercial BOM",
    desc: "You receive an itemized bill of materials (BOM) featuring Tier-1 OEM hardware, transparent civil/electrical scope, and detailed IRR/payback financial calculations.",
  },
  {
    n: "03",
    title: "Turnkey Commissioning & Net-Metering NOC",
    desc: "From foundation pouring to CEIG clearance and DISCOM grid-synchronization, our certified execution team handles end-to-end commissioning.",
  },
];

export default function ContactPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    city: "",
    solution: "solar-energy",
    customerType: "commercial",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "QUOTE",
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email || undefined,
          city: formData.city || undefined,
          solution: formData.solution,
          customerType: formData.customerType,
          message: formData.message || "Consultation request from Contact page",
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
    <div className="bg-white text-slate-900 font-sans antialiased selection:bg-[#005952] selection:text-white">
      
      {/* ── 1. HERO SECTION (HOMEPAGE FULL-BLEED CINEMATIC DARK STYLE) ── */}
      <section className="relative w-full min-h-[380px] sm:min-h-[460px] lg:min-h-[500px] flex items-center bg-black overflow-hidden select-none border-b border-[#082434]">
        {/* Full-bleed background image aligned to right */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/vision/hero-control-room.png"
            alt="Contact VLOXIA systems for engineering consultation"
            fill
            priority
            className="object-cover object-right md:object-center"
            sizes="100vw"
          />
          {/* Cinematic Left Vignette Overlay ensuring text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 lg:via-black/75 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 sm:py-24 w-full">
          {/* Breadcrumb */}
          <div className="text-xs font-semibold tracking-wider text-slate-300 uppercase mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-slate-400">Connect</span>
            <span className="text-slate-500">/</span>
            <span className="text-white font-semibold">Contact us</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-white leading-[1.14] mb-4 sm:mb-5 max-w-3xl">
            Contact VLOXIA systems for engineering consultation
          </h1>

          {/* Subtitle */}
          <p className="text-slate-200 text-xs sm:text-sm lg:text-base leading-relaxed mb-8 max-w-2xl font-normal">
            Ready to start your clean energy journey? Our senior engineers and consultants are here to help — reach out for site audits, commercial quotations, or partnership enquiries.
          </p>

          {/* Outlined Action Button with Mint Arrow */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#enquiry-form"
              className="inline-flex items-center gap-2.5 px-6 py-2.5 sm:py-3 border border-white text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:border-[#00F2C2] hover:text-[#00F2C2] hover:bg-white/5 transition-all group"
            >
              <span>SUBMIT PROJECT RFP</span>
              <ArrowRight className="w-4 h-4 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="tel:+918178810456"
              className="inline-flex items-center gap-2 px-6 py-2.5 sm:py-3 text-white/80 hover:text-white text-xs sm:text-sm font-semibold tracking-wider uppercase transition-colors"
            >
              <span>CALL +91 81788 104 56 →</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── 2. SEND AN ENQUIRY FORM SECTION (NOW POSITION 2 DIRECTLY AFTER HERO!) ── */}
      <section id="enquiry-form" className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-gray-100 bg-slate-50/40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Context & Assurances */}
          <div className="lg:col-span-5 space-y-6">
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-950 leading-tight">
                Send an Engineering <span className="text-shimmer font-bold">Enquiry</span>
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed mt-3">
                Fill in your project requirements below. Our technical engineering desk typically responds within 24 business hours with initial single-line feasibility.
              </p>

              <div className="space-y-4 pt-4">
                {[
                  { title: "NDA & Commercial Privacy", desc: "All client drawings and load profiles are kept strictly confidential." },
                  { title: "No Obligation Site Audit", desc: "Initial rooftop and EV feasibility review without consulting fees." },
                  { title: "Turnkey Single-Point SLA", desc: "Single warranty for solar modules, inverters, chargers, and switchgear." },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-950 tracking-tight">{item.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Clean Form Container */}
          <div className="lg:col-span-7">
            <ScrollReveal delay={0.15}>
              <div className="rounded-3xl border border-gray-200 bg-white p-8 sm:p-10 shadow-xs">
                <div className="mb-8">
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-950 tracking-tight">
                    Project Scope &amp; Site Details
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">
                    Provide your technical requirements so we can assign the specialized vertical engineer.
                  </p>
                </div>

                {errorMsg && (
                  <div className="p-4 mb-6 rounded-xl bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700">
                    {errorMsg}
                  </div>
                )}

                {submitted ? (
                  <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                    <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-bold text-emerald-900">
                      Enquiry Successfully Submitted!
                    </h4>
                    <p className="text-xs sm:text-sm text-emerald-700 max-w-md mx-auto">
                      Thank you for reaching out to VLOXIA Systems. A senior project engineer will analyze your requirements and connect with you shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Business Email
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="you@company.com"
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          City / Operating Location
                        </label>
                        <input
                          type="text"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          placeholder="e.g. New Delhi, Gurugram, Noida..."
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Interested Solution *
                        </label>
                        <select
                          required
                          value={formData.solution}
                          onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        >
                          <option value="solar-energy">Solar Energy EPC</option>
                          <option value="ev-charging">EV Charging Infrastructure</option>
                          <option value="energy-storage">Energy Storage &amp; Lithium BESS</option>
                          <option value="power-solutions">Power Solutions &amp; Backup</option>
                          <option value="multiple">Integrated Multi-Technology Solution</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Customer / Sector Type *
                        </label>
                        <select
                          required
                          value={formData.customerType}
                          onChange={(e) => setFormData({ ...formData, customerType: e.target.value })}
                          className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                        >
                          <option value="commercial">Commercial Real Estate &amp; Retail</option>
                          <option value="residential">Residential &amp; Housing Society</option>
                          <option value="industrial">Industrial &amp; Manufacturing</option>
                          <option value="mobility">Fleet &amp; Logistics Operator</option>
                          <option value="institutional">Institutional &amp; Healthcare</option>
                          <option value="channel-partner">Dealer / Channel Partner</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Project Requirement &amp; Scope
                      </label>
                      <textarea
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Describe your site details, required power capacity, timeline, or any specific engineering requirements..."
                        className="w-full px-4 py-3 rounded-xs border border-gray-200 text-sm focus:outline-hidden focus:border-[#005952] bg-white text-slate-900"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#032B28] hover:bg-[#005952] text-white font-bold uppercase tracking-wider px-8 py-3.5 rounded-xs transition-all text-xs cursor-pointer active:scale-95 disabled:opacity-50"
                      >
                        <span>{isSubmitting ? "Submitting Enquiry..." : "Submit Project Enquiry"}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#00F2C2]" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>

        </div>
      </section>

      {/* ── 3. DIRECT CONTACT CHANNELS (NOW POSITION 3) ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-gray-100">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-950">
                Direct Contact <span className="text-shimmer font-bold">Channels</span>
              </h2>
            </div>
            <p className="text-slate-500 text-sm sm:text-base max-w-md leading-relaxed">
              Gain a deeper understanding of our touchpoints and reach the right engineering desk immediately.
            </p>
          </div>
        </ScrollReveal>

        {/* 2x2 Grid with brand badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {CONTACT_CHANNELS.map((channel, idx) => {
            const Icon = channel.icon;
            return (
              <ScrollReveal key={idx} delay={idx * 0.1}>
                <div
                  className="card-hover-effect lift-effect bg-white rounded-xs border border-[#D9D0BE]/80 p-8 sm:p-10 hover:border-[#005952] hover:shadow-xl transition-all flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xs bg-[#032B28] text-[#00F2C2] flex items-center justify-center mb-6 shrink-0 shadow-sm shadow-emerald-950/20">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight mb-2.5">
                      {channel.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                      {channel.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <a
                      href={channel.href}
                      className="text-xs font-bold text-[#005952] flex items-center gap-1.5 hover:text-[#032B28] transition-colors"
                    >
                      <span>{channel.action}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#00F2C2]" />
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </section>

      {/* ── 4. WHAT TO EXPECT: NUMBERED ACCORDION (01, 02, 03) ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 lg:py-20 border-t border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-5 space-y-4">
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-slate-950 leading-tight">
                What Happens After You Inquire?
              </h2>
              <p className="text-slate-500 text-sm sm:text-base leading-relaxed mt-3">
                We follow a structured 3-stage milestone procedure to take your site from concept audit to live grid power.
              </p>

              <div className="pt-4">
                <div className="p-6 rounded-xs bg-slate-50 border border-[#D9D0BE] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                    <ShieldCheck className="w-4 h-4 text-[#005952]" />
                    <span>Transparent Pricing</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    No hidden contractor markups. Every single transformer, panel, and cable is transparently specified.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Numbered Step Accordion */}
          <div className="lg:col-span-7 space-y-4">
            {WHAT_TO_EXPECT.map((step, idx) => {
              const isActive = activeStep === idx;
              return (
                <ScrollReveal key={step.n} delay={idx * 0.08}>
                  <div
                    onClick={() => setActiveStep(idx)}
                    className={`cursor-pointer transition-all duration-200 rounded-xs p-6 sm:p-7 ${
                      isActive
                        ? "bg-[#032B28] text-white shadow-md border border-[#032B28]"
                        : "bg-white hover:bg-slate-50 border border-[#D9D0BE] text-slate-800"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-xs ${
                          isActive ? "bg-[#00F2C2] text-[#032B28]" : "bg-black/5 text-slate-800"
                        }`}>
                          {step.n}
                        </span>
                        <h4 className={`text-base sm:text-lg font-bold ${
                          isActive ? "text-white" : "text-slate-950"
                        }`}>
                          {step.title}
                        </h4>
                      </div>
                      <div>
                        {isActive ? (
                          <ChevronUp className="w-5 h-5 text-[#00F2C2]" />
                        ) : (
                          <ChevronDown className="w-5 h-5 text-slate-400" />
                        )}
                      </div>
                    </div>

                    {isActive && (
                      <p className="mt-4 text-sm text-slate-200 leading-relaxed pl-11 pt-3 border-t border-white/20">
                        {step.desc}
                      </p>
                    )}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>

      {/* ── 5. BOTTOM DARK CTA BANNER ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 pb-16 lg:pb-24">
        <ScrollReveal>
          <div className="rounded-xs bg-[#032B28] border border-[#0F352E] text-white p-8 sm:p-14 lg:p-16 relative overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-2xl space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00F2C2]">
                Instant Connect
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                Need Urgent Technical Assistance?
              </h2>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Our direct customer engineering line is active Monday through Saturday. You can also chat directly with our project leads via WhatsApp.
              </p>
              <div className="pt-3">
                <a
                  href="tel:+918178810456"
                  className="btn-hover-effect inline-flex items-center gap-3 bg-[#005952] hover:bg-[#00F2C2] hover:text-[#032B28] text-white font-bold uppercase tracking-wider px-8 py-3.5 rounded-xs transition-all text-xs sm:text-sm shadow-lg active:scale-95 group"
                >
                  <span>Call +91 81788 104 56</span>
                  <ArrowRight className="w-4 h-4 text-[#00F2C2] group-hover:text-[#032B28]" />
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

    </div>
  );
}
