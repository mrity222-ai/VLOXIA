"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Sparkles,
  Maximize,
  MoreVertical,
} from "lucide-react";

export default function WatchDiscoverSection() {
  const [activeTab, setActiveTab] = useState<"spotlight" | "ecosystem">("spotlight");
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(70); // default 1:10
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration || 70);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const seekTime = Number(e.target.value);
    videoRef.current.currentTime = seekTime;
    setCurrentTime(seekTime);
  };

  const toggleFullscreen = () => {
    if (!videoRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      videoRef.current.requestFullscreen().catch(() => {});
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  return (
    <section className="bg-[#E4F7FE] text-slate-900 py-10 sm:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header Section */}
        <div className="max-w-4xl mb-6">
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 mb-2 sm:mb-3">
            Watch and <span className="text-[#1E65B5]">discover</span>
          </h2>
          <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed max-w-3xl font-normal">
            Explore how our seamless electric vehicle charging solutions are designed to make your journey effortless and enjoyable. With our state-of-the-art technology and user-friendly app, finding and using EV charging stations has never been easier.
          </p>
        </div>

        {/* Tab Buttons matching screenshot */}
        <div className="flex items-center gap-2 mb-6 sm:mb-8">
          <button
            type="button"
            onClick={() => setActiveTab("spotlight")}
            className={`px-3.5 sm:px-4 py-1.5 text-xs font-semibold tracking-tight transition-all rounded-none cursor-pointer ${
              activeTab === "spotlight"
                ? "border border-[#1E65B5] bg-white text-[#1E65B5] shadow-2xs"
                : "border border-transparent text-slate-700 hover:text-slate-950 bg-transparent"
            }`}
          >
            In the spotlight
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("ecosystem")}
            className={`px-3.5 sm:px-4 py-1.5 text-xs font-semibold tracking-tight transition-all rounded-none cursor-pointer ${
              activeTab === "ecosystem"
                ? "border border-[#1E65B5] bg-white text-[#1E65B5] shadow-2xs"
                : "border border-transparent text-slate-700 hover:text-slate-950 bg-transparent"
            }`}
          >
            EZ CHARGE ecosystem
          </button>
        </div>

        {/* Video Player + Story Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Video Player */}
          <div className="lg:col-span-7">
            <div className="relative aspect-video w-full bg-black rounded-none overflow-hidden shadow-md group">
              <video
                ref={videoRef}
                src="/vid.mp4"
                poster="/vid-poster.jpg"
                playsInline
                preload="metadata"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={() => setIsPlaying(false)}
                onClick={togglePlay}
                className="w-full h-full object-cover cursor-pointer"
              />

              {/* Top-Right Badge Overlay (AI + Picture-in-Picture) */}
              <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-xs px-2 sm:px-2.5 py-1 sm:py-1.5 rounded-lg border border-white/10 pointer-events-none">
                <Maximize className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/90" />
                <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-white/90" />
              </div>

              {/* Subtitle Caption Overlay matching reference */}
              <div className="absolute bottom-10 sm:bottom-12 inset-x-0 px-2 sm:px-6 pointer-events-none text-center">
                <p className="text-white text-[11px] sm:text-sm font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-snug sm:leading-relaxed max-w-xl mx-auto line-clamp-2 sm:line-clamp-none">
                  With over 6,000 public and captive chargers, 1.4 lakh home chargers, and 1,200+ bus-charging points across 630+ cities and towns,
                </p>
              </div>

              {/* AI Generated Video Tag */}
              <div className="absolute bottom-9 sm:bottom-10 right-3 sm:right-4 pointer-events-none">
                <span className="text-[9px] sm:text-[10px] text-white/70 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                  AI Generated Video
                </span>
              </div>

              {/* Bottom Custom Control Bar */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center justify-between text-white text-xs gap-1.5 sm:gap-3">
                <div className="flex items-center gap-1.5 sm:gap-2.5">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="hover:text-[#00F2C2] transition-colors p-1"
                    aria-label={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" /> : <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-white" />}
                  </button>

                  <span className="font-sans text-[10px] sm:text-[11px] text-slate-300 min-w-[55px] sm:min-w-[65px]">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                {/* Interactive Progress Bar */}
                <div className="flex-1 mx-1.5 sm:mx-2 flex items-center min-w-[50px]">
                  <input
                    type="range"
                    min={0}
                    max={duration || 100}
                    value={currentTime}
                    onChange={handleSeek}
                    className="w-full h-1 bg-white/30 rounded-full appearance-none cursor-pointer accent-white hover:accent-[#00F2C2]"
                  />
                </div>

                <div className="flex items-center gap-1 sm:gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="hover:text-[#00F2C2] transition-colors p-1"
                    aria-label={isMuted ? "Unmute" : "Mute"}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="hover:text-[#00F2C2] transition-colors p-1"
                    aria-label="Fullscreen"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    className="hidden sm:block hover:text-[#00F2C2] transition-colors p-1"
                    aria-label="More"
                  >
                    <MoreVertical className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Story Details matching exact typography */}
          <div className="lg:col-span-5 flex flex-col justify-start pt-1">
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 mb-1 leading-snug">
              Tata Power is turning India into an EV ready nation
            </h3>
            
            <span className="text-xs text-slate-500 mb-4 block font-normal">
              May 19, 2026
            </span>

            <p className="text-slate-700 text-xs sm:text-[13px] leading-relaxed mb-6 font-normal">
              What started as a few EVs quietly hitting the roads is now becoming a nationwide movement. More EVs in driveways, on highways, and across cities. More chargers powering every journey. And a cleaner future moving closer with every charge.
            </p>

            <div className="pt-2">
              <span className="text-[11px] font-bold text-slate-600 block mb-1">
                AI video disclaimer
              </span>
              <p className="text-[10px] text-slate-500 leading-relaxed font-normal">
                This film contains visuals and content generated or enhanced using Artificial Intelligence (AI) technologies for illustrative and creative purposes. Any resemblance to actual persons, events, or situations is purely coincidental unless explicitly stated. The content is intended for informational and engagement purposes only.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
