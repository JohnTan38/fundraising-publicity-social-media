"use client";

import React, { useState } from "react";
import { Download, FileText, CheckCircle, Clock, FileVideo, Shield, AlertTriangle } from "lucide-react";
import confetti from "canvas-confetti";

export default function BoardApproval() {
  const [approved, setApproved] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDownload = () => {
    // Trigger download of the PDF file
    const link = document.createElement("a");
    link.href = "/financial-realignment/strategic-financial-realignment.pdf";
    link.download = "strategic-financial-realignment.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleApprove = () => {
    setLoading(true);
    setTimeout(() => {
      setApproved(true);
      setLoading(false);
      // Trigger canvas-confetti
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#0d9488", "#d97706", "#f59e0b", "#0f766e"],
      });
    }, 1200);
  };

  return (
    <div className="space-y-8">
      {/* Introduction Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-teal-800 via-teal-900 to-slate-900 p-6 text-white shadow-xl md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/20 px-3 py-1 text-xs font-semibold text-teal-300 ring-1 ring-inset ring-teal-500/30">
              Board Room Portal
            </span>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Strategic Governance & Financial Realignment
            </h2>
            <p className="text-sm text-teal-100/80 leading-relaxed">
              Official board management submission for WCCS consolidation of 2026. This realignment optimizes resource allocation across active care centers in Singapore and guarantees compliance with the Commissioner of Charities code.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-white/10 p-3 backdrop-blur-sm">
              <Shield className="h-6 w-6 text-amber-400" />
            </div>
            <div>
              <p className="text-xs text-teal-200/60 uppercase tracking-wider font-semibold">Governance Status</p>
              <p className="text-sm font-bold text-white">Pending Board Endorsement</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Governance Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Video Player Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-panel overflow-hidden rounded-2xl shadow-lg border border-[var(--card-border)] bg-[var(--card-bg)]">
            <div className="flex items-center justify-between border-b border-[var(--card-border)] bg-slate-50/50 dark:bg-slate-900/50 px-4 py-3">
              <div className="flex items-center gap-2">
                <FileVideo className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                  Presentation: Strategic Financial Realignment
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-pulse" />
                <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-semibold">Ready for Review</span>
              </div>
            </div>
            
            <div className="relative aspect-video bg-black">
              <video
                src="/financial-realignment/strategic-financial-realignment-video.mp4"
                controls
                preload="auto"
                className="w-full h-full object-contain"
                poster="/assets/ronggeng.png" // fallback poster or decorative placeholder if none
              />
            </div>
          </div>

          <div className="rounded-xl border border-amber-500/20 bg-amber-50/20 dark:bg-amber-950/10 p-4">
            <div className="flex gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-500 shrink-0" />
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-amber-800 dark:text-amber-300">Confidentiality Warning</h4>
                <p className="text-xs text-amber-700/80 dark:text-amber-400/80 leading-relaxed">
                  The information contained in this video and accompanying document is restricted to Board Directors and Executive leadership of We Care Community Services. Distribution without prior consent violates Singapore PDPA and Charity Governance standards.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Details & Actions Sidebar */}
        <div className="space-y-6">
          {/* Document Section Card */}
          <div className="glass-panel hover-glow rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 dark:bg-teal-950/30 text-teal-600 dark:text-teal-400">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white">Proposal Documentation</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Official realigned budget PDF (9.5 MB)</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Download the comprehensive financial breakdown outlining resource relocation, operational optimizations, and community care capacity enhancement schedules for 2026.
            </p>

            <button
              onClick={handleDownload}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-700 to-teal-600 hover:from-teal-600 hover:to-teal-500 px-4 py-3 text-sm font-semibold text-white transition-all shadow-md active:scale-95"
            >
              <Download className="h-4 w-4" /> Download Realignment Report (PDF)
            </button>
          </div>

          {/* Voting Card */}
          <div className="glass-panel hover-glow rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-500">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-white">Board Endorsement Vote</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Approval requires 75% consensus</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Confirm that you have reviewed the realignment presentation and document and approve the realignment actions.
            </p>

            {approved ? (
              <div className="rounded-xl border border-teal-500/20 bg-teal-50/40 dark:bg-teal-950/20 p-4 text-center">
                <div className="flex justify-center mb-2">
                  <CheckCircle className="h-8 w-8 text-teal-600 dark:text-teal-400" />
                </div>
                <h4 className="text-sm font-bold text-teal-800 dark:text-teal-300">Governance Proposal Approved</h4>
                <p className="text-[10px] text-teal-700 dark:text-teal-400 mt-1">
                  Your official vote of support has been cast and logged in Charity Portal.
                </p>
              </div>
            ) : (
              <button
                onClick={handleApprove}
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 px-4 py-3 text-sm font-semibold text-white transition-all shadow-md active:scale-95 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting Endorsement...
                  </>
                ) : (
                  "Endorse realignment Plan"
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
