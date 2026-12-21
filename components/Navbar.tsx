"use client";

import React from "react";
import { ShieldCheck, Heart, LayoutDashboard, Share2 } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Navbar({ activeTab, setActiveTab }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo and Brand */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-teal-700 to-teal-500 shadow-md">
            <Heart className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-800 dark:text-white">
              We Care Community <span className="text-teal-600 dark:text-teal-400">Services</span>
            </h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wider uppercase">
              Singapore Social Service Agency (SSA)
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center space-x-1 sm:space-x-2">
          <button
            onClick={() => setActiveTab("board")}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
              activeTab === "board"
                ? "bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 shadow-sm"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900/60 dark:hover:text-slate-100"
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            <span className="hidden sm:inline">Board Governance</span>
          </button>

          <button
            onClick={() => setActiveTab("publicity")}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
              activeTab === "publicity"
                ? "bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 shadow-sm"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900/60 dark:hover:text-slate-100"
            }`}
          >
            <Share2 className="h-4 w-4" />
            <span className="hidden sm:inline">Publicity & Social Media</span>
          </button>

          <button
            onClick={() => setActiveTab("context")}
            className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all duration-200 ${
              activeTab === "context"
                ? "bg-teal-50 text-teal-700 dark:bg-teal-950/40 dark:text-teal-400 shadow-sm"
                : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900/60 dark:hover:text-slate-100"
            }`}
          >
            <LayoutDashboard className="h-4 w-4" />
            <span className="hidden sm:inline">Impact & Compliance</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
