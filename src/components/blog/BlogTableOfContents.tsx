"use client";

import React, { useEffect, useState } from "react";
import { BlogSection } from "@/data/blogsData";

interface BlogTableOfContentsProps {
  sections: BlogSection[];
}

export default function BlogTableOfContents({
  sections,
}: BlogTableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id || "");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 160;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i].id);
        if (sectionEl) {
          const top = sectionEl.offsetTop;
          if (scrollPosition >= top) {
            setActiveId(sections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections]);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 100;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
      setActiveId(id);
    }
  };

  return (
    <div className="space-y-3">
      <h3 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
        Sections
      </h3>

      <nav className="flex flex-col space-y-1.5 border-l border-gray-200 pl-3">
        {sections.map((section) => {
          const isActive = activeId === section.id;
          return (
            <a
              key={section.id}
              href={`#${section.id}`}
              onClick={(e) => scrollToSection(e, section.id)}
              className={`text-xs sm:text-[13px] leading-relaxed transition-all duration-200 block py-1 relative ${
                isActive
                  ? "text-[#005B60] font-semibold pl-2 -ml-3.5 border-l-2 border-[#005B60]"
                  : "text-slate-600 hover:text-slate-950 font-normal"
              }`}
            >
              {isActive && (
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#005B60] mr-2 align-middle" />
              )}
              <span>{section.title}</span>
            </a>
          );
        })}
      </nav>
    </div>
  );
}
