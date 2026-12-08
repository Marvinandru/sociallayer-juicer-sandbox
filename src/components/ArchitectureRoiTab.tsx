"use client";

import { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  DollarSign,
  Layers,
  Radio,
  Rss,
  Send,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { BrandTheme } from "@/types/sociallayer";

interface ArchitectureRoiTabProps {
  theme: BrandTheme;
}

export function ArchitectureRoiTab({ theme }: ArchitectureRoiTabProps) {
  const [activeCustomers, setActiveCustomers] = useState<number>(2500);
  const [proAttachPct, setProAttachPct] = useState<number>(18);
  const [intelAttachPct, setIntelAttachPct] = useState<number>(6);

  const proPriceMonthly = 29;
  const intelPriceMonthly = 149;

  const proSeats = Math.round(activeCustomers * (proAttachPct / 100));
  const intelSeats = Math.round(activeCustomers * (intelAttachPct / 100));
  const annualProRev = proSeats * proPriceMonthly * 12;
  const annualIntelRev = intelSeats * intelPriceMonthly * 12;
  const totalNewArr = annualProRev + annualIntelRev;

  const fragmentedIssues = [
    "13 separate OAuth 2.0 apps, app-review audits & token refresh daemons",
    "3 disjointed vendor contracts (Feed Aggregator + Scheduler + Listening Tool)",
    "6–9 months of senior engineering build & ongoing breaking-API maintenance",
    "External brand redirects that leak platform users out of your core UI",
  ];

  const unifiedWins = [
    "1 white-label contract & 1 Bearer token covering all 13+ social networks",
    "Normalized JSON schema across Aggregate, Publish, and Brand Listening",
    "Drop-in CSS tokens & native UI — zero 'Powered by' leakages unless desired",
    "Ship in ~2 weeks and unlock immediate Pro & Enterprise upsell SKUs",
  ];

  const productPillars = [
    {
      product: "Juicer API",
      endpoint: "GET /api/v1/feed",
      tier: "Core / Retention Tier",
      priceTag: "Included (Free / Base)",
      icon: Rss,
      pitch:
        "Embeds live Instagram, TikTok, LinkedIn & YouTube walls directly into customer pages, events, or screens to boost daily stickiness.",
    },
    {
      product: "API for Social Media",
      endpoint: "POST /api/v1/publish",
      tier: "Pro Growth Tier",
      priceTag: "+$29 / mo / customer",
      icon: Send,
      pitch:
        "Lets your platform's users compose, schedule, and cross-post across 13 networks without ever leaving your app.",
    },
    {
      product: "Brand Listening",
      endpoint: "GET /api/v1/listening",
      tier: "Enterprise Intelligence Add-On",
      priceTag: "+$149 / mo / customer",
      icon: Radio,
      pitch:
        "Monetizes AI sentiment trends, share-of-voice benchmarks, and competitor alerts as a high-margin analytics expansion.",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="max-w-2xl">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold text-white"
              style={{ backgroundColor: theme.primaryHex }}
            >
              <Layers className="h-3.5 w-3.5" />
              Unified GTM Strategy • {theme.name} Pitch View
            </span>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Replace 13 Fragile API Integrations with 1 Revenue-Generating Social Layer
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Instead of pitching three separate point solutions, Juicer gives{" "}
              <span className="font-semibold text-slate-900">{theme.name}</span>{" "}
              a single white-label API suite that ships in days, eliminates OAuth
              maintenance, and creates two immediate high-margin expansion tiers.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <div>
              <p className="text-2xl font-extrabold text-slate-900">13 → 1</p>
              <p className="text-[11px] font-medium text-slate-500">
                Network Integrations
              </p>
            </div>
            <div>
              <p
                className="text-2xl font-extrabold"
                style={{ color: theme.primaryHex }}
              >
                ~14 Days
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Time to Production
              </p>
            </div>
          </div>
        </div>

        {/* Before vs After Architecture Comparison */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-rose-900">
              <AlertTriangle className="h-4 w-4 text-rose-600" />
              Before: Fragmented DIY / Multi-Vendor Stack
            </div>
            <ul className="space-y-2.5 text-xs leading-relaxed text-rose-950/80">
              {fragmentedIssues.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-5">
            <div className="mb-3 flex items-center gap-2 text-sm font-bold text-emerald-950">
              <ShieldCheck className="h-4 w-4 text-emerald-600" />
              With SocialLayer: 1 White-Label Contract
            </div>
            <ul className="space-y-2.5 text-xs leading-relaxed text-emerald-950/85">
              {unifiedWins.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* 3-Product Monetization Packaging Matrix */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {productPillars.map((pillar, index) => {
          const Icon = pillar.icon;
          return (
            <div
              key={pillar.product}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div>
                <div className="mb-3 flex items-center justify-between">
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-600">
                    Tier {index + 1} • {pillar.product}
                  </span>
                  <div
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-white"
                    style={{ backgroundColor: theme.primaryHex }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900">
                  {pillar.tier}
                </h3>
                <p
                  className="mt-1 text-sm font-extrabold"
                  style={{ color: theme.primaryHex }}
                >
                  {pillar.priceTag}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                  {pillar.pitch}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-500">
                <span>{pillar.endpoint}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Interactive Partner ROI & Monetization Calculator */}
      <div className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 text-slate-100 shadow-xl sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400">
              <Calculator className="h-4 w-4" />
              Partner Expansion & Payback Simulator
            </span>
            <h3 className="mt-1 text-xl font-bold text-white">
              Projected New ARR for {theme.name}
            </h3>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-800 px-3 py-1 text-xs font-medium text-slate-300">
            <Clock className="h-3.5 w-3.5 text-sky-400" />
            Saves ~7.5 Eng Months ($180K+ R&D)
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Sliders */}
          <div className="space-y-5 lg:col-span-3">
            <div>
              <div className="mb-1.5 flex justify-between text-xs font-medium">
                <span className="text-slate-300">
                  Active Customer Workspaces on {theme.name}
                </span>
                <span className="font-mono font-bold text-white">
                  {activeCustomers.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={250}
                max={20000}
                step={250}
                value={activeCustomers}
                onChange={(e) => setActiveCustomers(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-xs font-medium">
                <span className="text-slate-300">
                  Pro Publishing Attach Rate ($29/mo)
                </span>
                <span className="font-mono font-bold text-emerald-300">
                  {proAttachPct}% ({proSeats.toLocaleString()} customers)
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={45}
                step={1}
                value={proAttachPct}
                onChange={(e) => setProAttachPct(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="mb-1.5 flex justify-between text-xs font-medium">
                <span className="text-slate-300">
                  Enterprise Brand Listening Attach Rate ($149/mo)
                </span>
                <span className="font-mono font-bold text-sky-300">
                  {intelAttachPct}% ({intelSeats.toLocaleString()} customers)
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={25}
                step={1}
                value={intelAttachPct}
                onChange={(e) => setIntelAttachPct(Number(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Live Output Cards */}
          <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/90 p-5 lg:col-span-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Estimated Net-New Partner ARR
              </p>
              <div className="mt-1 flex items-baseline gap-2">
                <DollarSign className="h-6 w-6 text-emerald-400" />
                <span className="font-mono text-3xl font-extrabold text-white">
                  {totalNewArr.toLocaleString()}
                </span>
                <span className="text-xs text-slate-400">/ yr</span>
              </div>
            </div>

            <div className="space-y-2 border-t border-slate-800 pt-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Publishing Tier ARR</span>
                <span className="font-mono font-semibold text-emerald-300">
                  ${annualProRev.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Brand Listening ARR</span>
                <span className="font-mono font-semibold text-sky-300">
                  ${annualIntelRev.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 rounded-lg bg-emerald-500/10 px-3 py-2 text-[11px] font-medium text-emerald-300">
              <TrendingUp className="h-3.5 w-3.5 shrink-0" />
              <span>
                Net retention lift + zero OAuth maintenance overhead
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
