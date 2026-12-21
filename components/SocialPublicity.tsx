"use client";

import React, { useState, useRef } from "react";
import { Play, RotateCcw, Share2, Heart, Award, Users } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function SocialPublicity() {
  const [showInfographic, setShowInfographic] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleVideoEnd = () => {
    setShowInfographic(true);
    setIsPlaying(false);
  };

  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
      setShowInfographic(false);
    }
  };

  const handleReplay = () => {
    setShowInfographic(false);
    setIsPlaying(true);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play();
      }
    }, 200);
  };

  return (
    <div className="space-y-6">
      {/* Overview stats header */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-panel rounded-xl p-4 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Target Reach</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">500,000+ SGs</p>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-4 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-500">
            <Heart className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400 font-semibold">Fundraising Goal</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">SGD 150,000</p>
          </div>
        </div>

        <div className="glass-panel rounded-xl p-4 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400">
            <Award className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Tote Board Grant</p>
            <p className="text-lg font-bold text-slate-800 dark:text-white">Dollar-for-Dollar</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main interactive media player */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel overflow-hidden rounded-2xl shadow-xl border border-[var(--card-border)] bg-[var(--card-bg)]">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] bg-slate-50/50 dark:bg-slate-900/50 px-4 py-3">
              <div className="flex items-center gap-2">
                <Share2 className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {showInfographic ? "Campaign Impact Infographic" : "Social Campaign Video"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {showInfographic ? (
                  <span className="inline-flex items-center rounded-full bg-teal-100 dark:bg-teal-950/40 px-2 py-0.5 text-[10px] font-semibold text-teal-800 dark:text-teal-400">
                    Infographic Displayed
                  </span>
                ) : isPlaying ? (
                  <span className="inline-flex items-center rounded-full bg-amber-100 dark:bg-amber-950/40 px-2 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-400">
                    Playing Video...
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-semibold text-slate-800 dark:text-slate-300">
                    Click Play
                  </span>
                )}
              </div>
            </div>

            <div className="relative aspect-video bg-slate-950 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="wait">
                {!showInfographic ? (
                  <motion.div
                    key="video-wrapper"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="w-full h-full relative"
                  >
                    <video
                      ref={videoRef}
                      src="/social-media/fundraising-publicity-social-media.mp4"
                      className="w-full h-full object-contain"
                      onEnded={handleVideoEnd}
                      onClick={isPlaying ? undefined : handlePlayVideo}
                      controls={isPlaying}
                      preload="auto"
                    />
                    {!isPlaying && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px]">
                        <button
                          onClick={handlePlayVideo}
                          className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-600/90 text-white shadow-lg transition-transform duration-300 hover:scale-110 hover:bg-teal-500 cursor-pointer"
                        >
                          <Play className="h-8 w-8 translate-x-0.5" />
                        </button>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="infographic-wrapper"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full overflow-y-auto p-4 flex justify-center bg-slate-900"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/social-media/fundraising-publicity-infographic.png"
                      alt="Fundraising Publicity Infographic"
                      className="max-h-full object-contain max-w-full rounded shadow-md"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom controls bar */}
            <div className="flex items-center justify-between border-t border-[var(--card-border)] bg-slate-50/50 dark:bg-slate-900/50 px-4 py-3">
              <button
                onClick={handleReplay}
                className="flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Replay Campaign Video
              </button>
              {showInfographic && (
                <button
                  onClick={() => setShowInfographic(false)}
                  className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:underline"
                >
                  Back to Video Player
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Campaign Info Sidebar */}
        <div className="space-y-6">
          <div className="glass-panel rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Fundraising Publicity Strategy</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              This campaign aims to activate the younger demographics in Singapore using TikTok, Instagram Reels, and Facebook ads.
            </p>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3">
              <div className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  <strong>Sequential Flow:</strong> Potential donors first watch a short, emotionally compelling 15-second social media reel.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  <strong>Auto Infographic:</strong> When the reel finishes, the viewer is instantly presented with our high-impact infographic showing charity transparency metrics, donor allocation, and key volunteer numbers.
                </p>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-teal-600 mt-1.5 shrink-0" />
                <p className="text-xs text-slate-700 dark:text-slate-300">
                  <strong>Tote Board Matching:</strong> Every Singapore dollar raised is matched 1:1, doubling our capacity to provide subsidized transport and home meals for the elderly in HDB neighborhoods.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
