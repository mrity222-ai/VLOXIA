import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { BLOGS_DATA, BlogPost } from "@/data/blogsData";
import BlogTableOfContents from "@/components/blog/BlogTableOfContents";
import BlogShareButtons from "@/components/blog/BlogShareButtons";
import BlogAudioPlayer from "@/components/blog/BlogAudioPlayer";
import BlogFaqAccordion from "@/components/blog/BlogFaqAccordion";
import { ArrowLeft, ArrowRight, Calendar, Clock, ChevronRight } from "lucide-react";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return BLOGS_DATA.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOGS_DATA.find((p) => p.slug === slug);
  if (!post) return { title: "Blog Not Found" };

  return {
    title: `${post.title} | Tata Power EZ CHARGE Blogs`,
    description: post.subtitle,
    openGraph: {
      title: post.title,
      description: post.subtitle,
      images: [{ url: post.heroImage }],
    },
  };
}

export default async function BlogPostDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = BLOGS_DATA.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  // Related articles (excluding current)
  const relatedArticles = BLOGS_DATA.filter((p) => p.slug !== slug).slice(0, 3);

  return (
    <article className="min-h-screen bg-white text-slate-900 select-none">
      
      {/* ─────────────────────────────────────────────────────────────
          HERO BANNER (MATCHES USER SCREENSHOT EXACTLY)
          Full-bleed photo, dark vignette on left, white typography
          ───────────────────────────────────────────────────────────── */}
      <header className="relative w-full min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] flex items-center bg-black overflow-hidden border-b border-gray-200">
        {/* Full-bleed background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src={post.heroImage}
            alt={post.title}
            fill
            priority
            className="object-cover object-center lg:object-right"
          />
          {/* Multi-layer gradient overlays ensuring legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 to-transparent lg:via-black/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30" />
        </div>

        {/* Content Container */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 w-full py-10 sm:py-16">
          
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 text-xs text-slate-300 mb-4 sm:mb-6 flex-wrap">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <Link href="/blogs" className="hover:text-white transition-colors">
              Blogs
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-slate-300 truncate max-w-[200px] sm:max-w-md">
              {post.title}
            </span>
          </nav>

          {/* Title */}
          <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-[46px] font-bold text-white tracking-tight leading-[1.18] max-w-3xl mb-3 sm:mb-4">
            {post.title}
          </h1>

          {/* Subtitle */}
          <p className="text-slate-200 text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mb-4 sm:mb-6">
            {post.subtitle}
          </p>

          {/* Metadata pill */}
          <div className="flex items-center gap-2.5 sm:gap-3 text-[11px] sm:text-xs text-slate-300 font-semibold tracking-wider uppercase">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              {post.date}
            </span>
            <span className="text-slate-500">—</span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              {post.readTime}
            </span>
          </div>

        </div>
      </header>

      {/* ─────────────────────────────────────────────────────────────
          MAIN ARTICLE BODY (2-COLUMN LAYOUT MATCHING SCREENSHOT)
          Left: Sticky Sections TOC, Share Buttons, Audio Player
          Right: Rich Article Sections, Tables, Collages, FAQs
          ───────────────────────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* ── LEFT SIDEBAR (STICKY) ── */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <BlogTableOfContents sections={post.sections} />
            <BlogShareButtons title={post.title} />
            <BlogAudioPlayer totalDuration={post.audioDuration} />
          </aside>

          {/* ── RIGHT MAIN CONTENT ── */}
          <main className="lg:col-span-8 space-y-12 text-slate-700 leading-relaxed text-base sm:text-[17px]">
            
            {/* ── SECTION: INTRODUCTION ── */}
            <section id="introduction" className="space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                Introduction
              </h2>
              {post.introParagraphs.map((para, i) => (
                <p key={i} className="leading-relaxed">
                  {para}
                </p>
              ))}

              {/* In-Article Image Collage (if present) */}
              {post.inArticleImage && (
                <div className="mt-8 pt-2">
                  <div className="relative w-full aspect-16/9 sm:aspect-21/10 rounded-sm overflow-hidden border border-gray-200 bg-slate-100 shadow-md">
                    <Image
                      src={post.inArticleImage.src}
                      alt={post.inArticleImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover"
                    />
                  </div>
                  <p className="text-xs sm:text-sm text-center text-slate-500 italic mt-2.5">
                    {post.inArticleImage.caption}
                  </p>
                </div>
              )}
            </section>

            {/* ── BLOG 1 SPECIFIC SECTIONS (IF PRESENT) ── */}
            {post.id === 1 && (
              <>
                {/* 1. Highway Prep */}
                <section id="planning-highway" className="space-y-5 pt-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    A great road trip starts long before you hit the highway
                  </h2>
                  {post.highwayPrepParagraphs?.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}

                  <p className="font-semibold text-slate-900">
                    The preparation involved three important considerations -
                  </p>

                  <ul className="list-disc pl-5 space-y-2">
                    {post.prepConsiderations?.map((item, i) => (
                      <li key={i}>
                        <strong className="text-slate-900">{item.title}</strong> — {item.description}
                      </li>
                    ))}
                  </ul>

                  {post.strategyNote && (
                    <p className="font-bold text-[#005B60] bg-teal-50/60 p-3.5 border-l-3 border-[#005B60] text-sm sm:text-base">
                      {post.strategyNote}
                    </p>
                  )}

                  {/* Planned stops table */}
                  {post.plannedStopsTable && (
                    <div className="overflow-x-auto my-6 border border-gray-200 rounded-xs">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-slate-100 text-slate-800 font-bold border-b border-gray-200">
                          <tr>
                            {post.plannedStopsTable.headers.map((h, i) => (
                              <th key={i} className="py-3 px-4">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          {post.plannedStopsTable.rows.map((row, i) => (
                            <tr key={i} className="hover:bg-slate-50">
                              {row.map((cell, j) => (
                                <td key={j} className="py-3 px-4 font-medium text-slate-700">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <p className="text-sm sm:text-base text-slate-600">
                    Three charging stations with three different purposes. With the route sorted and the record clock ready, it was time to get moving.
                  </p>
                </section>

                {/* 2. Delhi to Agra */}
                <section id="delhi-to-agra" className="space-y-4 pt-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    Delhi to Agra: A strong start and a smart first charging stop
                  </h2>

                  {post.leg1Details?.paragraphs.slice(0, 2).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  <p className="font-semibold text-slate-900">
                    Here is how the first stretch unfolded -
                  </p>

                  <div className="space-y-2 border-l-2 border-gray-200 pl-4 my-4">
                    {post.leg1Details?.timeline.map((item, i) => (
                      <div key={i} className="text-sm">
                        <span className="font-bold text-[#005B60]">{item.time}</span>: {item.title} with{" "}
                        <strong className="text-slate-900">{item.battery}</strong> battery.
                      </div>
                    ))}
                  </div>

                  {post.leg1Details?.paragraphs.slice(2).map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {post.leg1Details?.takeaway && (
                    <blockquote className="border-l-4 border-[#00AABB] bg-cyan-50/50 p-4 rounded-r-xs italic text-slate-800 text-sm sm:text-base my-4">
                      {post.leg1Details.takeaway}
                    </blockquote>
                  )}
                </section>

                {/* 3. Agra to Jaipur */}
                <section id="agra-to-jaipur" className="space-y-4 pt-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    Agra to Jaipur: Why a 30-kW charger was just as important
                  </h2>

                  {post.leg2Details?.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {post.leg2Details?.takeaway && (
                    <blockquote className="border-l-4 border-[#00AABB] bg-cyan-50/50 p-4 rounded-r-xs italic text-slate-800 text-sm sm:text-base my-4">
                      {post.leg2Details.takeaway}
                    </blockquote>
                  )}
                </section>

                {/* 4. Jaipur to Delhi */}
                <section id="jaipur-to-delhi" className="space-y-4 pt-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    Jaipur to Delhi: The final stretch brings the battery down to 5%
                  </h2>

                  {post.leg3Details?.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {post.leg3Details?.statsTable && (
                    <div className="overflow-x-auto my-6 border border-gray-200 rounded-xs">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-slate-100 text-slate-800 font-bold border-b border-gray-200">
                          <tr>
                            {post.leg3Details.statsTable.headers.map((h, i) => (
                              <th key={i} className="py-3 px-4">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          {post.leg3Details.statsTable.rows.map((row, i) => (
                            <tr key={i} className="hover:bg-slate-50">
                              {row.map((cell, j) => (
                                <td key={j} className="py-3 px-4 font-medium text-slate-700">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {post.leg3Details?.takeaway && (
                    <blockquote className="border-l-4 border-[#00AABB] bg-cyan-50/50 p-4 rounded-r-xs italic text-slate-800 text-sm sm:text-base my-4">
                      {post.leg3Details.takeaway}
                    </blockquote>
                  )}
                </section>

                {/* 5. Back in Delhi */}
                <section id="back-in-delhi" className="space-y-4 pt-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    Back in Delhi, 13 hours later: A new record takes its place
                  </h2>

                  {post.recordResults?.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}

                  {post.recordResults?.resultsTable && (
                    <div className="overflow-x-auto my-6 border border-gray-200 rounded-xs">
                      <table className="w-full text-left text-xs sm:text-sm">
                        <thead className="bg-slate-100 text-slate-800 font-bold border-b border-gray-200">
                          <tr>
                            {post.recordResults.resultsTable.headers.map((h, i) => (
                              <th key={i} className="py-3 px-4">
                                {h}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200 bg-white">
                          {post.recordResults.resultsTable.rows.map((row, i) => (
                            <tr key={i} className="hover:bg-slate-50">
                              {row.map((cell, j) => (
                                <td key={j} className="py-3 px-4 font-medium text-slate-700">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {post.recordResults?.distinctionText && (
                    <p className="text-sm leading-relaxed text-slate-600 bg-slate-50 p-4 border border-gray-200">
                      {post.recordResults.distinctionText}
                    </p>
                  )}
                </section>

                {/* 6. Six Lessons */}
                <section id="six-lessons" className="space-y-5 pt-4">
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    Planning an EV road trip? Take these six lessons along
                  </h2>

                  <div className="space-y-5">
                    {post.lessons?.map((lesson) => (
                      <div key={lesson.number} className="bg-white p-5 border border-gray-200 rounded-xs">
                        <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
                          {lesson.number}. {lesson.title}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 mb-2">
                          {lesson.text}
                        </p>
                        {lesson.bulletPoints && (
                          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-600">
                            {lesson.bulletPoints.map((bp, i) => (
                              <li key={i}>{bp}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* ── BLOGS 2-5 CUSTOM SECTIONS ── */}
            {post.customSections && post.customSections.map((sec) => (
              <section key={sec.id} id={sec.id} className="space-y-4 pt-4">
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                  {sec.title}
                </h2>

                {sec.paragraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}

                {sec.id === "getting-started" && (
                  <div className="flex flex-wrap items-center gap-3 my-4">
                    <a
                      href="https://play.google.com/store/apps/details?id=com.tatapower.evapp&hl=en"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#04101A] text-white hover:text-[#00F2C2] text-xs font-bold border border-slate-700 hover:border-[#00F2C2] transition-all shadow-sm"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M3.609 1.814L13.792 12 3.61 22.186a1.98 1.98 0 0 1-.61-1.428V3.242c0-.555.226-1.057.609-1.428zm11.235 11.238l2.083-2.084-11.83-6.83 9.747 8.914zm0 .003l-9.75 8.917 11.83-6.83-2.08-2.087zm1.053-1.054l2.802 1.618a1.2 1.2 0 0 0 1.2 0l-2.084-2.084-1.918.466z"/>
                      </svg>
                      <span>Google Play Store</span>
                      <span className="text-[#00F2C2]">→</span>
                    </a>
                    <a
                      href="https://apps.apple.com/in/app/tata-power-ez-charge/id1496350476"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#04101A] text-white hover:text-[#00F2C2] text-xs font-bold border border-slate-700 hover:border-[#00F2C2] transition-all shadow-sm"
                    >
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.89c.63-.78 1.06-1.85.95-2.93-.92.04-2.07.63-2.73 1.4-.58.68-1.09 1.77-.96 2.83 1.04.08 2.11-.53 2.74-1.3" />
                      </svg>
                      <span>Apple App Store</span>
                      <span className="text-[#00F2C2]">→</span>
                    </a>
                  </div>
                )}

                {sec.bulletPoints && (
                  <ul className="list-disc pl-5 space-y-2">
                    {sec.bulletPoints.map((bp, i) => (
                      <li key={i} className="text-sm sm:text-base text-slate-700">
                        {bp}
                      </li>
                    ))}
                  </ul>
                )}

                {sec.steps && (
                  <div className="space-y-3 my-4">
                    {sec.steps.map((st) => (
                      <div key={st.step} className="bg-slate-50 p-4 border border-gray-200 rounded-xs flex items-start gap-3">
                        <span className="w-7 h-7 rounded-full bg-[#005B60] text-white flex items-center justify-center font-bold text-xs shrink-0">
                          {st.step}
                        </span>
                        <div>
                          <h4 className="text-sm sm:text-base font-bold text-slate-900">
                            {st.title}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-600 mt-1">
                            {st.text}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {sec.table && (
                  <div className="overflow-x-auto my-6 border border-gray-200 rounded-xs">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead className="bg-slate-100 text-slate-800 font-bold border-b border-gray-200">
                        <tr>
                          {sec.table.headers.map((h, i) => (
                            <th key={i} className="py-3 px-4">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200 bg-white">
                        {sec.table.rows.map((row, i) => (
                          <tr key={i} className="hover:bg-slate-50">
                            {row.map((cell, j) => (
                              <td key={j} className="py-3 px-4 font-medium text-slate-700">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sec.takeaway && (
                  <blockquote className="border-l-4 border-[#00AABB] bg-cyan-50/50 p-4 rounded-r-xs italic text-slate-800 text-sm sm:text-base my-4">
                    {sec.takeaway}
                  </blockquote>
                )}
              </section>
            ))}

            {/* ── SECTION: BOTTOMLINE ── */}
            <section id="bottomline" className="space-y-4 pt-4">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Bottomline
              </h2>
              {post.bottomlineText.map((p, i) => (
                <p key={i}>{p}</p>
              ))}

              {/* Enquire Now CTA Box (Matches Screenshot) */}
              <div className="mt-8 bg-gradient-to-r from-[#011B20] to-[#082E35] text-white p-6 sm:p-8 rounded-none border-l-4 border-[#00AABB] shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                    {post.ctaBox.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300">
                    Join India&apos;s largest electric highway network with Tata Power EZ CHARGE.
                  </p>
                </div>

                <Link
                  href={post.ctaBox.buttonHref}
                  className="px-6 py-3 bg-[#00AABB] hover:bg-[#0099A8] text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider transition-colors shrink-0 text-center inline-block"
                >
                  {post.ctaBox.buttonText}
                </Link>
              </div>
            </section>

            {/* ── SECTION: FAQS ── */}
            <section id="faqs" className="space-y-4 pt-4 border-t border-gray-200">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                Frequently asked questions
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                The frequently asked questions section is a reliable source for unlocking answers to some of the most crucial inquiries. Please refer to this section for any queries you may have.
              </p>

              <BlogFaqAccordion faqs={post.faqs} />
            </section>

          </main>

        </div>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          EXPLORE MORE BLOGS (FOOTER SHOWCASE)
          ───────────────────────────────────────────────────────────── */}
      <section className="bg-slate-50 border-t border-gray-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-2xl font-bold text-slate-900">
              Explore more <span className="text-[#0F62AC]">articles</span>
            </h3>

            <Link
              href="/blogs"
              className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-700 hover:text-[#0F62AC] inline-flex items-center gap-1 transition-colors"
            >
              <span>VIEW ALL</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.id}
                href={`/blogs/${rel.slug}`}
                className="group bg-white border border-gray-200 rounded-none overflow-hidden hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative w-full aspect-16/10 bg-slate-100 overflow-hidden">
                    <Image
                      src={rel.cardImage}
                      alt={rel.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 sm:p-5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#936B53] block mb-1">
                      {rel.category}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900 group-hover:text-[#0F62AC] line-clamp-2 leading-snug transition-colors">
                      {rel.title}
                    </h4>
                  </div>
                </div>
                <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                  <span className="text-xs text-slate-400">
                    {rel.date}
                  </span>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

    </article>
  );
}
