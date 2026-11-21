"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Plus, Minus } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

const FAQS: FaqItem[] = [
  {
    q: "How long does it take to charge an EV at an EV charging station?",
    a: "Charging time depends on the charger capacity and vehicle battery size. Using our 60kW DC Fast Charger, most modern passenger EVs (such as Tata Nexon EV or MG ZS EV) charge from 10% to 80% in approximately 45 to 60 minutes. Standard AC 7.4kW/11kW home chargers typically take 6 to 8 hours for a full overnight replenishment.",
  },
  {
    q: "How quick are EV chargers?",
    a: "EV chargers are classified into AC Level 2 (3.3kW to 22kW) and DC Fast/Ultra-Fast (30kW to 240kW). Our ultra-fast DC highway chargers deliver up to 200km of driving range in just 20 minutes of charging.",
  },
  {
    q: "What is EV charging?",
    a: "EV charging is the process of supplying electrical energy to recharge an electric vehicle's high-voltage onboard traction battery. It requires an EVSE (Electric Vehicle Supply Equipment) that negotiates voltage, temperature, and current parameters with the car's Battery Management System (BMS).",
  },
  {
    q: "What is the charging cost of EV?",
    a: "Public DC fast charging across India typically costs between ₹16 to ₹22 per kWh (unit) plus applicable GST, which translates to roughly ₹1.8 to ₹2.5 per kilometer. Home charging using domestic electricity tariffs averages around ₹6 to ₹9 per unit, costing under ₹1.2 per kilometer.",
  },
  {
    q: "How can I locate the nearest EV charging station?",
    a: "You can open our live interactive map or download the VLOXIA EZ CHARGE mobile app on iOS and Android to see real-time charger availability, plug types (CCS2/Type 2), charging speed, pricing, and navigate directly with Google Maps.",
  },
  {
    q: "What is VLOXIA EZ CHARGE?",
    a: "VLOXIA EZ CHARGE is an end-to-end e-mobility and clean energy ecosystem. We manufacture, install, commission, and cloud-manage heavy-duty commercial DC fast chargers, residential wallboxes, dynamic load balancers, and captive solar carports across India.",
  },
];

export default function FaqAndBlogSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section className="bg-white text-slate-900 py-10 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* ── FREQUENTLY ASKED QUESTIONS ── */}
        <div>
          <div className="max-w-3xl mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 mb-3">
              Frequently asked <span className="text-blue-600">questions</span>
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm leading-relaxed">
              The frequently asked questions section is a reliable source for unlocking answers to some of the
              most crucial inquiries. Please refer to this section for any queries you may have.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            {/* Left Column: Action Button */}
            <div className="lg:col-span-3 order-2 lg:order-1 pt-2 lg:pt-0">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-2.5 border border-slate-900 text-slate-950 text-xs font-bold uppercase tracking-wider hover:bg-slate-950 hover:text-white transition-colors"
              >
                <span>FAQ</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Right Column: Accordion List */}
            <div className="lg:col-span-9 order-1 lg:order-2 divide-y divide-gray-200 border-t border-b border-gray-200">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-4 sm:py-5">
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between text-left gap-4 group"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {faq.q}
                      </span>
                      <span className="shrink-0 w-6 h-6 rounded-full border border-gray-300 flex items-center justify-center text-slate-700 group-hover:border-blue-600 group-hover:text-blue-600 transition-colors">
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="pt-3 pb-1 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-4xl">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
