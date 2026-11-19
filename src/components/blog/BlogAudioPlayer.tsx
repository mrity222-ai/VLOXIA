"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, RotateCw, Volume2, ChevronDown, ChevronUp } from "lucide-react";

interface BlogAudioPlayerProps {
  totalDuration?: string; // e.g. "08:58"
  articleText?: string;
}

export default function BlogAudioPlayer({
  totalDuration = "08:58",
  articleText,
}: BlogAudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [currentTimeSec, setCurrentTimeSec] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);

  // Parse total duration into seconds
  const parseDuration = (dur: string) => {
    const parts = dur.split(":").map(Number);
    if (parts.length === 2) return parts[0] * 60 + parts[1];
    return 538; // fallback 8m58s
  };

  const totalSeconds = parseDuration(totalDuration);

  // Format seconds to mm:ss
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Timer simulation
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTimeSec((prev) => {
          if (prev >= totalSeconds) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1 * playbackSpeed;
        });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, totalSeconds, playbackSpeed]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrentTimeSec(Number(e.target.value));
  };

  const skipTime = (delta: number) => {
    setCurrentTimeSec((prev) => {
      const next = prev + delta;
      if (next < 0) return 0;
      if (next > totalSeconds) return totalSeconds;
      return next;
    });
  };

  const speeds = [0.75, 1, 1.5];

  return (
    <div className="bg-white border border-gray-200 shadow-sm rounded-none overflow-hidden select-none">
      {/* Header */}
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-slate-50 transition-colors border-b border-gray-100"
      >
        <div className="flex items-center gap-2">
          {/* Animated sound wave bars */}
          <div className="flex items-center gap-0.5 h-4 text-slate-800">
            <span className={`w-0.5 bg-slate-900 rounded-full transition-all duration-300 ${isPlaying ? "h-4 animate-pulse" : "h-2"}`} />
            <span className={`w-0.5 bg-slate-900 rounded-full transition-all duration-300 ${isPlaying ? "h-3 animate-pulse delay-75" : "h-3.5"}`} />
            <span className={`w-0.5 bg-slate-900 rounded-full transition-all duration-300 ${isPlaying ? "h-4 animate-pulse delay-150" : "h-2.5"}`} />
            <span className={`w-0.5 bg-slate-900 rounded-full transition-all duration-300 ${isPlaying ? "h-2 animate-pulse delay-200" : "h-4"}`} />
            <span className={`w-0.5 bg-slate-900 rounded-full transition-all duration-300 ${isPlaying ? "h-3 animate-pulse delay-300" : "h-1.5"}`} />
          </div>
          <span className="text-xs sm:text-[13px] font-bold text-slate-900">
            Listen to Blog
          </span>
        </div>

        {isCollapsed ? (
          <ChevronDown className="w-4 h-4 text-slate-400" />
        ) : (
          <ChevronUp className="w-4 h-4 text-slate-400" />
        )}
      </button>

      {!isCollapsed && (
        <div className="p-4 pt-3 space-y-3">
          {/* Scrub bar */}
          <div className="space-y-1">
            <div className="relative flex items-center">
              <input
                type="range"
                min={0}
                max={totalSeconds}
                value={currentTimeSec}
                onChange={handleSeek}
                className="w-full h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#0F62AC]"
              />
            </div>
            <div className="flex justify-between text-[11px] font-mono text-slate-400">
              <span>{formatTime(currentTimeSec)}</span>
              <span>{totalDuration}</span>
            </div>
          </div>

          {/* Controls: Skip -10, Play/Pause, Skip +10 */}
          <div className="flex items-center justify-center gap-6 py-1">
            <button
              onClick={() => skipTime(-10)}
              title="Rewind 10 seconds"
              className="text-slate-500 hover:text-slate-900 transition-colors p-1"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={togglePlay}
              title={isPlaying ? "Pause" : "Play"}
              className="w-10 h-10 rounded-full bg-[#005B60] hover:bg-[#007077] text-white flex items-center justify-center shadow-md transition-all active:scale-95"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-white" />
              ) : (
                <Play className="w-4 h-4 fill-white ml-0.5" />
              )}
            </button>

            <button
              onClick={() => skipTime(10)}
              title="Forward 10 seconds"
              className="text-slate-500 hover:text-slate-900 transition-colors p-1"
            >
              <RotateCw className="w-4 h-4" />
            </button>
          </div>

          {/* Playback Speed selector */}
          <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
            <span className="text-[11px] text-slate-500 font-medium">
              Playback Speed
            </span>
            <div className="flex items-center gap-1">
              {speeds.map((s) => (
                <button
                  key={s}
                  onClick={() => setPlaybackSpeed(s)}
                  className={`px-2 py-0.5 text-[10px] font-semibold border transition-colors ${
                    playbackSpeed === s
                      ? "bg-slate-100 text-slate-900 border-slate-400 shadow-2xs"
                      : "bg-white text-slate-500 border-gray-200 hover:bg-slate-50"
                  }`}
                >
                  {s}x
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
