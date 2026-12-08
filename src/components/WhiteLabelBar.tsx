"use client";

import { useState } from "react";
import {
  KeyRound,
  Layers,
  Moon,
  Palette,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { BRAND_PRESETS } from "@/lib/presets";
import { BrandTheme, PresetId } from "@/types/sociallayer";

interface WhiteLabelBarProps {
  activePresetId: PresetId;
  activeTheme: BrandTheme;
  customBrand: BrandTheme;
  onSelectPreset: (id: PresetId) => void;
  onUpdateCustomBrand: (updates: Partial<BrandTheme>) => void;
  llmEnabled: boolean;
  llmProvider: "gemini" | "openai";
  llmApiKey: string;
  onUpdateLlm: (opts: {
    enabled?: boolean;
    provider?: "gemini" | "openai";
    apiKey?: string;
  }) => void;
}

export function WhiteLabelBar({
  activePresetId,
  activeTheme,
  customBrand,
  onSelectPreset,
  onUpdateCustomBrand,
  llmEnabled,
  llmProvider,
  llmApiKey,
  onUpdateLlm,
}: WhiteLabelBarProps) {
  const [showLlmPanel, setShowLlmPanel] = useState(false);

  const presets: { id: Exclude<PresetId, "custom">; label: string; dot: string }[] = [
    { id: "eventflow", label: "EventFlow", dot: BRAND_PRESETS.eventflow.primaryHex },
    { id: "campushub", label: "CampusHub", dot: BRAND_PRESETS.campushub.primaryHex },
    { id: "signageos", label: "SignageOS", dot: BRAND_PRESETS.signageos.primaryHex },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm transition-colors"
              style={{
                background: `linear-gradient(135deg, ${activeTheme.primaryHex}, ${activeTheme.accentHex})`,
              }}
            >
              <Layers className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-slate-900 sm:text-base">
                  SocialLayer
                </span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                  by Juicer • Sandbox
                </span>
              </div>
              <p className="hidden text-xs text-slate-500 sm:block">
                One buyer, one pitch: the unified social layer under your brand
              </p>
            </div>
          </div>

          {/* 1-Click Preset Vertical Switcher */}
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-100/80 p-1">
            <span className="hidden items-center gap-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 lg:inline-flex">
              <Palette className="h-3.5 w-3.5" />
              Partner Skin:
            </span>
            {presets.map((preset) => {
              const isActive = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectPreset(preset.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                      : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: preset.dot }}
                  />
                  <span>{preset.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => onSelectPreset("custom")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                activePresetId === "custom"
                  ? "bg-white text-slate-900 shadow-sm ring-1 ring-slate-200"
                  : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Custom Brand</span>
            </button>
          </div>

          {/* Active Tenant Pill & Optional AI Key Toggle */}
          <div className="flex items-center gap-2">
            <div className="hidden items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-[11px] text-slate-600 xl:flex">
              <span className="text-slate-400">tenant:</span>
              <span className="font-semibold text-slate-800">
                {activeTheme.tenantId}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setShowLlmPanel((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                llmEnabled && llmApiKey
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                  : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
              title="Optional: Connect a live Gemini or OpenAI key for dynamic Brand Listening summaries"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">
                {llmEnabled && llmApiKey ? "Live LLM Active" : "Live LLM (Optional)"}
              </span>
            </button>
          </div>
        </div>

        {/* Custom Brand Controls Drawer (visible when Custom Brand selected) */}
        {activePresetId === "custom" && (
          <div className="border-t border-slate-200/80 py-2.5">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold text-slate-700">
                Customize Prospect Brand:
              </span>
              <label className="flex items-center gap-1.5">
                <span className="text-slate-500">Company</span>
                <input
                  type="text"
                  value={customBrand.name}
                  onChange={(e) => {
                    const name = e.target.value;
                    const slug =
                      name
                        .toLowerCase()
                        .replace(/[^a-z0-9]/g, "")
                        .slice(0, 16) || "partner";
                    onUpdateCustomBrand({
                      name,
                      tenantId: `tenant_${slug}`,
                      domain: `app.${slug}.com`,
                      sampleAccountName: name || "Partner Brand",
                    });
                  }}
                  placeholder="Acme Platform"
                  className="w-36 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </label>

              <label className="flex items-center gap-1.5">
                <span className="text-slate-500">Initials</span>
                <input
                  type="text"
                  maxLength={3}
                  value={customBrand.initials}
                  onChange={(e) =>
                    onUpdateCustomBrand({
                      initials: e.target.value.toUpperCase(),
                    })
                  }
                  placeholder="AP"
                  className="w-14 rounded-md border border-slate-300 bg-white px-2 py-1 text-center font-mono text-xs font-bold uppercase text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </label>

              <label className="flex items-center gap-1.5">
                <span className="text-slate-500">Primary Hex</span>
                <input
                  type="color"
                  value={customBrand.primaryHex}
                  onChange={(e) =>
                    onUpdateCustomBrand({
                      primaryHex: e.target.value,
                      accentHex: e.target.value,
                    })
                  }
                  className="h-7 w-8 cursor-pointer rounded border border-slate-300 bg-white p-0.5"
                />
                <input
                  type="text"
                  value={customBrand.primaryHex}
                  onChange={(e) => {
                    const val = e.target.value;
                    onUpdateCustomBrand({ primaryHex: val, accentHex: val });
                  }}
                  className="w-22 rounded-md border border-slate-300 bg-white px-2 py-1 font-mono text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
                />
              </label>

              <button
                type="button"
                onClick={() =>
                  onUpdateCustomBrand({ isDark: !customBrand.isDark })
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                {customBrand.isDark ? (
                  <>
                    <Moon className="h-3.5 w-3.5 text-indigo-500" />
                    <span>Dark Surface</span>
                  </>
                ) : (
                  <>
                    <Sun className="h-3.5 w-3.5 text-amber-500" />
                    <span>Light Surface</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Optional Live LLM Key Drawer */}
        {showLlmPanel && (
          <div className="border-t border-slate-200/80 bg-slate-50/90 py-2.5 px-3 -mx-4 sm:-mx-6 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                  <KeyRound className="h-3.5 w-3.5 text-indigo-600" />
                  Optional Live LLM Summary Key:
                </span>
                <select
                  value={llmProvider}
                  onChange={(e) =>
                    onUpdateLlm({
                      provider: e.target.value as "gemini" | "openai",
                    })
                  }
                  className="rounded-md border border-slate-300 bg-white px-2 py-1 text-xs font-medium text-slate-800"
                >
                  <option value="gemini">Google Gemini (gemini-2.0-flash)</option>
                  <option value="openai">OpenAI (gpt-4o-mini)</option>
                </select>
                <input
                  type="password"
                  value={llmApiKey}
                  onChange={(e) => onUpdateLlm({ apiKey: e.target.value })}
                  placeholder="Paste API key (stays in browser memory only)"
                  className="w-64 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs text-slate-800 focus:border-indigo-500 focus:outline-none"
                />
                <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={llmEnabled}
                    onChange={(e) =>
                      onUpdateLlm({ enabled: e.target.checked })
                    }
                    className="rounded border-slate-300 text-indigo-600"
                  />
                  <span>Enable on Brand Listening calls</span>
                </label>
              </div>
              <button
                type="button"
                onClick={() => setShowLlmPanel(false)}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-200/60 hover:text-slate-700 cursor-pointer"
                aria-label="Close LLM settings"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
