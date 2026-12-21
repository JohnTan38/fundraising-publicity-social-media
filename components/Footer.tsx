"use client";

import React from "react";
import { Award, HelpCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--card-border)] bg-[var(--card-bg)] py-8 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <div className="text-center md:text-left">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              © {new Date().getFullYear()} We Care Community Services (WCCS). All Rights Reserved.
            </p>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
              Registered Charity & IPC (Institution of a Public Character) in Singapore. UEN: S26SS0123A
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Award className="h-4 w-4 text-amber-500" /> Charity Transparency Awards Winner
            </span>
            <span className="flex items-center gap-1">
              <HelpCircle className="h-4 w-4 text-teal-600" /> NCSS Member SCCA
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
