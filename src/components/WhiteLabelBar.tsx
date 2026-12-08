"use client";

import { useState } from "react";
import {
  CheckCircle2,
  KeyRound,
  Moon,
  Palette,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { BRAND_PRESETS } from "@/lib/presets";
import {
  BrandTheme,
  JuicerSandboxStatus,
  PresetId,
} from "@/types/sociallayer";
import { CopyButton } from "./CopyButton";

interface WhiteLabelBarProps {
  activePresetId: PresetId;
  activeTheme: BrandTheme;
  customBrand: BrandTheme;
  onSelectPreset: (id: PresetId) => void;
  onUpdateCustomBrand: (updates: Partial<BrandTheme>) => void;
  juicerSandbox: JuicerSandboxStatus | null;
  juicerKeyOverride: string;
  juicerLoading: boolean;
  onMintJuicerKey: () => void;
  onApplyJuicerKey: (key: string) => void;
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
  juicerSandbox,
  juicerKeyOverride,
  juicerLoading,
  onMintJuicerKey,
  onApplyJuicerKey,
  llmEnabled,
  llmProvider,
  llmApiKey,
  onUpdateLlm,
}: WhiteLabelBarProps) {
  const [showLlmPanel, setShowLlmPanel] = useState(false);
  const [showJuicerKeyPanel, setShowJuicerKeyPanel] = useState(false);
  const [draftJuicerKey, setDraftJuicerKey] = useState(juicerKeyOverride);

  const presets: {
    id: Exclude<PresetId, "custom">;
    label: string;
    dot: string;
  }[] = [
    { id: "juicer", label: "Juicer Native", dot: BRAND_PRESETS.juicer.primaryHex },
    { id: "eventflow", label: "EventFlow", dot: BRAND_PRESETS.eventflow.primaryHex },
    { id: "campushub", label: "CampusHub", dot: BRAND_PRESETS.campushub.primaryHex },
    { id: "signageos", label: "SignageOS", dot: BRAND_PRESETS.signageos.primaryHex },
  ];

  const activeJuicerKey = juicerKeyOverride || juicerSandbox?.api_key || "";

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E6EB] bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3 py-3">
          {/* Juicer Brand Identity */}
          <div className="flex items-center gap-3">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm transition-colors"
              style={{
                background:
                  activePresetId === "juicer"
                    ? "linear-gradient(135deg, #F05B4A, #CC4232)"
                    : `linear-gradient(135deg, ${activeTheme.primaryHex}, ${activeTheme.accentHex})`,
              }}
            >
              {/* Juicer-inspired unified social stream mark */}
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 7h16" />
                <path d="M7 12h10" />
                <path d="M10 17h4" />
                <circle cx="12" cy="12" r="9" strokeOpacity="0.25" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-[#1B2A3D] sm:text-base">
                  SocialLayer
                </span>
                <span className="rounded-full bg-[#FBEBE9] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#CC4232]">
                  Juicer.io Unified API
                </span>
              </div>
              <p className="hidden text-xs text-[#4D5A66] sm:block">
                One buyer, one pitch: aggregate, publish & listen under any partner brand
              </p>
            </div>
          </div>

          {/* 1-Click Preset Vertical Switcher */}
          <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#E2E6EB] bg-[#F7F8FB] p-1">
            <span className="hidden items-center gap-1 px-2 text-[11px] font-semibold uppercase tracking-wider text-[#6A737C] xl:inline-flex">
              <Palette className="h-3.5 w-3.5 text-[#F05B4A]" />
              White-Label:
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
                      ? "bg-white text-[#1B2A3D] shadow-sm ring-1 ring-[#E2E6EB]"
                      : "text-[#4D5A66] hover:bg-white/70 hover:text-[#1B2A3D]"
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
                  ? "bg-white text-[#1B2A3D] shadow-sm ring-1 ring-[#E2E6EB]"
                  : "text-[#4D5A66] hover:bg-white/70 hover:text-[#1B2A3D]"
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Custom</span>
            </button>
          </div>

          {/* Juicer Sandbox Key Pill + Optional AI Key Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShowJuicerKeyPanel((prev) => !prev);
                setShowLlmPanel(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                juicerSandbox?.status === "connected"
                  ? "border-[#1E6B41]/25 bg-[#E7F4EC] text-[#1E6B41]"
                  : "border-[#E2E6EB] bg-white text-[#1B2A3D] hover:bg-[#F7F8FB]"
              }`}
              title="Inspect or swap live api.juicer.io/v1 Sandbox API key"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span className="font-mono text-[11px]">
                {juicerSandbox?.api_key_masked || "jcr_sandbox..."}
              </span>
              {juicerSandbox && (
                <span className="hidden rounded bg-white/80 px-1.5 py-0.5 font-mono text-[10px] font-bold sm:inline">
                  {juicerSandbox.credits.balance}/{juicerSandbox.credits.allowance_total} cr
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setShowLlmPanel((prev) => !prev);
                setShowJuicerKeyPanel(false);
              }}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                llmEnabled && llmApiKey
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                  : "border-[#E2E6EB] bg-white text-[#4D5A66] hover:bg-[#F7F8FB]"
              }`}
              title="Optional: Connect a live Gemini or OpenAI key for dynamic Brand Listening summaries"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#F05B4A]" />
              <span className="hidden sm:inline">
                {llmEnabled && llmApiKey ? "Live AI Active" : "AI Key (Opt)"}
              </span>
            </button>
          </div>
        </div>

        {/* Custom Brand Controls Drawer */}
        {activePresetId === "custom" && (
          <div className="border-t border-[#E2E6EB] py-2.5">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="font-semibold text-[#1B2A3D]">
                Customize Prospect Brand:
              </span>
              <label className="flex items-center gap-1.5">
                <span className="text-[#4D5A66]">Company</span>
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
                  className="w-36 rounded-md border border-[#C7CDD4] bg-white px-2.5 py-1 text-xs font-medium text-[#1B2A3D] focus:border-[#F05B4A] focus:outline-none"
                />
              </label>

              <label className="flex items-center gap-1.5">
                <span className="text-[#4D5A66]">Initials</span>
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
                  className="w-14 rounded-md border border-[#C7CDD4] bg-white px-2 py-1 text-center font-mono text-xs font-bold uppercase text-[#1B2A3D] focus:border-[#F05B4A] focus:outline-none"
                />
              </label>

              <label className="flex items-center gap-1.5">
                <span className="text-[#4D5A66]">Primary Hex</span>
                <input
                  type="color"
                  value={customBrand.primaryHex}
                  onChange={(e) =>
                    onUpdateCustomBrand({
                      primaryHex: e.target.value,
                      accentHex: e.target.value,
                    })
                  }
                  className="h-7 w-8 cursor-pointer rounded border border-[#C7CDD4] bg-white p-0.5"
                />
                <input
                  type="text"
                  value={customBrand.primaryHex}
                  onChange={(e) => {
                    const val = e.target.value;
                    onUpdateCustomBrand({ primaryHex: val, accentHex: val });
                  }}
                  className="w-22 rounded-md border border-[#C7CDD4] bg-white px-2 py-1 font-mono text-xs text-[#1B2A3D] focus:border-[#F05B4A] focus:outline-none"
                />
              </label>

              <button
                type="button"
                onClick={() =>
                  onUpdateCustomBrand({ isDark: !customBrand.isDark })
                }
                className="inline-flex items-center gap-1.5 rounded-md border border-[#C7CDD4] bg-white px-2.5 py-1 font-medium text-[#1B2A3D] hover:bg-[#F7F8FB] cursor-pointer"
              >
                {customBrand.isDark ? (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#F05B4A]" />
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

        {/* Live Juicer.io/api Sandbox Key Drawer */}
        {showJuicerKeyPanel && (
          <div className="border-t border-[#E2E6EB] bg-[#F7F8FB] py-3 px-4 -mx-4 sm:-mx-6 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 font-bold text-[#1B2A3D]">
                  <KeyRound className="h-3.5 w-3.5 text-[#F05B4A]" />
                  Live <span className="font-mono">api.juicer.io/v1</span> Sandbox Key:
                </span>

                <div className="flex items-center gap-1.5 rounded-lg border border-[#E2E6EB] bg-white px-2.5 py-1 font-mono text-[11px] text-[#1B2A3D]">
                  <span>{juicerSandbox?.api_key_masked || "Provisioning..."}</span>
                  {activeJuicerKey && (
                    <CopyButton
                      text={activeJuicerKey}
                      label="Key"
                      dark={false}
                    />
                  )}
                </div>

                <button
                  type="button"
                  onClick={onMintJuicerKey}
                  disabled={juicerLoading}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#F05B4A] px-2.5 py-1.5 text-[11px] font-bold text-white hover:bg-[#E04A39] disabled:opacity-60 cursor-pointer"
                >
                  <RefreshCw
                    className={`h-3 w-3 ${juicerLoading ? "animate-spin" : ""}`}
                  />
                  Mint Fresh jcr_ Key
                </button>

                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={draftJuicerKey}
                    onChange={(e) => setDraftJuicerKey(e.target.value)}
                    placeholder="Or paste confirmed jcr_... key"
                    className="w-56 rounded-md border border-[#C7CDD4] bg-white px-2.5 py-1 font-mono text-[11px] text-[#1B2A3D] focus:border-[#F05B4A] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => onApplyJuicerKey(draftJuicerKey)}
                    className="rounded-md border border-[#C7CDD4] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#1B2A3D] hover:bg-[#EEF1F6] cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {juicerSandbox && (
                  <span className="hidden text-[11px] text-[#4D5A66] lg:inline">
                    Plan: <strong>{juicerSandbox.api_plan}</strong> •{" "}
                    {juicerSandbox.platforms_count} platforms ready
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => setShowJuicerKeyPanel(false)}
                  className="rounded-md p-1 text-[#6A737C] hover:bg-[#E2E6EB] hover:text-[#1B2A3D] cursor-pointer"
                  aria-label="Close Juicer Sandbox settings"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Optional Live LLM Key Drawer */}
        {showLlmPanel && (
          <div className="border-t border-[#E2E6EB] bg-[#F7F8FB] py-2.5 px-4 -mx-4 sm:-mx-6 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#1B2A3D]">
                  <Sparkles className="h-3.5 w-3.5 text-[#F05B4A]" />
                  Optional Live LLM Summary Key:
                </span>
                <select
                  value={llmProvider}
                  onChange={(e) =>
                    onUpdateLlm({
                      provider: e.target.value as "gemini" | "openai",
                    })
                  }
                  className="rounded-md border border-[#C7CDD4] bg-white px-2 py-1 text-xs font-medium text-[#1B2A3D]"
                >
                  <option value="gemini">Google Gemini (gemini-2.0-flash)</option>
                  <option value="openai">OpenAI (gpt-4o-mini)</option>
                </select>
                <input
                  type="password"
                  value={llmApiKey}
                  onChange={(e) => onUpdateLlm({ apiKey: e.target.value })}
                  placeholder="Paste API key (stays in browser memory only)"
                  className="w-64 rounded-md border border-[#C7CDD4] bg-white px-2.5 py-1 font-mono text-xs text-[#1B2A3D] focus:border-[#F05B4A] focus:outline-none"
                />
                <label className="inline-flex items-center gap-1.5 font-medium text-[#1B2A3D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={llmEnabled}
                    onChange={(e) =>
                      onUpdateLlm({ enabled: e.target.checked })
                    }
                    className="rounded border-[#C7CDD4] accent-[#F05B4A]"
                  />
                  <span>Enable on Brand Listening calls</span>
                </label>
              </div>
              <button
                type="button"
                onClick={() => setShowLlmPanel(false)}
                className="rounded-md p-1 text-[#6A737C] hover:bg-[#E2E6EB] hover:text-[#1B2A3D] cursor-pointer"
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
