"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";

interface BlogShareButtonsProps {
  title: string;
}

export default function BlogShareButtons({ title }: BlogShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shareTwitter = () => {
    if (typeof window !== "undefined") {
      const url = encodeURIComponent(window.location.href);
      const text = encodeURIComponent(title);
      window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, "_blank");
    }
  };

  const shareFacebook = () => {
    if (typeof window !== "undefined") {
      const url = encodeURIComponent(window.location.href);
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, "_blank");
    }
  };

  const shareLinkedIn = () => {
    if (typeof window !== "undefined") {
      const url = encodeURIComponent(window.location.href);
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank");
    }
  };

  return (
    <div className="flex items-center gap-2 text-xs text-slate-600">
      <span className="font-medium text-slate-500">Share via:</span>
      
      <div className="flex items-center gap-1.5">
        {/* Twitter / X */}
        <button
          onClick={shareTwitter}
          title="Share on X (Twitter)"
          className="w-7 h-7 flex items-center justify-center border border-gray-200 bg-white hover:bg-slate-100 hover:border-slate-400 text-slate-800 text-[11px] font-bold rounded-xs transition-colors"
        >
          𝕏
        </button>

        {/* Facebook */}
        <button
          onClick={shareFacebook}
          title="Share on Facebook"
          className="w-7 h-7 flex items-center justify-center border border-gray-200 bg-white hover:bg-slate-100 hover:border-slate-400 text-slate-800 text-[11px] font-bold rounded-xs transition-colors font-serif"
        >
          f
        </button>

        {/* LinkedIn */}
        <button
          onClick={shareLinkedIn}
          title="Share on LinkedIn"
          className="w-7 h-7 flex items-center justify-center border border-gray-200 bg-white hover:bg-slate-100 hover:border-slate-400 text-slate-800 text-[10px] font-bold rounded-xs transition-colors"
        >
          in
        </button>

        {/* Copy Link button */}
        <button
          onClick={handleCopy}
          title="Copy Article Link"
          className="px-2 py-1 text-[10px] border border-gray-200 bg-white hover:bg-slate-50 text-slate-600 rounded-xs transition-colors flex items-center gap-1"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-600" />
              <span className="text-emerald-600 font-semibold">Copied!</span>
            </>
          ) : (
            <span>Copy Link</span>
          )}
        </button>
      </div>
    </div>
  );
}
