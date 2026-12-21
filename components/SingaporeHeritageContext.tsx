"use client";

import React from "react";
import { Landmark, Compass, Award, ShieldAlert, CheckCircle2, Download } from "lucide-react";

export default function SingaporeHeritageContext() {
  return (
    <div className="space-y-8">
      {/* Singapore Care Ecosystem Intro */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white sm:text-2xl">
          Singapore Social Service Ecosystem & Compliance
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          We Care Community Services (WCCS) operates in close alignment with the National Council of Social Service (NCSS) and the Ministry of Social and Family Development (MSF). Our operations, financial realignments, and fundraising strategies are strictly governed by the Code of Governance for Charities and Institution of a Public Character (IPCs).
        </p>
      </div>

      {/* Grid of Key Framework Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: NCSS Board Governance */}
        <div className="glass-panel hover-glow rounded-2xl p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400">
              <Landmark className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-slate-800 dark:text-white">NCSS Compliance</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Our recent financial realignment consolidates logistics and overheads across active aging centers in Ang Mo Kio and Bedok. This ensures maximum funding goes directly into frontline eldercare, complying with the IPC 30/70 guideline (at least 70% of funds raised must go to direct beneficiaries).
            </p>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-teal-600 dark:text-teal-400">
            <CheckCircle2 className="h-4 w-4" /> 70/30 Guideline Compliant
          </div>
        </div>

        {/* Card 2: SG Cares Integration */}
        <div className="glass-panel hover-glow rounded-2xl p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-500">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-slate-800 dark:text-white">SG Cares Volunteer Network</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Our call-to-action videos and campaigns are integrated with the SG Cares digital volunteer network. By registering through our portal, volunteers are instantly linked with local constituency volunteer centers, streamlining deployment.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-500">
            <CheckCircle2 className="h-4 w-4" /> SG Cares Integration Active
          </div>
        </div>

        {/* Card 3: Tote Board Grant Matching */}
        <div className="glass-panel hover-glow rounded-2xl p-6 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/30 text-teal-700 dark:text-teal-400">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-slate-800 dark:text-white">Tote Board Matching</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Fundraising campaigns managed on this site qualify for the Tote Board&apos;s Enhanced Fundraising Programme. Public donations are matched dollar-for-dollar up to the pre-approved cap, doubling the impact on our community services.
            </p>
          </div>
          <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-teal-600 dark:text-teal-400">
            <CheckCircle2 className="h-4 w-4" /> Enhanced Matching Approved
          </div>
        </div>
      </div>

      {/* Strategic Report Download Section */}
      <div className="glass-panel hover-glow rounded-2xl p-6 md:p-8 space-y-4 border-l-4 border-teal-600">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white">
              Strategic Governance & Financial Realignment Report
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Download the official Board-approved full document for regulatory and charity commissioner audits (13.5 MB).
            </p>
          </div>
          <button
            onClick={() => {
              const link = document.createElement("a");
              link.href = "/financial-realignment/Strategic_Governance_and_Financial_Realignment.pdf";
              link.download = "Strategic_Governance_and_Financial_Realignment.pdf";
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-700 to-teal-600 hover:from-teal-600 hover:to-teal-500 px-5 py-3 text-xs font-semibold text-white transition shadow-md active:scale-95 shrink-0"
          >
            <Download className="h-4 w-4" /> Download Governance PDF
          </button>
        </div>
      </div>

      {/* PDPA & Transparency Advisory */}
      <div className="rounded-2xl border border-red-500/20 bg-red-50/10 dark:bg-red-950/10 p-6">
        <div className="flex gap-4">
          <ShieldAlert className="h-6 w-6 text-red-600 dark:text-red-500 shrink-0" />
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-red-800 dark:text-red-300">Personal Data Protection Act (PDPA) Compliance</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              We Care Community Services strictly enforces PDPA regulations for all volunteer signups and donor submissions. Personal information is encrypted and transmitted securely to official MSF registries and will not be disclosed to any third party.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
