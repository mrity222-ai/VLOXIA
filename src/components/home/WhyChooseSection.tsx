"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FeatureCard {
  id: string;
  title: string;
  desc: string;
  image: string;
}

const WHY_CHOOSE_CARDS: FeatureCard[] = [
  {
    id: "all-weather",
    title: "All-weather",
    desc: "Built with high-grade, corrosion-resistant materials, our EV chargers endure rain, snow, dust, and extreme temperatures. Charge confidently, no matter the weather.",
    image: "/why-choose/all-weather.jpg",
  },
  {
    id: "hyperconnected",
    title: "Hyperconnected",
    desc: "We stitch together the best EV charging India network, spanning over 620+ cities. From cozy home charging and handy public stops to adding massive bus fleets, our Tata Power EV charging network caters to all EV owners.",
    image: "/why-choose/hyperconnected.jpg",
  },
  {
    id: "trust-of-tata",
    title: "Trust of Tata",
    desc: "With over a century of trusted innovation, Tata Power stands as a pioneer in the EV charging industry in India, using top-quality materials for unmatched reliability. Drive forward with a legacy of excellence and commitment.",
    image: "/why-choose/trust-of-tata.jpg",
  },
  {
    id: "tap-and-charge",
    title: "Tap and Charge",
    desc: "Our EZ CHARGE India card is your key to effortless EV charging. Just tap your card, set your preferences once, and the rest is handled. RFID technology makes it that easy, putting charging convenience right at your fingertips.",
    image: "/why-choose/tap-and-charge.jpg",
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

  // 3 cards displayed simultaneously on desktop, shifting on navigation
  const visibleCards = [
    WHY_CHOOSE_CARDS[startIndex],
    WHY_CHOOSE_CARDS[(startIndex + 1) % WHY_CHOOSE_CARDS.length],
    WHY_CHOOSE_CARDS[(startIndex + 2) % WHY_CHOOSE_CARDS.length],
  ];

  return (
    <section className="bg-[#E4F7FE] text-slate-900 py-10 sm:py-20 lg:py-24 border-b border-sky-100/60 select-none overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header Row with Scroll Reveal and Top-Right Carousel Arrow Buttons */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-6 mb-8 sm:mb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="max-w-3xl"
          >
            <h2 className="text-2xl sm:text-4xl lg:text-[44px] font-bold tracking-tight text-slate-950 mb-3 sm:mb-4 leading-tight">
              Why choose Tata Power EZ CHARGE?
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm lg:text-base leading-relaxed font-normal">
              Tata Power EZ Charge is one of the best EV charging stations in India, offering fast
              and reliable EV car charging stations across the country. Our widespread network of EV
              stations makes it easy to find a spot and power up your vehicle. Trusted for quality
              and convenience, Tata Power EV charging solutions are helping drivers switch to
              greener rides with confidence.
            </p>
          </motion.div>

          {/* Top-Right Outlined Arrow Navigation Controls with Micro-Interactions */}
          <div className="flex items-center gap-2 self-end lg:self-start shrink-0">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={handlePrev}
              className="w-8 h-8 sm:w-9 sm:h-9 border border-slate-400/80 bg-transparent flex items-center justify-center hover:border-slate-800 hover:text-slate-950 text-slate-600 transition-colors cursor-pointer rounded-none"
              aria-label="Previous card"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              type="button"
              onClick={handleNext}
              className="w-8 h-8 sm:w-9 sm:h-9 border border-slate-400/80 bg-transparent flex items-center justify-center hover:border-slate-800 hover:text-slate-950 text-slate-600 transition-colors cursor-pointer rounded-none"
              aria-label="Next card"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>
          </div>
        </div>

        {/* 3 Seamless Frameless Photo Cards Grid with Scroll Reveal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {visibleCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: idx * 0.12, ease: "easeOut" }}
              className="flex flex-col group cursor-default"
            >
              {/* Photo */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-200/60 rounded-none shadow-xs">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Title & Description */}
              <div className="pt-4 flex flex-col justify-between flex-1">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2 tracking-tight">
                  {card.title}
                </h3>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
