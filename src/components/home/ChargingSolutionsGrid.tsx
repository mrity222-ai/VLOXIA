"use client";

import React from "react";
import Image from "next/image";

interface ChargerProduct {
  id: string;
  name: string;
  voltage: string;
  connector: string;
  image: string;
}

const CHARGER_PRODUCTS: ChargerProduct[] = [
  {
    id: "dc-50-60",
    name: "50/60 kW DC Charger",
    voltage: "Voltage & Current Ratings - 240V",
    connector: "Connector Types - 1 & 2",
    image: "/chargers/dc-50-60.png",
  },
  {
    id: "ac-charger",
    name: "AC Charger",
    voltage: "Voltage & Current Ratings - 240V",
    connector: "Connector Types - 1 & 2",
    image: "/chargers/ac-charger.png",
  },
  {
    id: "ebus-charger",
    name: "e-Bus Charger",
    voltage: "Voltage & Current Ratings - 240V",
    connector: "Connector Types - 1 & 2",
    image: "/chargers/ebus-charger.png",
  },
  {
    id: "dc-30-fleet",
    name: "30kW DC/ Fleet",
    voltage: "Voltage & Current Ratings - 240V",
    connector: "Connector Types - 1 & 2",
    image: "/chargers/dc-30-fleet.png",
  },
];

export default function ChargingSolutionsGrid() {
  return (
    <section className="bg-white text-slate-900 py-10 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header matching exact layout and typography */}
        <div className="max-w-4xl mb-10 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-900 mb-3">
            Find the best EV charging solution
          </h2>
          <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed font-normal">
            From road trip and highway cruise to work and home, quickly recharge at our sleek VLOXIA public EV chargers. Staying in? Enjoy effortless home EV charging in India with our versatile home EV charging solutions.
          </p>
        </div>

        {/* 4 Cards Grid with Exact #D9D0BE Borders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-stretch">
          {CHARGER_PRODUCTS.map((prod) => (
            <div
              key={prod.id}
              className="border border-[#D9D0BE] bg-white rounded-none flex flex-col justify-between overflow-hidden shadow-xs hover:shadow-md transition-shadow duration-200"
            >
              {/* Product Visual Container with embedded Cyan Band Image */}
              <div className="relative w-full aspect-square bg-white flex items-center justify-center overflow-hidden">
                <Image
                  src={prod.image}
                  alt={prod.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  priority
                />
              </div>

              {/* Product Specifications & Title */}
              <div className="p-4 sm:p-5 bg-white flex flex-col justify-start">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 mb-2">
                  {prod.name}
                </h3>
                <p className="text-xs text-slate-600 font-normal leading-normal mb-1">
                  {prod.voltage}
                </p>
                <p className="text-xs text-slate-600 font-normal leading-normal">
                  {prod.connector}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
