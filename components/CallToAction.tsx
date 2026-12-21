"use client";

import React, { useState, useRef } from "react";
import { Play, RotateCcw, Heart, Calendar, HelpCircle, Gift } from "lucide-react";
import { motion } from "framer-motion";

export default function CallToAction() {
  // States: 'idle', 'playing-awareness', 'transitioning', 'playing-cta', 'ended'
  const [stage, setStage] = useState<"idle" | "playing-awareness" | "transitioning" | "playing-cta" | "ended">("idle");
  
  const videoAwarenessRef = useRef<HTMLVideoElement>(null);
  const videoCtaRef = useRef<HTMLVideoElement>(null);

  const startFlow = () => {
    setStage("playing-awareness");
    if (videoAwarenessRef.current) {
      videoAwarenessRef.current.currentTime = 0;
      videoAwarenessRef.current.play();
    }
  };

  const handleAwarenessEnd = () => {
    setStage("transitioning");
    
    // Start pre-playing the CTA video so it is ready
    if (videoCtaRef.current) {
      videoCtaRef.current.currentTime = 0;
      videoCtaRef.current.play()
        .then(() => {
          // Once playing, move to cta stage
          setStage("playing-cta");
        })
        .catch((err) => {
          console.error("CTA Video play failed: ", err);
          setStage("playing-cta");
        });
    }
  };

  const handleCtaEnd = () => {
    setStage("ended");
  };

  const resetFlow = () => {
    setStage("idle");
    if (videoAwarenessRef.current) {
      videoAwarenessRef.current.currentTime = 0;
    }
    if (videoCtaRef.current) {
      videoCtaRef.current.currentTime = 0;
    }
  };

  return (
    <div className="space-y-6">
      {/* Intro section */}
      <div className="rounded-xl border border-teal-500/20 bg-teal-50/20 dark:bg-teal-950/10 p-4">
        <div className="flex gap-3">
          <Gift className="h-5 w-5 text-teal-600 dark:text-teal-400 shrink-0" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-teal-800 dark:text-teal-300">Seamless Call-To-Action Flow</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Experience our automated funnel: the first video establishes local community needs (Awareness), then dissolves seamlessly into the second video detailing how citizens can participate (Call-to-Action).
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Dual Video Player Panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel overflow-hidden rounded-2xl shadow-xl border border-[var(--card-border)] bg-[var(--card-bg)]">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] bg-slate-50/50 dark:bg-slate-900/50 px-4 py-3">
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  {stage === "playing-cta" || stage === "ended"
                    ? "Phase 2: Mobilizing Support (Call-to-Action)"
                    : "Phase 1: Understanding Needs (Publicity Awareness)"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">
                  {stage === "idle" && "Ready"}
                  {stage === "playing-awareness" && "Awareness Stage"}
                  {stage === "transitioning" && "Crossfading..."}
                  {stage === "playing-cta" && "CTA Stage"}
                  {stage === "ended" && "Finished"}
                </span>
              </div>
            </div>

            {/* Seamless Cross-fade Container */}
            <div className="relative aspect-video bg-black overflow-hidden flex items-center justify-center">
              {/* Video A: Awareness */}
              <video
                ref={videoAwarenessRef}
                src="/call-to-action/publicity-awareness-video.mp4"
                onEnded={handleAwarenessEnd}
                preload="auto"
                className="absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ease-in-out"
                style={{
                  opacity: stage === "playing-awareness" || stage === "transitioning" ? 1 : 0,
                  pointerEvents: stage === "playing-awareness" ? "auto" : "none",
                  zIndex: stage === "playing-awareness" || stage === "transitioning" ? 10 : 0,
                }}
                controls={stage === "playing-awareness"}
              />

              {/* Video B: Call to Action */}
              <video
                ref={videoCtaRef}
                src="/call-to-action/publicity-call-to-action-video.mp4"
                onEnded={handleCtaEnd}
                preload="auto"
                className="absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ease-in-out"
                style={{
                  opacity: stage === "playing-cta" ? 1 : 0,
                  pointerEvents: stage === "playing-cta" ? "auto" : "none",
                  zIndex: stage === "playing-cta" || stage === "ended" ? 10 : 0,
                }}
                controls={stage === "playing-cta"}
              />

              {/* Cover screens for Idle and Ended stages */}
              {stage === "idle" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 backdrop-blur-[2px] z-20 text-white p-6 text-center space-y-4">
                  <h4 className="text-lg font-bold tracking-tight">Launch Engagement Funnel</h4>
                  <p className="text-xs text-slate-300 max-w-md">
                    Start the campaign media progression. This showcases first-hand video reporting from eldercare hubs in Jurong & Toa Payoh, followed by our volunteering invite.
                  </p>
                  <button
                    onClick={startFlow}
                    className="flex items-center gap-2 rounded-xl bg-teal-600 hover:bg-teal-500 px-5 py-3 text-sm font-semibold text-white transition-all shadow-md active:scale-95 cursor-pointer"
                  >
                    <Play className="h-4 w-4 fill-white" /> Play Campaign Journey
                  </button>
                </div>
              )}

              {stage === "ended" && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/75 backdrop-blur-[4px] z-20 text-white p-6 text-center space-y-4">
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="space-y-4 max-w-md"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-teal-500/20 text-teal-400 mb-2">
                      <Heart className="h-6 w-6 fill-teal-400" />
                    </div>
                    <h4 className="text-xl font-bold tracking-tight text-white">Join Us in Caregiving</h4>
                    <p className="text-xs text-slate-300">
                      Thank you for watching. Your participation makes a real difference in the lives of Singapore&apos;s isolated elderly.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <button
                        onClick={() => alert("Thank you for registering to volunteer! We will reach out to you within 3 working days.")}
                        className="rounded-lg bg-teal-600 hover:bg-teal-500 px-4 py-2 text-xs font-semibold text-white transition active:scale-95"
                      >
                        Register to Volunteer
                      </button>
                      <button
                        onClick={() => alert("Redirecting to the SECURE SG Community Care Donation Gateway...")}
                        className="rounded-lg bg-amber-600 hover:bg-amber-500 px-4 py-2 text-xs font-semibold text-white transition active:scale-95"
                      >
                        Donate to Community Chest
                      </button>
                    </div>
                  </motion.div>
                </div>
              )}
            </div>

            {/* Bottom Controls Bar */}
            <div className="flex items-center justify-between border-t border-[var(--card-border)] bg-slate-50/50 dark:bg-slate-900/50 px-4 py-3">
              <button
                onClick={resetFlow}
                className="flex items-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Restart Flow
              </button>
              {stage !== "idle" && stage !== "ended" && (
                <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
                  {stage === "playing-awareness" ? "Part 1 of 2: Awareness" : "Part 2 of 2: Call-to-Action"}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Campaign Info Sidebar */}
        <div className="space-y-6">
          <div className="glass-panel rounded-2xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">Call-to-Action Overview</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Mobilizing Singaporeans to help reduce senior isolation in high-density HDB estates.
            </p>
            <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-4">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">Volunteer Shifts</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Weekly friendly visits & grocery deliveries (2 hours/week)</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <HelpCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300">Frequently Asked</h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400">Training is provided by AIC & accredited social services experts.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
