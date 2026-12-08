"use client";

import { ReactNode } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { BrandTheme } from "@/types/sociallayer";

interface PartnerFrameProps {
  theme: BrandTheme;
  routeSuffix: string;
  sectionTitle: string;
  sectionSubtitle: string;
  children: ReactNode;
}

export function PartnerFrame({
  theme,
  routeSuffix,
  sectionTitle,
  sectionSubtitle,
  children,
}: PartnerFrameProps) {
  const isDark = theme.isDark;

  return (
    <div
      className={`flex h-full flex-col overflow-hidden rounded-2xl border shadow-lg transition-colors duration-200 ${
        isDark
          ? "border-slate-800 bg-[#0B1120] text-slate-100"
          : "border-slate-200/90 bg-white text-slate-900"
      }`}
    >
      {/* Simulated Partner Browser / Embedded SaaS Chrome */}
      <div
        className={`flex items-center justify-between border-b px-4 py-2.5 ${
          isDark
            ? "border-slate-800 bg-slate-900/90"
            : "border-slate-200/80 bg-slate-50/90"
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
        </div>

        <div
          className={`flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] ${
            isDark
              ? "border-slate-700 bg-slate-950 text-slate-300"
              : "border-slate-200 bg-white text-slate-600"
          }`}
        >
          <Lock className="h-3 w-3 text-emerald-500" />
          <span>
            {theme.domain}
            <span className={isDark ? "text-slate-500" : "text-slate-400"}>
              {routeSuffix}
            </span>
          </span>
        </div>

        <span
          className={`hidden items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-semibold sm:inline-flex ${
            isDark
              ? "bg-emerald-500/15 text-emerald-300"
              : "bg-slate-200/70 text-slate-600"
          }`}
        >
          <ShieldCheck className="h-3 w-3" />
          White-Label SDK
        </span>
      </div>

      {/* Partner App Sub-Header */}
      <div
        className={`flex flex-wrap items-center justify-between gap-3 border-b px-5 py-3.5 ${
          isDark ? "border-slate-800/90 bg-slate-900/40" : "border-slate-100 bg-white"
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow-sm transition-colors"
            style={{
              background: `linear-gradient(135deg, ${theme.primaryHex}, ${theme.accentHex})`,
            }}
          >
            {theme.initials || "SL"}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold tracking-tight sm:text-base">
                {theme.name || "Custom Partner"}
              </h2>
              <span
                className="rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white"
                style={{ backgroundColor: theme.primaryHex }}
              >
                {sectionTitle}
              </span>
            </div>
            <p
              className={`text-xs ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              {sectionSubtitle}
            </p>
          </div>
        </div>

        <div
          className={`rounded-lg border px-2.5 py-1 text-[11px] font-medium ${
            isDark
              ? "border-slate-800 bg-slate-900 text-slate-300"
              : "border-slate-200 bg-slate-50 text-slate-600"
          }`}
        >
          Account: <span className="font-semibold">{theme.sampleAccountName}</span>
        </div>
      </div>

      {/* Embedded Widget Canvas */}
      <div className="flex-1 overflow-y-auto p-5">{children}</div>
    </div>
  );
}
