"use client";

import { useEffect, useState } from "react";
import {
  CalendarClock,
  CheckCircle2,
  Image as ImageIcon,
  Send,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { MEDIA_PRESETS, PUBLISH_NETWORKS } from "@/lib/presets";
import {
  ApiInspectorSnapshot,
  BrandTheme,
  PublishNetworkId,
  PublishResponse,
} from "@/types/sociallayer";
import { PartnerFrame } from "./PartnerFrame";

interface PublishTabProps {
  theme: BrandTheme;
  onApiActivity: (snapshot: ApiInspectorSnapshot, loading: boolean) => void;
}

export function PublishTab({ theme, onApiActivity }: PublishTabProps) {
  const [content, setContent] = useState<string>(theme.defaultPublishContent);
  const [selectedNetworks, setSelectedNetworks] = useState<PublishNetworkId[]>([
    "instagram",
    "tiktok",
    "linkedin",
    "x",
    "youtube_shorts",
  ]);
  const [mediaUrl, setMediaUrl] = useState<string>(MEDIA_PRESETS[0].url);
  const [isScheduled, setIsScheduled] = useState<boolean>(false);
  const [scheduledDateTime, setScheduledDateTime] = useState<string>(
    "2026-12-10T14:30"
  );
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [result, setResult] = useState<PublishResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Update default template when preset changes
  useEffect(() => {
    setContent(theme.defaultPublishContent);
    setResult(null);
    setErrorMsg(null);
  }, [theme.id, theme.defaultPublishContent]);

  // Populate initial inspector preview when entering Publish tab
  useEffect(() => {
    const previewBody = {
      content,
      networks: selectedNetworks,
      scheduled_at: isScheduled
        ? new Date(scheduledDateTime).toISOString()
        : null,
      media_url: mediaUrl,
    };

    if (!result) {
      onApiActivity(
        {
          method: "POST",
          endpoint: "/api/v1/publish",
          requestBody: previewBody,
          statusCode: 200,
          statusText: "Ready",
          latencyMs: 0,
          headers: {
            "X-WhiteLabel-Tenant": theme.tenantId,
            "Content-Type": "application/json",
          },
          responseBody: {
            hint: "Click 'Publish via API' on the left to execute a live POST /api/v1/publish request across your selected networks.",
            payload_preview: previewBody,
          },
          timestamp: new Date().toISOString(),
        },
        false
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme.tenantId]);

  const toggleNetwork = (id: PublishNetworkId) => {
    setSelectedNetworks((prev) =>
      prev.includes(id) ? prev.filter((n) => n !== id) : [...prev, id]
    );
  };

  const handlePublish = async () => {
    setErrorMsg(null);
    if (!content.trim()) {
      setErrorMsg("Post content cannot be empty.");
      return;
    }
    if (selectedNetworks.length === 0) {
      setErrorMsg("Select at least one target social network.");
      return;
    }

    const requestBody = {
      content: content.trim(),
      networks: selectedNetworks,
      scheduled_at: isScheduled
        ? new Date(scheduledDateTime).toISOString()
        : null,
      media_url: mediaUrl.trim(),
      tenant_id: theme.tenantId,
    };

    setSubmitting(true);
    onApiActivity(
      {
        method: "POST",
        endpoint: "/api/v1/publish",
        requestBody,
        statusCode: 200,
        statusText: "Dispatching",
        latencyMs: 0,
        headers: {},
        responseBody: { status: "dispatching to networks..." },
        timestamp: new Date().toISOString(),
      },
      true
    );

    const start = performance.now();
    try {
      const res = await fetch("/api/v1/publish", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Tenant-Id": theme.tenantId,
        },
        body: JSON.stringify(requestBody),
      });
      const json = await res.json();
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

      if (!res.ok) {
        setErrorMsg(json?.error?.message || "Publish failed.");
      } else {
        setResult(json as PublishResponse);
      }

      onApiActivity(
        {
          method: "POST",
          endpoint: "/api/v1/publish",
          requestBody,
          statusCode: res.status,
          statusText: res.statusText || (res.ok ? "OK" : "Error"),
          latencyMs: elapsed,
          headers: headerMap,
          responseBody: json,
          timestamp: new Date().toISOString(),
        },
        false
      );
    } finally {
      setSubmitting(false);
    }
  };

  const isDark = theme.isDark;
  const minSelectedLimit = selectedNetworks.reduce((min, id) => {
    const net = PUBLISH_NETWORKS.find((n) => n.id === id);
    return net ? Math.min(min, net.charLimit) : min;
  }, 63206);
  const overShortLimit =
    selectedNetworks.length > 0 && content.length > minSelectedLimit;

  return (
    <PartnerFrame
      theme={theme}
      routeSuffix="/composer"
      sectionTitle="API for Social Media"
      sectionSubtitle="White-label cross-network composer — 1 unified POST call dispatches up to 13 networks."
    >
      <div className="space-y-5">
        {/* Quick Vertical Templates */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 text-xs font-semibold ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            <Sparkles
              className="h-3.5 w-3.5"
              style={{ color: theme.primaryHex }}
            />
            Templates:
          </span>
          {theme.publishTemplates.map((tpl) => (
            <button
              key={tpl.label}
              type="button"
              onClick={() => setContent(tpl.content)}
              className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                isDark
                  ? "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-600"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {tpl.label}
            </button>
          ))}
        </div>

        {/* Network Multi-Select Grid (13 Networks) */}
        <div
          className={`rounded-xl border p-4 ${
            isDark
              ? "border-slate-800 bg-slate-900/60"
              : "border-slate-200 bg-slate-50/70"
          }`}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider">
                Target Networks ({selectedNetworks.length}/13 Selected)
              </h3>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-semibold">
              <button
                type="button"
                onClick={() =>
                  setSelectedNetworks(PUBLISH_NETWORKS.map((n) => n.id))
                }
                className="hover:underline cursor-pointer"
                style={{ color: theme.primaryHex }}
              >
                Select All 13
              </button>
              <span className="text-slate-400">•</span>
              <button
                type="button"
                onClick={() =>
                  setSelectedNetworks([
                    "instagram",
                    "tiktok",
                    "linkedin",
                    "x",
                    "youtube_shorts",
                  ])
                }
                className="text-slate-500 hover:underline cursor-pointer"
              >
                Top 5
              </button>
              <span className="text-slate-400">•</span>
              <button
                type="button"
                onClick={() => setSelectedNetworks([])}
                className="text-slate-500 hover:underline cursor-pointer"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {PUBLISH_NETWORKS.map((net) => {
              const selected = selectedNetworks.includes(net.id);
              return (
                <button
                  key={net.id}
                  type="button"
                  onClick={() => toggleNetwork(net.id)}
                  className={`flex items-center justify-between rounded-lg border px-2.5 py-2 text-left text-xs font-medium transition-all cursor-pointer ${
                    selected
                      ? "text-white shadow-xs"
                      : isDark
                        ? "border-slate-800 bg-slate-950/70 text-slate-300 hover:border-slate-700"
                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                  }`}
                  style={
                    selected
                      ? {
                          backgroundColor: theme.primaryHex,
                          borderColor: theme.primaryHex,
                        }
                      : undefined
                  }
                >
                  <span className="truncate">{net.name}</span>
                  <span
                    className={`ml-1.5 rounded px-1 py-0.5 font-mono text-[9px] font-bold ${
                      selected
                        ? "bg-white/20 text-white"
                        : isDark
                          ? "bg-slate-800 text-slate-400"
                          : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {net.shortName}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Post Content Textarea */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <label className="font-semibold">Post Caption / Copy</label>
            <span
              className={`font-mono text-[11px] ${
                overShortLimit
                  ? "font-semibold text-amber-500"
                  : isDark
                    ? "text-slate-400"
                    : "text-slate-500"
              }`}
            >
              {content.length} chars
              {selectedNetworks.length > 0 &&
                ` (shortest selected limit: ${minSelectedLimit})`}
            </span>
          </div>
          <textarea
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your cross-network announcement..."
            className={`w-full rounded-xl border p-3.5 text-sm leading-relaxed focus:outline-none focus:ring-2 ${
              isDark
                ? "border-slate-700 bg-slate-900 text-slate-100 focus:ring-emerald-500/40"
                : "border-slate-300 bg-white text-slate-900 focus:ring-indigo-500/30"
            }`}
          />
          {overShortLimit && (
            <p className="mt-1 text-[11px] text-amber-500">
              Note: Shorter networks (e.g., X 280 / Snapchat 250 / Bluesky 300)
              automatically truncate with a smart link via SocialLayer’s
              auto-formatter.
            </p>
          )}
        </div>

        {/* Media Attachment & Scheduling Row */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div
            className={`rounded-xl border p-3.5 ${
              isDark
                ? "border-slate-800 bg-slate-900/50"
                : "border-slate-200 bg-slate-50/70"
            }`}
          >
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold">
              <ImageIcon className="h-3.5 w-3.5 text-slate-400" />
              Media Attachment URL
            </div>
            <input
              type="text"
              value={mediaUrl}
              onChange={(e) => setMediaUrl(e.target.value)}
              placeholder="https://cdn.sociallayer.dev/..."
              className={`mb-2 w-full rounded-lg border px-2.5 py-1.5 font-mono text-[11px] ${
                isDark
                  ? "border-slate-700 bg-slate-950 text-slate-200"
                  : "border-slate-200 bg-white text-slate-700"
              }`}
            />
            <div className="flex flex-wrap gap-1.5">
              {MEDIA_PRESETS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMediaUrl(m.url)}
                  className={`rounded-md px-2 py-0.5 text-[10px] font-medium cursor-pointer ${
                    mediaUrl === m.url
                      ? "bg-slate-800 text-white"
                      : isDark
                        ? "bg-slate-800/50 text-slate-400"
                        : "bg-slate-200/70 text-slate-600"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <div
            className={`rounded-xl border p-3.5 ${
              isDark
                ? "border-slate-800 bg-slate-900/50"
                : "border-slate-200 bg-slate-50/70"
            }`}
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <CalendarClock className="h-3.5 w-3.5 text-slate-400" />
                Dispatch Timing
              </span>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={isScheduled}
                  onChange={(e) => setIsScheduled(e.target.checked)}
                  className="rounded"
                />
                <span>Schedule</span>
              </label>
            </div>
            {isScheduled ? (
              <input
                type="datetime-local"
                value={scheduledDateTime}
                onChange={(e) => setScheduledDateTime(e.target.value)}
                className={`w-full rounded-lg border px-2.5 py-1.5 font-mono text-xs ${
                  isDark
                    ? "border-slate-700 bg-slate-950 text-slate-200"
                    : "border-slate-200 bg-white text-slate-800"
                }`}
              />
            ) : (
              <p
                className={`text-xs ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Immediate multi-network fanout via{" "}
                <span className="font-mono font-semibold">
                  scheduled_at: null
                </span>
              </p>
            )}
          </div>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
            {errorMsg}
          </div>
        )}

        {/* Primary CTA */}
        <div className="flex items-center justify-between gap-4">
          <p
            className={`text-xs ${
              isDark ? "text-slate-400" : "text-slate-500"
            }`}
          >
            Styled automatically with{" "}
            <span className="font-semibold">{theme.name}</span> white-label CSS
            tokens.
          </p>
          <button
            type="button"
            onClick={handlePublish}
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:opacity-95 active:scale-[0.99] disabled:opacity-60 cursor-pointer"
            style={{ backgroundColor: theme.primaryHex }}
          >
            <Send className="h-4 w-4" />
            <span>
              {submitting
                ? "Dispatching..."
                : isScheduled
                  ? `Schedule via API (${selectedNetworks.length})`
                  : `Publish via API (${selectedNetworks.length})`}
            </span>
          </button>
        </div>

        {/* Multi-Network Dispatch Result Panel */}
        {result && (
          <div
            className={`rounded-xl border p-4 ${
              isDark
                ? "border-emerald-500/30 bg-emerald-500/10"
                : "border-emerald-200 bg-emerald-50/70"
            }`}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <div>
                  <h4 className="text-sm font-bold">
                    {result.dispatch_mode === "scheduled"
                      ? "Scheduled Across"
                      : "Published Across"}{" "}
                    {result.summary.succeeded} Networks
                  </h4>
                  <p className="font-mono text-[11px] opacity-75">
                    Job ID: {result.job_id}
                  </p>
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white">
                <TrendingUp className="h-3.5 w-3.5" />
                Est. Reach:{" "}
                {result.summary.estimated_total_reach.toLocaleString()}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {result.results.map((item) => (
                <div
                  key={item.network}
                  className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs ${
                    isDark
                      ? "border-slate-800 bg-slate-900/90 text-slate-200"
                      : "border-emerald-200/80 bg-white text-slate-800"
                  }`}
                >
                  <div>
                    <p className="font-semibold">{item.display_name}</p>
                    <p className="font-mono text-[10px] text-slate-400">
                      {item.post_id}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-block rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-500">
                      {item.status}
                    </span>
                    <p className="mt-0.5 text-[10px] text-slate-400">
                      ~{item.estimated_reach.toLocaleString()} reach •{" "}
                      {item.latency_ms}ms
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </PartnerFrame>
  );
}
