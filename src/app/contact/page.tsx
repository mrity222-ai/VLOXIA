"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "../../components/animations/ScrollReveal";
import SectorAudienceCarousel from "@/components/home/SectorAudienceCarousel";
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
  RefreshCw,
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

const CAPTCHA_SAMPLES = ["E77pBx", "K94mRt", "W38vLp", "T52qNf", "R81xDy", "M63hZw"];

export default function ContactPage() {
  const [activeStep, setActiveStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const [captchaCode, setCaptchaCode] = useState("E77pBx");
  const [userCaptcha, setUserCaptcha] = useState("");
  const [termsAgreed, setTermsAgreed] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    preferredMode: "On Call",
    solution: "",
    preferredTiming: "",
    address: "",
    pincode: "",
    state: "",
    city: "",
    message: "",
  });

  const handleChangeCaptcha = () => {
    const nextCodes = CAPTCHA_SAMPLES.filter((c) => c !== captchaCode);
    const randomCode = nextCodes[Math.floor(Math.random() * nextCodes.length)];
    setCaptchaCode(randomCode);
    setUserCaptcha("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    // Validate Captcha
    if (userCaptcha.trim().toLowerCase() !== captchaCode.toLowerCase()) {
      setErrorMsg("Please enter the correct displayed captcha text.");
      setIsSubmitting(false);
      return;
    }

    // Validate Terms checkbox
    if (!termsAgreed) {
      setErrorMsg("Please check the box to agree to the terms & conditions.");
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "QUOTE",
          fullName: formData.fullName,
          phone: formData.phone,
          email: formData.email || undefined,
          companyName: formData.companyName || undefined,
          city: formData.city
            ? `${formData.city}${formData.state ? `, ${formData.state}` : ""}${formData.pincode ? ` - ${formData.pincode}` : ""}`
            : undefined,
          solution: formData.solution || "EV Charging Infrastructure",
          customerType: formData.preferredMode || "commercial",
          message: [
            formData.message || "Consultation request from Contact page",
            formData.address ? `Address: ${formData.address}` : "",
            formData.preferredTiming ? `Preferred Timing: ${formData.preferredTiming}` : "",
          ]
            .filter(Boolean)
            .join(" | "),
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
      {/* ── 1. HERO HEADER SECTION (EXACT REFERENCE: media_1795068195328_34f47c49.png) ── */}
      <section className="relative w-full bg-[#011321] text-white overflow-hidden py-12 sm:py-20 lg:py-24 border-b border-[#082434] select-none">
        {/* Floating geometric diamond particle pattern on the right */}
        <div className="absolute right-0 top-0 bottom-0 w-full sm:w-2/3 pointer-events-none opacity-40 overflow-hidden">
          <div className="relative w-full h-full">
            <Image
              src="/contact/hero-pattern.png"
              alt="Floating Geometric Particle Motif"
              fill
              className="object-cover object-right"
              priority
            />
          </div>
        </div>

        {/* Hero Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Breadcrumb */}
          <div className="text-xs font-semibold tracking-wider text-slate-300 uppercase mb-3 sm:mb-4 flex items-center gap-2">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <span className="text-slate-500">/</span>
            <span className="text-slate-400">Connect</span>
            <span className="text-slate-500">/</span>
            <span className="text-white font-semibold">Contact us</span>
          </div>

          {/* Heading: Get in touch with us (with 'us' in vibrant mint cyan #00F2C2) */}
          <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-[54px] font-bold tracking-tight text-white leading-tight mb-3 sm:mb-4 max-w-3xl">
            Get in touch with <span className="text-[#00F2C2]">us</span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-200 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl font-normal">
            Need a charging solution? Be it any category—fleet, workplace, or home—EZ CHARGE has a
            seamless EV charging solution for you
          </p>
        </div>
      </section>

      {/* ── 2. TWO-COLUMN FORM & SHOWCASE (EXACT REFERENCE: media_1795068222088_7ab78d98.png) ── */}
      <section id="enquiry-form" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* ── LEFT COLUMN: INQUIRY FORM (lg:col-span-7) ── */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              {/* Top small indicator: *all are mandatory fields */}
              <p className="text-xs text-slate-400 italic mb-5">*all are mandatory fields</p>

              {errorMsg && (
                <div className="p-4 mb-6 rounded-xs bg-red-50 border border-red-200 text-xs sm:text-sm text-red-700">
                  {errorMsg}
                </div>
              )}

              {submitted ? (
                <div className="p-10 rounded-xs bg-emerald-50 border border-emerald-200 text-center space-y-4 my-8">
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-emerald-950">
                    Enquiry Successfully Submitted!
                  </h3>
                  <p className="text-sm text-emerald-800 max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out to VLOXIA Systems. Our dedicated engineering desk has
                    received your requirements and will connect with you shortly.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: "",
                          companyName: "",
                          email: "",
                          phone: "",
                          preferredMode: "On Call",
                          solution: "",
                          preferredTiming: "",
                          address: "",
                          pincode: "",
                          state: "",
                          city: "",
                          message: "",
                        });
                        setUserCaptcha("");
                      }}
                      className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#032B28] hover:bg-[#005952] text-white text-xs font-bold uppercase tracking-wider rounded-xs transition-colors"
                    >
                      <span>Submit Another Enquiry</span>
                      <ArrowRight className="w-4 h-4 text-[#00F2C2]" />
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-slate-800">
                  {/* Row 1: Name * & Company * */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="Input Text"
                        className="w-full px-3.5 py-2.5 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 placeholder:text-slate-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Company <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="Your company"
                        className="w-full px-3.5 py-2.5 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email * & Phone * */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="example@email.com"
                        className="w-full px-3.5 py-2.5 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 placeholder:text-slate-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Phone <span className="text-red-500">*</span>
                      </label>
                      <div className="flex border border-gray-300 rounded-xs overflow-hidden focus-within:border-[#005952] focus-within:ring-1 focus-within:ring-[#005952]">
                        <div className="bg-slate-50 border-r border-gray-300 px-2.5 py-2.5 text-xs font-medium text-slate-600 flex items-center gap-1 shrink-0 select-none">
                          <span>+91 | India</span>
                          <ChevronDown className="w-3 h-3 text-slate-500" />
                        </div>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="Phone number"
                          className="w-full px-3.5 py-2.5 text-sm focus:outline-hidden bg-white text-slate-900 placeholder:text-slate-400"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Preferred mode of contact & I am enquiring for * */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Preferred mode of contact
                      </label>
                      <div className="relative">
                        <select
                          value={formData.preferredMode}
                          onChange={(e) =>
                            setFormData({ ...formData, preferredMode: e.target.value })
                          }
                          className="w-full appearance-none px-3.5 py-2.5 pr-8 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 cursor-pointer"
                        >
                          <option value="On Call">On Call</option>
                          <option value="WhatsApp">WhatsApp</option>
                          <option value="Email">Email</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        I am enquiring for <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          value={formData.solution}
                          onChange={(e) => setFormData({ ...formData, solution: e.target.value })}
                          className="w-full appearance-none px-3.5 py-2.5 pr-8 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 cursor-pointer"
                        >
                          <option value="">--None--</option>
                          <option value="EV Charging Infrastructure">
                            EV Charging Infrastructure
                          </option>
                          <option value="Solar Energy EPC">Solar Energy EPC</option>
                          <option value="Energy Storage & Lithium BESS">
                            Energy Storage &amp; Lithium BESS
                          </option>
                          <option value="Power Solutions & Backup">
                            Power Solutions &amp; Backup
                          </option>
                          <option value="Fleet & Commercial EV Hub">Fleet &amp; Commercial Hub</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Row 4: Preferred Timings of Contact * & Address * */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Preferred Timings of Contact <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          value={formData.preferredTiming}
                          onChange={(e) =>
                            setFormData({ ...formData, preferredTiming: e.target.value })
                          }
                          className="w-full appearance-none px-3.5 py-2.5 pr-8 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 cursor-pointer"
                        >
                          <option value="">--None--</option>
                          <option value="Morning (9 AM - 12 PM)">Morning (9 AM - 12 PM)</option>
                          <option value="Afternoon (12 PM - 4 PM)">Afternoon (12 PM - 4 PM)</option>
                          <option value="Evening (4 PM - 7 PM)">Evening (4 PM - 7 PM)</option>
                          <option value="Anytime during business hours">
                            Anytime during business hours
                          </option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder="Your Address"
                        className="w-full px-3.5 py-2.5 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  {/* Row 5: Pin Code * & State * & City * */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Pin Code <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={formData.pincode}
                        onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                        placeholder="000 000"
                        className="w-full px-3.5 py-2.5 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 placeholder:text-slate-400"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        State <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          value={formData.state}
                          onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                          className="w-full appearance-none px-3.5 py-2.5 pr-8 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 cursor-pointer"
                        >
                          <option value="">Select State</option>
                          <option value="Delhi">Delhi</option>
                          <option value="Haryana">Haryana</option>
                          <option value="Uttar Pradesh">Uttar Pradesh</option>
                          <option value="Maharashtra">Maharashtra</option>
                          <option value="Karnataka">Karnataka</option>
                          <option value="Tamil Nadu">Tamil Nadu</option>
                          <option value="Gujarat">Gujarat</option>
                          <option value="Rajasthan">Rajasthan</option>
                          <option value="West Bengal">West Bengal</option>
                          <option value="Other">Other State</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                        City <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <select
                          required
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full appearance-none px-3.5 py-2.5 pr-8 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 cursor-pointer"
                        >
                          <option value="">Select City</option>
                          <option value="New Delhi">New Delhi</option>
                          <option value="Gurugram">Gurugram</option>
                          <option value="Noida">Noida</option>
                          <option value="Faridabad">Faridabad</option>
                          <option value="Mumbai">Mumbai</option>
                          <option value="Bengaluru">Bengaluru</option>
                          <option value="Pune">Pune</option>
                          <option value="Chennai">Chennai</option>
                          <option value="Hyderabad">Hyderabad</option>
                          <option value="Ahmedabad">Ahmedabad</option>
                          <option value="Kolkata">Kolkata</option>
                          <option value="Other">Other</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Row 6: Comment (full width textarea) */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Comment
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your message here"
                      className="w-full px-3.5 py-2.5 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 placeholder:text-slate-400"
                    />
                  </div>

                  {/* Row 7: Enter Displayed Text* (Captcha) */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Enter Displayed Text <span className="text-red-500">*</span>
                    </label>
                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                      <input
                        type="text"
                        required
                        value={userCaptcha}
                        onChange={(e) => setUserCaptcha(e.target.value)}
                        placeholder="Enter the captcha"
                        className="flex-1 min-w-[120px] max-w-full sm:max-w-[190px] px-3.5 py-2.5 rounded-xs border border-gray-300 text-sm focus:outline-hidden focus:border-[#005952] focus:ring-1 focus:ring-[#005952] bg-white text-slate-900 placeholder:text-slate-400 font-mono"
                      />

                      {/* Captcha Display Box matching reference */}
                      <div className="px-3.5 sm:px-4 py-2 bg-slate-200 border border-slate-300 text-slate-800 font-serif font-bold text-base tracking-widest select-none shadow-inner rounded-xs">
                        <span className="italic transform inline-block skew-x-6">{captchaCode}</span>
                      </div>

                      {/* Change Image Link Button */}
                      <button
                        type="button"
                        onClick={handleChangeCaptcha}
                        className="text-xs font-bold text-slate-800 hover:text-[#005952] transition-colors flex items-center gap-1 cursor-pointer underline underline-offset-2 shrink-0"
                      >
                        <RefreshCw className="w-3 h-3 text-slate-500" />
                        <span>Change Image</span>
                      </button>
                    </div>
                  </div>

                  {/* Row 8: Checkbox Terms & Conditions */}
                  <div className="pt-2">
                    <label className="flex items-start gap-2.5 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={termsAgreed}
                        onChange={(e) => setTermsAgreed(e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded-xs border-gray-300 text-[#005952] focus:ring-[#005952] cursor-pointer"
                      />
                      <span className="text-xs text-slate-600 leading-normal">
                        *By submitting the form, you are agreeing to VLOXIA&apos;s{" "}
                        <Link
                          href="/terms-of-service"
                          className="text-[#005952] underline underline-offset-2 hover:text-[#032B28] font-semibold"
                        >
                          terms &amp; conditions
                        </Link>
                      </span>
                    </label>
                  </div>

                  {/* Row 9: Submit Button (High-Contrast Dark #01171F Button with Arrow) */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#01171F] hover:bg-[#005952] text-white font-bold uppercase tracking-wider px-8 py-3.5 rounded-xs transition-all text-xs cursor-pointer active:scale-95 disabled:opacity-50 shadow-md group"
                    >
                      <span>{isSubmitting ? "PROCESSING..." : "SUBMIT ENQUIRY"}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#00F2C2] transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Row 10: Disclaimer Banner (Vibrant Cyan Strip matching reference) */}
            <div className="mt-8 p-3.5 bg-[#00F2C2] text-[#01171F] font-medium text-xs leading-relaxed rounded-xs shadow-xs">
              *VLOXIA does not charge any fee for enquiries. Please beware of frauds and provide
              details only through this official website.
            </div>
          </div>

          {/* ── RIGHT COLUMN: EV CHARGING STATION PHOTO SHOWCASE (lg:col-span-5) ── */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative w-full h-full min-h-[260px] sm:min-h-[380px] lg:min-h-[640px] rounded-xs overflow-hidden border border-gray-200 shadow-md">
              <Image
                src="/contact/ev-charging-showcase.jpg"
                alt="VLOXIA Electric Vehicle Charging Station Canopy & Electric Car"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 42vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. "GO ANYWHERE, CHARGE EV-ERYWHERE" SECTOR CAROUSEL (POSITION 3) ── */}
      <SectorAudienceCarousel />

      {/* ── 4. DIRECT CONTACT CHANNELS (POSITION 4) ── */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 border-t border-gray-100">
        <ScrollReveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-950">
                Direct Contact <span className="text-shimmer font-bold">Channels</span>
              </h2>
            </div>
            <p className="text-slate-500 text-sm max-w-md leading-relaxed">
              Gain a deeper understanding of our touchpoints and reach the right engineering desk
              immediately.
            </p>
          </div>
        </ScrollReveal>

        {/* 2x2 Grid with brand badges */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CONTACT_CHANNELS.map((channel, idx) => {
            const Icon = channel.icon;
            return (
              <ScrollReveal key={idx} delay={idx * 0.08}>
                <div className="card-hover-effect lift-effect bg-white rounded-xs border border-[#D9D0BE]/80 p-8 hover:border-[#005952] hover:shadow-xl transition-all flex flex-col justify-between h-full">
                  <div>
                    <div className="w-10 h-10 rounded-xs bg-[#032B28] text-[#00F2C2] flex items-center justify-center mb-5 shrink-0 shadow-sm shadow-emerald-950/20">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-950 tracking-tight mb-2">
                      {channel.title}
                    </h3>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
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
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-16 border-t border-gray-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Heading & Subtitle */}
          <div className="lg:col-span-5 space-y-4">
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-slate-950 leading-tight">
                What Happens After You Inquire?
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed mt-3">
                We follow a structured 3-stage milestone procedure to take your site from concept
                audit to live grid power.
              </p>

              <div className="pt-4">
                <div className="p-6 rounded-xs bg-slate-50 border border-[#D9D0BE] space-y-3">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-600">
                    <ShieldCheck className="w-4 h-4 text-[#005952]" />
                    <span>Transparent Pricing</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    No hidden contractor markups. Every single transformer, panel, and cable is
                    transparently specified.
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
                        <span
                          className={`text-xs font-mono font-bold px-2.5 py-1 rounded-xs ${
                            isActive ? "bg-[#00F2C2] text-[#032B28]" : "bg-black/5 text-slate-800"
                          }`}
                        >
                          {step.n}
                        </span>
                        <h4
                          className={`text-base sm:text-lg font-bold ${
                            isActive ? "text-white" : "text-slate-950"
                          }`}
                        >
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
          <div className="rounded-xs bg-[#032B28] border border-[#0F352E] text-white p-8 sm:p-14 relative overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-2xl space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#00F2C2]">
                Instant Connect
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
                Need Urgent Technical Assistance?
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Our direct customer engineering line is active Monday through Saturday. You can also
                chat directly with our project leads via WhatsApp.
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
