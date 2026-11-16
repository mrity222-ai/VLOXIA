"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface FeatureCard {
  id: string;
  title: string;
  desc: string;
  image: string;
}

const WHY_CHOOSE_CARDS: FeatureCard[] = [
  {
    id: "trust",
    title: "Trust of VLOXIA",
    desc: "With deep engineering heritage in clean energy systems, VLOXIA stands as a pioneer in high-reliability EV charging infrastructure, using automotive-grade components for unmatched 99.8% field uptime.",
    image: "/hero/slide-2.jpg",
  },
  {
    id: "tap",
    title: "Tap and Charge",
    desc: "Our EZ CHARGE RFID card is your key to effortless EV charging. Just tap your card, set your preferences once, and the rest is handled. Contactless RFID technology puts charging convenience right at your fingertips.",
    image: "/hero/slide-1.jpg",
  },
  {
    id: "weather",
    title: "All-weather Performance",
    desc: "Built with IP65/IK10 rated corrosion-resistant industrial enclosures, our EV chargers endure monsoon rains, dust storms, and extreme temperatures from -25°C to 55°C without throttling.",
    image: "/hero/slide-3.png",
  },
  {
    id: "ocpp",
    title: "OCPP 2.0.1 Open Protocols",
    desc: "Seamless cloud integration with any central management system (CSMS), automated dynamic load balancing, and instant remote firmware diagnosis.",
    image: "/ev.jpg",
  },
];

export default function WhyChooseSection() {
  const [startIndex, setStartIndex] = useState(0);

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % WHY_CHOOSE_CARDS.length);
  };

  const handlePrev = () => {
    setStartIndex((prev) =>
      prev === 0 ? WHY_CHOOSE_CARDS.length - 1 : prev - 1
    );
  };

  // 3 cards displayed simultaneously on desktop
  const visibleCards = [
    WHY_CHOOSE_CARDS[startIndex],
    WHY_CHOOSE_CARDS[(startIndex + 1) % WHY_CHOOSE_CARDS.length],
    WHY_CHOOSE_CARDS[(startIndex + 2) % WHY_CHOOSE_CARDS.length],
  ];

  return (
    <section className="bg-white text-slate-900 py-16 sm:py-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Header Row with Heading, Paragraph, and Slider Arrows */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-3xl">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 mb-4">
              Why choose <span className="text-blue-600">VLOXIA EZ CHARGE?</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              VLOXIA EZ Charge is one of the premier clean energy &amp; EV infrastructure networks in India,
              offering ultra-fast and reliable DC fast chargers across the country. Our widespread network
              makes it easy to find a spot, authenticate via RFID or mobile app, and power up your vehicle with zero hassle.
            </p>
          </div>

          <div className="flex items-center gap-2 self-end lg:self-auto shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:bg-slate-50 text-slate-700 transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-10 h-10 border border-gray-200 flex items-center justify-center hover:bg-slate-50 text-slate-700 transition-colors"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 3 Photo Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {visibleCards.map((card) => (
            <div
              key={card.id}
              className="border border-gray-100 bg-white rounded-xs overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col group"
            >
              {/* Photo */}
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Text Body */}
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-xl font-bold text-slate-950 mb-2.5">
                    {card.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                    {card.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
