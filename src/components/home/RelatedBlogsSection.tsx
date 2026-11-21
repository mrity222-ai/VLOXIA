"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface BlogCard {
  id: number;
  image: string;
  category: string;
  title: string;
  date: string;
  href: string;
}

const BLOG_POSTS: BlogCard[] = [
  {
    id: 1,
    image: "/blogs/blog-1.jpg",
    category: "EZ CHARGE",
    title: "How did an EV conquer the Golden Triangle Drive in 13...",
    date: "November 13, 2026",
    href: "/blogs/how-did-an-ev-conquer-the-golden-triangle-drive-in-13-hours",
  },
  {
    id: 2,
    image: "/blogs/blog-2.jpg",
    category: "EZ CHARGE",
    title: "How to Use the Tata Power EZ CHARGE App for EV...",
    date: "October 30, 2026",
    href: "/blogs/how-to-use-tata-power-ez-charge-app",
  },
  {
    id: 3,
    image: "/blogs/blog-3.jpg",
    category: "EZ CHARGE",
    title: "EV Charging Station Franchise in India: How to...",
    date: "October 28, 2026",
    href: "/blogs/ev-charging-station-franchise-in-india",
  },
  {
    id: 4,
    image: "/blogs/blog-4.jpg",
    category: "EZ CHARGE",
    title: "Ethanol vs Electric Vehicles in India: Which Is Better?",
    date: "October 26, 2026",
    href: "/blogs/ethanol-vs-electric-vehicles-in-india",
  },
  {
    id: 5,
    image: "/blogs/blog-5.jpg",
    category: "EZ CHARGE",
    title: "EV subsidies in Central and State...",
    date: "October 23, 2026",
    href: "/blogs/ev-subsidies-in-central-and-state",
  },
];

export default function RelatedBlogsSection() {
  return (
    <section className="bg-white text-slate-900 py-10 sm:py-16 lg:py-20 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        
        {/* ── SECTION HEADER (MATCHES SCREENSHOT EXACTLY) ── */}
        <div className="flex items-center justify-between mb-6 sm:mb-10">
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-950">
            Related <span className="text-[#1E65B5]">blogs</span>
          </h2>

          <Link
            href="/blogs"
            className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700 hover:text-[#1E65B5] inline-flex items-center gap-1.5 transition-colors group"
          >
            <span>VIEW ALL</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* ── 5-CARD RESPONSIVE GRID (MATCHES SCREENSHOT EXACTLY) ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5 lg:gap-6">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.id}
              href={post.href}
              className="group bg-white border border-[#E7E2DC] rounded-none flex flex-col justify-between overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 hover:border-[#1E65B5]"
            >
              <div>
                {/* Photo Thumbnail */}
                <div className="relative w-full aspect-16/10 bg-slate-100 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                </div>

                {/* Content */}
                <div className="p-4 sm:p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#936B53] block mb-2">
                    {post.category}
                  </span>

                  <h3 className="text-xs sm:text-[13px] font-bold text-slate-900 group-hover:text-[#1E65B5] leading-snug line-clamp-2 transition-colors">
                    {post.title}
                  </h3>
                </div>
              </div>

              {/* Date Footer */}
              <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0">
                <span className="text-[11px] text-slate-400 font-sans">
                  {post.date}
                </span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}