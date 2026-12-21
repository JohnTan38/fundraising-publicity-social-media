"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BoardApproval from "@/components/BoardApproval";
import SocialPublicity from "@/components/SocialPublicity";
import CallToAction from "@/components/CallToAction";
import SingaporeHeritageContext from "@/components/SingaporeHeritageContext";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Calendar, Target, TrendingUp } from "lucide-react";

export default function PortalDashboard() {
  const [activeTab, setActiveTab] = useState<string>("board");

  return (
    <div className="flex flex-col min-h-screen bg-[var(--background)] text-[var(--foreground)] selection:bg-teal-500 selection:text-white">
      {/* Top Banner Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Hero Header */}
      <div className="relative overflow-hidden bg-slate-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.15),transparent_50%)]" />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 relative z-10">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-400 ring-1 ring-inset ring-teal-500/20">
              <Sparkles className="h-3 w-3" /> Empowering Singapore Communities
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              We Care Community Portal
            </h1>
            <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
              Consolidating governance, financial transparency, and active outreach under Singapore&apos;s charity frameworks to better support aging residents and care networks.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-grow mx-auto max-w-7xl w-full px-4 py-8 sm:px-6 lg:px-8">
        {/* Quick Campaign Metrics or Section Info */}
        <div className="mb-8 flex flex-wrap gap-4 items-center justify-between border-b border-[var(--card-border)] pb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Active Workspace</span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">Singapore WCCS Node</span>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5 text-teal-600" /> FY2026 Q2 Review</span>
            <span className="flex items-center gap-1"><Target className="h-3.5 w-3.5 text-teal-600" /> IPC Audit Standard</span>
            <span className="flex items-center gap-1"><TrendingUp className="h-3.5 w-3.5 text-teal-600" /> Enhanced Funding Program</span>
          </div>
        </div>

        {/* Dynamic Tab Panel */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            {activeTab === "board" && (
              <motion.div
                key="board-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <BoardApproval />
              </motion.div>
            )}

            {activeTab === "publicity" && (
              <motion.div
                key="publicity-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
                className="space-y-12"
              >
                <div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Campaign Flow 1: Social Media Reel & Infographic</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Watch the social campaign video which transitions automatically into the high-impact infographic.</p>
                  <SocialPublicity />
                </div>

                <div className="border-t border-[var(--card-border)] pt-8">
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-2">Campaign Flow 2: Seamless Cross-Fade Call-to-Action</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">Experience the smooth, seamless cross-fade progression from initial awareness video to final call-to-action video.</p>
                  <CallToAction />
                </div>
              </motion.div>
            )}

            {activeTab === "context" && (
              <motion.div
                key="context-tab"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <SingaporeHeritageContext />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Premium Footer */}
      <Footer />
    </div>
  );
}
