"use client";

import { CSSProperties, useCallback, useEffect, useMemo, useState } from "react";
import { Layers, Radio, Rss, Send } from "lucide-react";
import { BRAND_PRESETS } from "@/lib/presets";
import {
  ApiInspectorSnapshot,
  BrandTheme,
  JuicerSandboxStatus,
  PresetId,
} from "@/types/sociallayer";
import { AggregateTab } from "./AggregateTab";
import { ApiInspector } from "./ApiInspector";
import { ArchitectureRoiTab } from "./ArchitectureRoiTab";
import { ListenTab } from "./ListenTab";
import { PublishTab } from "./PublishTab";
import { WhiteLabelBar } from "./WhiteLabelBar";

type DemoTab = "aggregate" | "publish" | "listen" | "architecture";

const INITIAL_CUSTOM_BRAND: BrandTheme = {
  id: "custom",
  name: "Acme Cloud",
  tagline: "Custom White-Label Partner Preview",
  verticalLabel: "Custom B2B Platform",
  tenantId: "tenant_acmecloud",
  domain: "app.acmecloud.com",
  initials: "AC",
  primaryHex: "#0EA5E9",
  accentHex: "#6366F1",
  isDark: false,
  sampleAccountHandle: "@acme_cloud",
  sampleAccountName: "Acme Cloud Flagship",
  defaultBrand: "Acme Cloud",
  defaultCompetitor: "LegacySuite",
  defaultPublishContent:
    "Excited to launch our native social publishing & wall experience inside Acme Cloud — powered by one unified API layer. #ProductLaunch #AcmeCloud",
  publishTemplates: [
    {
      label: "Product Launch",
      content:
        "Excited to launch our native social publishing & wall experience inside Acme Cloud — powered by one unified API layer. #ProductLaunch #AcmeCloud",
    },
    {
      label: "Customer Win",
      content:
        "How our top enterprise accounts boosted engagement 3.4x by embedding real-time community feeds directly inside their portal.",
    },
  ],
};

export function SocialSandboxApp() {
  const [activePresetId, setActivePresetId] = useState<PresetId>("juicer");
  const [customBrand, setCustomBrand] =
    useState<BrandTheme>(INITIAL_CUSTOM_BRAND);
  const [activeTab, setActiveTab] = useState<DemoTab>("aggregate");

  const [juicerSandbox, setJuicerSandbox] =
    useState<JuicerSandboxStatus | null>(null);
  const [juicerKeyOverride, setJuicerKeyOverride] = useState<string>("");
  const [juicerLoading, setJuicerLoading] = useState<boolean>(false);

  const [llmEnabled, setLlmEnabled] = useState<boolean>(false);
  const [llmProvider, setLlmProvider] = useState<"gemini" | "openai">("gemini");
  const [llmApiKey, setLlmApiKey] = useState<string>("");

  const [inspectorSnapshot, setInspectorSnapshot] =
    useState<ApiInspectorSnapshot | null>(null);
  const [inspectorLoading, setInspectorLoading] = useState<boolean>(false);

  const activeTheme: BrandTheme = useMemo(() => {
    if (activePresetId === "custom") return customBrand;
    return BRAND_PRESETS[activePresetId];
  }, [activePresetId, customBrand]);

  // Provision / verify live Juicer.io/api Sandbox key on mount
  const loadJuicerSandbox = useCallback(async (override?: string) => {
    setJuicerLoading(true);
    try {
      const res = await fetch("/api/v1/juicer/sandbox", {
        headers: override ? { "x-juicer-api-key": override } : undefined,
      });
      if (res.ok) {
        const data = (await res.json()) as JuicerSandboxStatus;
        setJuicerSandbox(data);
      }
    } finally {
      setJuicerLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJuicerSandbox();
  }, [loadJuicerSandbox]);

  const handleMintJuicerKey = useCallback(async () => {
    setJuicerLoading(true);
    try {
      const res = await fetch("/api/v1/juicer/sandbox", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ client_name: "SocialLayer CEO Sandbox" }),
      });
      if (res.ok) {
        const data = (await res.json()) as JuicerSandboxStatus;
        setJuicerKeyOverride("");
        setJuicerSandbox(data);
      }
    } finally {
      setJuicerLoading(false);
    }
  }, []);

  const handleApplyJuicerKey = useCallback(
    async (key: string) => {
      const trimmed = key.trim();
      setJuicerKeyOverride(trimmed);
      await loadJuicerSandbox(trimmed);
    },
    [loadJuicerSandbox]
  );

  const handleUpdateCustomBrand = useCallback(
    (updates: Partial<BrandTheme>) => {
      setCustomBrand((prev) => ({ ...prev, ...updates }));
    },
    []
  );

  const handleUpdateLlm = useCallback(
    (opts: {
      enabled?: boolean;
      provider?: "gemini" | "openai";
      apiKey?: string;
    }) => {
      if (opts.enabled !== undefined) setLlmEnabled(opts.enabled);
      if (opts.provider !== undefined) setLlmProvider(opts.provider);
      if (opts.apiKey !== undefined) setLlmApiKey(opts.apiKey);
    },
    []
  );

  const handleApiActivity = useCallback(
    (snapshot: ApiInspectorSnapshot, loading: boolean) => {
      setInspectorSnapshot(snapshot);
      setInspectorLoading(loading);
    },
    []
  );

  const tabs: {
    id: DemoTab;
    label: string;
    sublabel: string;
    icon: typeof Rss;
  }[] = [
    {
      id: "aggregate",
      label: "1. Aggregate",
      sublabel: "Live juicer.io/api",
      icon: Rss,
    },
    {
      id: "publish",
      label: "2. Publish",
      sublabel: "Mock Add-On (/v1/publish)",
      icon: Send,
    },
    {
      id: "listen",
      label: "3. Listen",
      sublabel: "Mock Add-On (/v1/listening)",
      icon: Radio,
    },
    {
      id: "architecture",
      label: "4. Partner Architecture & ROI",
      sublabel: "GTM & Pricing",
      icon: Layers,
    },
  ];

  const cssVars = {
    "--brand-primary": activeTheme.primaryHex,
    "--brand-accent": activeTheme.accentHex,
  } as CSSProperties;

  return (
    <div style={cssVars} className="min-h-screen bg-[#F7F8FB] text-[#1B2A3D]">
      <WhiteLabelBar
        activePresetId={activePresetId}
        activeTheme={activeTheme}
        customBrand={customBrand}
        onSelectPreset={setActivePresetId}
        onUpdateCustomBrand={handleUpdateCustomBrand}
        juicerSandbox={juicerSandbox}
        juicerKeyOverride={juicerKeyOverride}
        juicerLoading={juicerLoading}
        onMintJuicerKey={handleMintJuicerKey}
        onApplyJuicerKey={handleApplyJuicerKey}
        llmEnabled={llmEnabled}
        llmProvider={llmProvider}
        llmApiKey={llmApiKey}
        onUpdateLlm={handleUpdateLlm}
      />

      <main className="mx-auto max-w-[1600px] px-4 py-5 sm:px-6">
        {/* Top Tab Navigation + Prospect Context Banner */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Product Suite Tabs"
            className="flex flex-wrap items-center gap-2"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`group flex items-center gap-2.5 rounded-xl border px-3.5 py-2 text-left transition-all cursor-pointer ${
                    isActive
                      ? "border-transparent text-white shadow-md"
                      : "border-[#E2E6EB] bg-white text-[#1B2A3D] hover:border-[#C7CDD4] hover:bg-[#F7F8FB]"
                  }`}
                  style={
                    isActive
                      ? { backgroundColor: activeTheme.primaryHex }
                      : undefined
                  }
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive
                        ? "text-white"
                        : "text-[#6A737C] group-hover:text-[#1B2A3D]"
                    }`}
                  />
                  <div>
                    <div className="text-xs font-bold leading-tight">
                      {tab.label}
                    </div>
                    <div
                      className={`font-mono text-[10px] ${
                        isActive ? "text-white/85" : "text-[#6A737C]"
                      }`}
                    >
                      {tab.sublabel}
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2 rounded-xl border border-[#E2E6EB] bg-white px-3.5 py-2 text-xs text-[#4D5A66] lg:flex">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: activeTheme.primaryHex }}
            />
            <span>
              Viewing live sandbox for{" "}
              <strong className="text-[#1B2A3D]">{activeTheme.name}</strong> (
              {activeTheme.verticalLabel})
            </span>
          </div>
        </div>

        {/* Workspace Grid: Split Screen for Tabs 1-3, Full Width for Tab 4 */}
        {activeTab === "architecture" ? (
          <ArchitectureRoiTab theme={activeTheme} />
        ) : (
          <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
            <div className="xl:col-span-7">
              {activeTab === "aggregate" && (
                <AggregateTab
                  theme={activeTheme}
                  juicerKey={juicerKeyOverride || juicerSandbox?.api_key}
                  onApiActivity={handleApiActivity}
                />
              )}
              {activeTab === "publish" && (
                <PublishTab
                  theme={activeTheme}
                  onApiActivity={handleApiActivity}
                />
              )}
              {activeTab === "listen" && (
                <ListenTab
                  theme={activeTheme}
                  llmEnabled={llmEnabled}
                  llmProvider={llmProvider}
                  llmApiKey={llmApiKey}
                  onApiActivity={handleApiActivity}
                />
              )}
            </div>

            <div className="xl:sticky xl:top-24 xl:col-span-5">
              <ApiInspector
                snapshot={inspectorSnapshot}
                isLoading={inspectorLoading}
                theme={activeTheme}
                juicerSandbox={juicerSandbox}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
