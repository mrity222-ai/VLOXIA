"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search } from "lucide-react";
import { BLOGS_DATA } from "@/data/blogsData";

export default function BlogsListingPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = ["All", "EZ CHARGE", "Business", "Insights", "Policy"];

  const filteredBlogs = BLOGS_DATA.filter((post) => {
    const matchesCat =
      selectedCategory === "All" || post.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.subtitle.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const featuredBlog = BLOGS_DATA[0];

  return (
    <div className="min-h-screen bg-white text-slate-900 select-none">
      
      {/* ─────────────────────────────────────────────────────────────
          HERO BANNER
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-gradient-to-b from-[#011B20] to-[#042A32] text-white py-12 sm:py-20 border-b border-[#0A3842]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 text-center">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#00AABB] mb-2 sm:mb-3 block">
            Tata Power EZ CHARGE Knowledge Hub
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white max-w-3xl mx-auto leading-tight mb-3 sm:mb-4">
            Insights, Stories & Records from the EV Frontier
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Explore comprehensive highway road trip records, charging technology breakdowns, franchise business models, and policy updates shaping clean mobility in India.
          </p>

          {/* Search bar */}
          <div className="max-w-md mx-auto mt-6 sm:mt-8 relative">
            <input
              type="text"
              placeholder="Search articles, guides, policies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-slate-400 text-xs sm:text-sm px-4 py-2.5 sm:py-3 pl-10 focus:outline-none focus:border-[#00AABB] rounded-none"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3 sm:top-3.5" />
          </div>
        </div>
      </section>

      {/* ─────────────────────────────────────────────────────────────
          MAIN CONTENT AREA
          ───────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-16">
        
        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 border-b border-gray-100 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-bold tracking-wider uppercase whitespace-nowrap transition-all rounded-none ${
                selectedCategory === cat
                  ? "bg-[#005B60] text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* ── FEATURED STORY (SHOWN WHEN 'ALL' IS ACTIVE AND NO SEARCH) ── */}
        {selectedCategory === "All" && !searchQuery && featuredBlog && (
          <div className="mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 block">
              Featured Story
            </span>
            <Link
              href={`/blogs/${featuredBlog.slug}`}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-6 bg-slate-50 border border-gray-200 overflow-hidden hover:border-[#005B60] hover:shadow-xl transition-all duration-300"
            >
              <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[340px] bg-slate-200 overflow-hidden">
                <Image
                  src={featuredBlog.heroImage}
                  alt={featuredBlog.title}
                  fill
                  priority
                  className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2.5 py-1 bg-[#00AABB]/10 text-[#005B60] text-[10px] font-bold uppercase tracking-widest">
                      {featuredBlog.category}
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs text-slate-500 font-medium">
                      {featuredBlog.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-950 group-hover:text-[#005B60] tracking-tight leading-snug mb-3 transition-colors">
                    {featuredBlog.title}
                  </h2>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 mb-6">
                    {featuredBlog.subtitle}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-xs text-slate-400">
                    {featuredBlog.date}
                  </span>

                  <span className="text-xs font-bold uppercase tracking-wider text-[#005B60] flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    <span>READ ARTICLE</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        )}

        {/* ── BLOGS GRID (ALL 5 ARTICLES) ── */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              All <span className="text-[#0F62AC]">Articles</span>
              <span className="text-sm text-slate-400 font-normal ml-2">
                ({filteredBlogs.length})
              </span>
            </h2>
          </div>

          {filteredBlogs.length === 0 ? (
            <div className="py-16 text-center text-slate-500">
              <p>No articles found matching &quot;{searchQuery}&quot; in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredBlogs.map((post) => (
                <Link
                  key={post.id}
                  href={`/blogs/${post.slug}`}
                  className="group bg-white border border-[#E7E2DC] rounded-none flex flex-col justify-between overflow-hidden hover:shadow-lg hover:-translate-y-0.5 hover:border-[#0F62AC] transition-all duration-300"
                >
                  <div>
                    {/* Thumbnail */}
                    <div className="relative w-full aspect-16/10 bg-slate-100 overflow-hidden">
                      <Image
                        src={post.cardImage}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    </div>

                    {/* Content */}
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#936B53]">
                          {post.category}
                        </span>
                        <span className="text-[11px] text-slate-400">
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0F62AC] leading-snug line-clamp-2 transition-colors mb-2">
                        {post.title}
                      </h3>

                      <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                        {post.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="px-5 pb-5 pt-0 flex items-center justify-between border-t border-gray-100 mt-2 pt-3">
                    <span className="text-[11px] text-slate-400">
                      {post.date}
                    </span>

                    <span className="text-[11px] font-bold text-[#0F62AC] uppercase tracking-wider flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      <span>READ MORE</span>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* ─────────────────────────────────────────────────────────────
          BOTTOM NEWSLETTER & INQUIRY STRIP
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-slate-50 border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Have an EV story or highway road trip to share?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Connect with the Tata Power EZ CHARGE community and share your EV travel experiences.
            </p>
          </div>

          <Link
            href="/contact"
            className="px-6 py-3 bg-[#005B60] hover:bg-[#007077] text-white text-xs sm:text-sm font-bold tracking-wider uppercase transition-colors shrink-0"
          >
            CONNECT WITH US
          </Link>
        </div>
      </section>

    </div>
  );
}
