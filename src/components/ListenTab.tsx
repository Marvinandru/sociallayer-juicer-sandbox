"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bot,
  Flame,
  MessageSquareQuote,
  Search,
  Sparkles,
  Swords,
} from "lucide-react";
import { LISTENING_BENCHMARK_PRESETS } from "@/lib/presets";
import {
  ApiInspectorSnapshot,
  BrandTheme,
  ListeningResponse,
  SentimentTrendPoint,
} from "@/types/sociallayer";
import { NetworkBadge } from "./NetworkBadge";
import { PartnerFrame } from "./PartnerFrame";

interface ListenTabProps {
  theme: BrandTheme;
  llmEnabled: boolean;
  llmProvider: "gemini" | "openai";
  llmApiKey: string;
  onApiActivity: (snapshot: ApiInspectorSnapshot, loading: boolean) => void;
}

function SentimentTrendSvg({
  points,
  brandLabel,
  competitorLabel,
  primaryHex,
  isDark,
}: {
  points: SentimentTrendPoint[];
  brandLabel: string;
  competitorLabel: string;
  primaryHex: string;
  isDark: boolean;
}) {
  if (!points || points.length === 0) return null;

  const width = 540;
  const height = 165;
  const padX = 30;
  const padY = 20;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const getX = (idx: number) =>
    padX + (idx / Math.max(1, points.length - 1)) * innerW;
  const getY = (val: number) =>
    padY + innerH - ((Math.min(100, Math.max(20, val)) - 20) / 80) * innerH;

  const brandPath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(p.brand_positive_pct)}`)
    .join(" ");

  const compPath = points
    .map(
      (p, i) =>
        `${i === 0 ? "M" : "L"} ${getX(i)} ${getY(p.competitor_positive_pct)}`
    )
    .join(" ");

  return (
    <div
      className={`rounded-xl border p-4 ${
        isDark
          ? "border-slate-800 bg-slate-900/60"
          : "border-slate-200 bg-white"
      }`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold">
          <Activity className="h-4 w-4" style={{ color: primaryHex }} />
          <span>7-Day Positive Sentiment Trend (%)</span>
        </div>
        <div className="flex items-center gap-3 text-[11px] font-medium">
          <span className="inline-flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: primaryHex }}
            />
            {brandLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-slate-400">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
            {competitorLabel}
          </span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-40 w-full overflow-visible"
      >
        {[30, 50, 70, 90].map((tick) => (
          <g key={tick}>
            <line
              x1={padX}
              y1={getY(tick)}
              x2={width - padX}
              y2={getY(tick)}
              stroke={isDark ? "#1e293b" : "#f1f5f9"}
              strokeDasharray="4 4"
            />
            <text
              x={4}
              y={getY(tick) + 3}
              fontSize="9"
              fill={isDark ? "#64748b" : "#94a3b8"}
            >
              {tick}%
            </text>
          </g>
        ))}

        <path
          d={compPath}
          fill="none"
          stroke="#94a3b8"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
        <path
          d={brandPath}
          fill="none"
          stroke={primaryHex}
          strokeWidth="2.8"
          strokeLinecap="round"
        />

        {points.map((p, i) => (
          <g key={p.date}>
            <circle
              cx={getX(i)}
              cy={getY(p.brand_positive_pct)}
              r="3.5"
              fill={primaryHex}
              stroke={isDark ? "#0b1120" : "#ffffff"}
              strokeWidth="1.5"
            />
            <circle
              cx={getX(i)}
              cy={getY(p.competitor_positive_pct)}
              r="3"
              fill="#94a3b8"
            />
            <text
              x={getX(i)}
              y={height - 2}
              textAnchor="middle"
              fontSize="9"
              fill={isDark ? "#94a3b8" : "#64748b"}
            >
              {p.date}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export function ListenTab({
  theme,
  llmEnabled,
  llmProvider,
  llmApiKey,
  onApiActivity,
}: ListenTabProps) {
  const [brand, setBrand] = useState<string>(theme.defaultBrand);
  const [competitor, setCompetitor] = useState<string>(theme.defaultCompetitor);
  const [data, setData] = useState<ListeningResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    setBrand(theme.defaultBrand);
    setCompetitor(theme.defaultCompetitor);
  }, [theme.id, theme.defaultBrand, theme.defaultCompetitor]);

  const fetchListening = useCallback(
    async (b: string, c: string) => {
      setLoading(true);
      const queryString = `brand=${encodeURIComponent(
        b
      )}&competitor=${encodeURIComponent(c)}&tenant_id=${encodeURIComponent(
        theme.tenantId
      )}`;

      onApiActivity(
        {
          method: "GET",
          endpoint: "/api/v1/listening",
          queryString,
          statusCode: 200,
          statusText: "Loading",
          latencyMs: 0,
          headers: {},
          responseBody: { status: "analyzing social mentions..." },
          timestamp: new Date().toISOString(),
        },
        true
      );

      const headers: Record<string, string> = {
        "X-Tenant-Id": theme.tenantId,
      };
      if (llmEnabled && llmApiKey.trim()) {
        headers["x-llm-api-key"] = llmApiKey.trim();
        headers["x-llm-provider"] = llmProvider;
      }

      const start = performance.now();
      try {
        const res = await fetch(`/api/v1/listening?${queryString}`, { headers });
        const json = (await res.json()) as ListeningResponse;
        const elapsed = Math.round(performance.now() - start);
        const headerMap: Record<string, string> = {};
        res.headers.forEach((value, key) => {
          if (
            key.startsWith("x-") ||
            key === "content-type" ||
            key === "cache-control"
          ) {
            headerMap[key] = value;
          }
        });

        setData(json);
        onApiActivity(
          {
            method: "GET",
            endpoint: "/api/v1/listening",
            queryString,
            statusCode: res.status,
            statusText: res.statusText || "OK",
            latencyMs: elapsed,
            headers: headerMap,
            responseBody: json,
            timestamp: new Date().toISOString(),
          },
          false
        );
      } finally {
        setLoading(false);
      }
    },
    [theme.tenantId, llmEnabled, llmProvider, llmApiKey, onApiActivity]
  );

  useEffect(() => {
    fetchListening(brand, competitor);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme.tenantId, theme.defaultBrand, theme.defaultCompetitor]);

  const isDark = theme.isDark;

  return (
    <PartnerFrame
      theme={theme}
      routeSuffix="/brand-intelligence"
      sectionTitle="Brand Listening Add-On"
      sectionSubtitle="High-margin competitive & sentiment intelligence module your platform can upsell."
    >
      <div className="space-y-4">
        {/* Customer Vertical Switcher + Custom Query Controls */}
        <div
          className={`rounded-xl border p-3.5 ${
            isDark
              ? "border-slate-800 bg-slate-900/60"
              : "border-slate-200 bg-slate-50/80"
          }`}
        >
          <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
            <span
              className={`mr-1 text-[11px] font-bold uppercase tracking-wider ${
                isDark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Vertical Presets:
            </span>
            {LISTENING_BENCHMARK_PRESETS.map((preset) => {
              const active =
                brand === preset.brand && competitor === preset.competitor;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setBrand(preset.brand);
                    setCompetitor(preset.competitor);
                    fetchListening(preset.brand, preset.competitor);
                  }}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all cursor-pointer ${
                    active
                      ? "text-white shadow-xs"
                      : isDark
                        ? "bg-slate-800 text-slate-300 hover:bg-slate-700"
                        : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
                  }`}
                  style={
                    active ? { backgroundColor: theme.primaryHex } : undefined
                  }
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchListening(brand, competitor);
            }}
            className="flex flex-wrap items-center gap-2"
          >
            <input
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="Customer brand"
              aria-label="Brand name"
              className={`min-w-[140px] flex-1 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                isDark
                  ? "border-slate-700 bg-slate-950 text-slate-100"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            />
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-400">
              <Swords className="h-3.5 w-3.5" />
              vs
            </span>
            <input
              type="text"
              value={competitor}
              onChange={(e) => setCompetitor(e.target.value)}
              placeholder="Competitor"
              aria-label="Competitor name"
              className={`min-w-[140px] flex-1 rounded-lg border px-3 py-1.5 text-xs font-medium ${
                isDark
                  ? "border-slate-700 bg-slate-950 text-slate-100"
                  : "border-slate-200 bg-white text-slate-900"
              }`}
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold text-white shadow-xs transition-opacity hover:opacity-95 cursor-pointer"
              style={{ backgroundColor: theme.primaryHex }}
            >
              <Search className="h-3.5 w-3.5" />
              {loading ? "Analyzing..." : "Benchmark"}
            </button>
          </form>
        </div>

        {data && (
          <>
            {/* Executive Summary Box */}
            <div
              className={`rounded-xl border p-4 ${
                isDark
                  ? "border-slate-800 bg-slate-900/80"
                  : "border-indigo-100 bg-gradient-to-br from-slate-50 to-indigo-50/40"
              }`}
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Bot className="h-4 w-4" style={{ color: theme.primaryHex }} />
                  <span>Executive Brand Intelligence Brief</span>
                </div>
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                    data.executive_summary.source === "live_llm"
                      ? "bg-emerald-500/15 text-emerald-500"
                      : isDark
                        ? "bg-slate-800 text-slate-300"
                        : "bg-white text-slate-600 border border-slate-200"
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  {data.executive_summary.model}
                </span>
              </div>
              <p className="text-sm font-bold leading-snug">
                {data.executive_summary.headline}
              </p>
              <p
                className={`mt-1.5 text-xs leading-relaxed ${
                  isDark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {data.executive_summary.summary}
              </p>
            </div>

            {/* Share of Voice + KPI Row */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div
                className={`rounded-xl border p-3.5 sm:col-span-2 ${
                  isDark
                    ? "border-slate-800 bg-slate-900/60"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="mb-2 flex items-center justify-between text-xs font-bold">
                  <span className="inline-flex items-center gap-1.5">
                    <BarChart3
                      className="h-4 w-4"
                      style={{ color: theme.primaryHex }}
                    />
                    Share of Voice ({data.timeframe})
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-emerald-500">
                    <ArrowUpRight className="h-3.5 w-3.5" />+
                    {data.share_of_voice.growth_delta_pct}% MoM
                  </span>
                </div>

                {/* Stacked Bar */}
                <div className="mb-2.5 flex h-4 w-full overflow-hidden rounded-full bg-slate-200/30">
                  <div
                    className="h-full transition-all duration-500"
                    style={{
                      width: `${data.share_of_voice.brand_pct}%`,
                      backgroundColor: theme.primaryHex,
                    }}
                    title={`${data.brand}: ${data.share_of_voice.brand_pct}%`}
                  />
                  <div
                    className="h-full bg-slate-400 transition-all duration-500"
                    style={{ width: `${data.share_of_voice.competitor_pct}%` }}
                    title={`${data.competitor}: ${data.share_of_voice.competitor_pct}%`}
                  />
                  <div
                    className={`h-full ${
                      isDark ? "bg-slate-700" : "bg-slate-200"
                    }`}
                    style={{ width: `${data.share_of_voice.others_pct}%` }}
                    title={`Category Others: ${data.share_of_voice.others_pct}%`}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                  <span className="font-semibold">
                    <span
                      className="mr-1.5 inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: theme.primaryHex }}
                    />
                    {data.brand}: {data.share_of_voice.brand_pct}% (
                    {data.share_of_voice.brand_mentions.toLocaleString()})
                  </span>
                  <span className="text-slate-400">
                    <span className="mr-1.5 inline-block h-2 w-2 rounded-full bg-slate-400" />
                    {data.competitor}: {data.share_of_voice.competitor_pct}% (
                    {data.share_of_voice.competitor_mentions.toLocaleString()})
                  </span>
                  <span className="text-slate-400">
                    Others: {data.share_of_voice.others_pct}%
                  </span>
                </div>
              </div>

              {/* Net Sentiment Score Card */}
              <div
                className={`flex flex-col justify-between rounded-xl border p-3.5 ${
                  isDark
                    ? "border-slate-800 bg-slate-900/60"
                    : "border-slate-200 bg-white"
                }`}
              >
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Net Sentiment Gap
                </span>
                <div className="my-1 flex items-baseline gap-2">
                  <span
                    className="text-2xl font-extrabold"
                    style={{ color: theme.primaryHex }}
                  >
                    +{data.sentiment_breakdown.brand.net_sentiment_score}
                  </span>
                  <span className="text-xs text-slate-400">
                    vs +{data.sentiment_breakdown.competitor.net_sentiment_score}
                  </span>
                </div>
                <p className="text-[11px] text-slate-400">
                  {data.sentiment_breakdown.brand.positive}% Positive •{" "}
                  {data.sentiment_breakdown.brand.negative}% Negative
                </p>
              </div>
            </div>

            {/* 7-Day Sentiment Trend SVG Chart */}
            <SentimentTrendSvg
              points={data.sentiment_trend}
              brandLabel={data.brand}
              competitorLabel={data.competitor}
              primaryHex={theme.primaryHex}
              isDark={isDark}
            />

            {/* Trending Keywords + Top Mentions */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
              <div
                className={`rounded-xl border p-3.5 lg:col-span-2 ${
                  isDark
                    ? "border-slate-800 bg-slate-900/60"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold">
                  <Flame className="h-4 w-4 text-amber-500" />
                  <span>Trending Keywords</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {data.trending_keywords.map((kw) => (
                    <span
                      key={kw.keyword}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-medium ${
                        isDark
                          ? "border-slate-700 bg-slate-950 text-slate-200"
                          : "border-slate-200 bg-slate-50 text-slate-800"
                      }`}
                    >
                      <span>{kw.keyword}</span>
                      <span className="font-mono text-[10px] text-emerald-500">
                        +{kw.growth_pct}%
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              <div
                className={`rounded-xl border p-3.5 lg:col-span-3 ${
                  isDark
                    ? "border-slate-800 bg-slate-900/60"
                    : "border-slate-200 bg-white"
                }`}
              >
                <div className="mb-2.5 flex items-center gap-1.5 text-xs font-bold">
                  <MessageSquareQuote
                    className="h-4 w-4"
                    style={{ color: theme.primaryHex }}
                  />
                  <span>Top High-Reach Mentions</span>
                </div>
                <div className="space-y-2">
                  {data.top_mentions.slice(0, 3).map((m) => (
                    <div
                      key={m.id}
                      className={`rounded-lg border p-2.5 text-xs ${
                        isDark
                          ? "border-slate-800 bg-slate-950/70"
                          : "border-slate-100 bg-slate-50/70"
                      }`}
                    >
                      <div className="mb-1 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <NetworkBadge network={m.network} compact />
                          <span className="font-mono font-semibold">
                            {m.author_handle}
                          </span>
                        </div>
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold capitalize ${
                            m.sentiment === "positive"
                              ? "bg-emerald-500/15 text-emerald-500"
                              : m.sentiment === "negative"
                                ? "bg-rose-500/15 text-rose-500"
                                : "bg-slate-500/15 text-slate-400"
                          }`}
                        >
                          {m.sentiment}
                        </span>
                      </div>
                      <p
                        className={`line-clamp-2 text-[11px] leading-relaxed ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        {m.excerpt}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </PartnerFrame>
  );
}
