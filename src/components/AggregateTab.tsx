"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Database,
  Eye,
  Heart,
  LayoutGrid,
  MessageCircle,
  MonitorPlay,
  Radio,
  RefreshCw,
  Repeat2,
  Share2,
  Sparkles,
} from "lucide-react";
import { createAvatarDataUri, createMediaThumbnailDataUri } from "@/lib/svg-artwork";
import {
  ApiInspectorSnapshot,
  BrandTheme,
  FeedResponse,
  SocialPost,
} from "@/types/sociallayer";
import { NetworkBadge } from "./NetworkBadge";
import { PartnerFrame } from "./PartnerFrame";

interface AggregateTabProps {
  theme: BrandTheme;
  juicerKey?: string;
  onApiActivity: (snapshot: ApiInspectorSnapshot, loading: boolean) => void;
}

type WallLayout = "grid" | "carousel" | "ticker";
type NetworkFilter = "all" | "instagram" | "tiktok" | "linkedin" | "youtube" | "facebook";
type FeedSourceMode = "live" | "mock";

function formatCompact(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(1)}M`;
  if (num >= 1_000) return `${(num / 1_000).toFixed(1)}K`;
  return String(num);
}

function SentimentChip({
  label,
  isDark,
}: {
  label: "positive" | "neutral" | "negative";
  isDark: boolean;
}) {
  const styles = {
    positive: isDark
      ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/30"
      : "bg-[#E7F4EC] text-[#1E6B41] border-[#1E6B41]/20",
    neutral: isDark
      ? "bg-slate-700/60 text-slate-300 border-slate-600"
      : "bg-[#EEF1F6] text-[#4D5A66] border-[#E2E6EB]",
    negative: isDark
      ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
      : "bg-[#FBEBE9] text-[#A6342A] border-[#A6342A]/20",
  };

  return (
    <span
      className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold capitalize ${styles[label]}`}
    >
      {label}
    </span>
  );
}

function PostCard({
  post,
  theme,
  compact = false,
}: {
  post: SocialPost;
  theme: BrandTheme;
  compact?: boolean;
}) {
  const isDark = theme.isDark;
  const fallbackAvatar = createAvatarDataUri(
    post.author.name.slice(0, 2),
    theme.primaryHex,
    theme.accentHex
  );
  const fallbackMedia = createMediaThumbnailDataUri({
    title: post.author.name,
    subtitle: post.caption.slice(0, 52),
    badge: `${post.network.toUpperCase()} • JUICER FEED`,
    c1: "#1B2A3D",
    c2: "#2A3B50",
    accent: theme.primaryHex,
  });

  const [avatarSrc, setAvatarSrc] = useState(post.author.avatar_url);
  const [mediaSrc, setMediaSrc] = useState(post.media.thumbnail_url);

  useEffect(() => {
    setAvatarSrc(post.author.avatar_url);
    setMediaSrc(post.media.thumbnail_url);
  }, [post.author.avatar_url, post.media.thumbnail_url]);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border transition-all ${
        isDark
          ? "border-slate-800 bg-slate-900/80 hover:border-slate-700"
          : "border-[#E2E6EB] bg-white hover:border-[#C7CDD4] hover:shadow-md"
      } ${compact ? "w-[290px] shrink-0" : ""}`}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src={avatarSrc}
            alt={post.author.name}
            onError={() => setAvatarSrc(fallbackAvatar)}
            className="h-8 w-8 rounded-full object-cover ring-1 ring-black/10"
          />
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <p className="truncate text-xs font-bold">{post.author.name}</p>
              {post.author.verified && (
                <span
                  className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full text-[9px] font-bold text-white"
                  style={{ backgroundColor: theme.primaryHex }}
                  title="Verified"
                >
                  ✓
                </span>
              )}
            </div>
            <p
              className={`truncate font-mono text-[11px] ${
                isDark ? "text-slate-400" : "text-[#6A737C]"
              }`}
            >
              {post.author.handle}
            </p>
          </div>
        </div>
        <NetworkBadge network={post.network} compact={compact} />
      </div>

      {/* Media */}
      <div className="relative overflow-hidden bg-slate-900">
        <img
          src={mediaSrc}
          alt={post.caption.slice(0, 48)}
          onError={() => setMediaSrc(fallbackMedia)}
          className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      {/* Caption & Footer */}
      <div className="flex flex-1 flex-col justify-between p-3.5">
        <p
          className={`line-clamp-3 text-xs leading-relaxed ${
            isDark ? "text-slate-300" : "text-[#4D5A66]"
          }`}
        >
          {post.caption}
        </p>

        <div
          className={`mt-3 flex items-center justify-between border-t pt-2.5 text-[11px] ${
            isDark
              ? "border-slate-800 text-slate-400"
              : "border-[#EEF1F6] text-[#6A737C]"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Heart className="h-3.5 w-3.5 text-[#F05B4A]" />
              {formatCompact(post.engagement.likes)}
            </span>
            <span className="inline-flex items-center gap-1">
              <MessageCircle className="h-3.5 w-3.5" />
              {formatCompact(post.engagement.comments)}
            </span>
            {post.engagement.views ? (
              <span className="inline-flex items-center gap-1">
                <Eye className="h-3.5 w-3.5" />
                {formatCompact(post.engagement.views)}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1">
                <Share2 className="h-3.5 w-3.5" />
                {formatCompact(post.engagement.shares)}
              </span>
            )}
          </div>
          <SentimentChip label={post.sentiment.label} isDark={isDark} />
        </div>
      </div>
    </article>
  );
}

export function AggregateTab({
  theme,
  juicerKey,
  onApiActivity,
}: AggregateTabProps) {
  const [network, setNetwork] = useState<NetworkFilter>("all");
  const [limit, setLimit] = useState<number>(6);
  const [sourceMode, setSourceMode] = useState<FeedSourceMode>(
    theme.id === "juicer" ? "live" : "mock"
  );
  const [juicerFeedSlug, setJuicerFeedSlug] = useState<string>("juicer");
  const [layout, setLayout] = useState<WallLayout>(
    theme.id === "signageos" ? "ticker" : "grid"
  );
  const [feed, setFeed] = useState<FeedResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [carouselIndex, setCarouselIndex] = useState<number>(0);

  useEffect(() => {
    if (theme.id === "signageos") {
      setLayout("ticker");
    } else if (layout === "ticker") {
      setLayout("grid");
    }
    setSourceMode(theme.id === "juicer" ? "live" : "mock");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme.id]);

  const fetchFeed = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({
      network,
      limit: String(limit),
      tenant_id: theme.tenantId,
      source: sourceMode,
    });
    if (sourceMode === "live") {
      params.set("juicer_feed", juicerFeedSlug.trim() || "juicer");
    }
    const queryString = params.toString();

    onApiActivity(
      {
        method: "GET",
        endpoint: "/api/v1/feed",
        queryString,
        statusCode: 200,
        statusText: "Loading",
        latencyMs: 0,
        headers: {},
        responseBody: { status: "fetching unified feed..." },
        timestamp: new Date().toISOString(),
      },
      true
    );

    const headers: Record<string, string> = {
      "X-Tenant-Id": theme.tenantId,
      "X-Brand-Name": theme.name || "Custom Partner",
    };
    if (juicerKey) {
      headers["X-Juicer-Api-Key"] = juicerKey;
    }

    const start = performance.now();
    try {
      const res = await fetch(`/api/v1/feed?${queryString}`, { headers });
      const json = (await res.json()) as FeedResponse;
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

      setFeed(json);
      setCarouselIndex(0);
      onApiActivity(
        {
          method: "GET",
          endpoint: "/api/v1/feed",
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
  }, [
    network,
    limit,
    sourceMode,
    juicerFeedSlug,
    theme.tenantId,
    theme.name,
    juicerKey,
    onApiActivity,
  ]);

  useEffect(() => {
    fetchFeed();
  }, [fetchFeed]);

  const isDark = theme.isDark;
  const posts = feed?.data ?? [];

  const networkOptions: { id: NetworkFilter; label: string }[] = [
    { id: "all", label: "All" },
    { id: "instagram", label: "Instagram" },
    { id: "tiktok", label: "TikTok" },
    { id: "linkedin", label: "LinkedIn" },
    { id: "youtube", label: "YouTube" },
    { id: "facebook", label: "Facebook" },
  ];

  return (
    <PartnerFrame
      theme={theme}
      routeSuffix="/social-wall"
      sectionTitle="Juicer Aggregation API"
      sectionSubtitle="Live juicer.io/api social feed or white-label vertical preview — normalized into 1 schema."
    >
      {/* Data Source Mode Switcher (Live juicer.io/api vs Vertical Mock) */}
      <div
        className={`mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
          isDark
            ? "border-slate-800 bg-slate-900/80"
            : "border-[#E2E6EB] bg-[#F7F8FB]"
        }`}
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 font-bold">
            <Radio
              className={`h-3.5 w-3.5 ${
                feed?.meta.data_source !== "vertical_mock"
                  ? "text-emerald-500"
                  : "text-slate-400"
              }`}
            />
            Feed Upstream:
          </span>

          <div
            className={`inline-flex rounded-lg border p-0.5 ${
              isDark
                ? "border-slate-700 bg-slate-950"
                : "border-[#E2E6EB] bg-white"
            }`}
          >
            <button
              type="button"
              onClick={() => setSourceMode("live")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                sourceMode === "live"
                  ? "bg-[#F05B4A] text-white"
                  : isDark
                    ? "text-slate-300 hover:text-white"
                    : "text-[#4D5A66] hover:text-[#1B2A3D]"
              }`}
            >
              <Sparkles className="h-3 w-3" />
              Live juicer.io/api
            </button>
            <button
              type="button"
              onClick={() => setSourceMode("mock")}
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
                sourceMode === "mock"
                  ? "text-white"
                  : isDark
                    ? "text-slate-300 hover:text-white"
                    : "text-[#4D5A66] hover:text-[#1B2A3D]"
              }`}
              style={
                sourceMode === "mock"
                  ? { backgroundColor: theme.primaryHex }
                  : undefined
              }
            >
              <Database className="h-3 w-3" />
              Vertical Demo Mock
            </button>
          </div>

          {sourceMode === "live" && (
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-[#6A737C]">Feed slug:</span>
              <input
                type="text"
                value={juicerFeedSlug}
                onChange={(e) => setJuicerFeedSlug(e.target.value)}
                placeholder="juicer"
                className={`w-24 rounded-md border px-2 py-1 font-mono text-[11px] ${
                  isDark
                    ? "border-slate-700 bg-slate-950 text-slate-200"
                    : "border-[#C7CDD4] bg-white text-[#1B2A3D]"
                }`}
              />
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={fetchFeed}
          disabled={loading}
          className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
            isDark
              ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
              : "border border-[#E2E6EB] bg-white text-[#1B2A3D] hover:bg-[#EEF1F6]"
          }`}
        >
          <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
          Sync Feed
        </button>
      </div>

      {/* Connected Profiles Summary Strip */}
      {feed?.meta.aggregated_profiles && (
        <div
          className={`mb-4 flex flex-wrap items-center gap-2 rounded-xl border px-3.5 py-2 text-xs ${
            isDark
              ? "border-slate-800 bg-slate-900/50"
              : "border-[#E2E6EB] bg-white"
          }`}
        >
          <span className="font-semibold text-[#4D5A66]">Sources:</span>
          {feed.meta.aggregated_profiles.map((prof) => (
            <span
              key={prof.network}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-0.5 text-[11px] ${
                isDark
                  ? "border-slate-700 bg-slate-950 text-slate-300"
                  : "border-[#E2E6EB] bg-[#F7F8FB] text-[#1B2A3D]"
              }`}
            >
              <NetworkBadge network={prof.network} compact />
              <span className="font-mono">{prof.handle}</span>
            </span>
          ))}
        </div>
      )}

      {/* Filter & Layout Toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {networkOptions.map((opt) => {
            const active = network === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setNetwork(opt.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                  active
                    ? "text-white shadow-sm"
                    : isDark
                      ? "border border-slate-800 bg-slate-900 text-slate-300 hover:border-slate-700"
                      : "bg-[#EEF1F6] text-[#4D5A66] hover:bg-[#E2E6EB] hover:text-[#1B2A3D]"
                }`}
                style={active ? { backgroundColor: theme.primaryHex } : undefined}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Layout + Limit Controls */}
        <div className="flex items-center gap-2">
          <select
            aria-label="Posts limit"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
            className={`rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
              isDark
                ? "border-slate-800 bg-slate-900 text-slate-200"
                : "border-[#E2E6EB] bg-white text-[#1B2A3D]"
            }`}
          >
            <option value={4}>Limit: 4</option>
            <option value={6}>Limit: 6</option>
            <option value={10}>Limit: 10</option>
          </select>

          <div
            className={`inline-flex rounded-lg border p-0.5 ${
              isDark
                ? "border-slate-800 bg-slate-900"
                : "border-[#E2E6EB] bg-[#F7F8FB]"
            }`}
          >
            <button
              type="button"
              onClick={() => setLayout("grid")}
              title="Grid View"
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                layout === "grid"
                  ? isDark
                    ? "bg-slate-800 text-white"
                    : "bg-white text-[#1B2A3D] shadow-xs"
                  : "text-[#6A737C] hover:text-[#1B2A3D]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Grid</span>
            </button>
            <button
              type="button"
              onClick={() => setLayout("carousel")}
              title="Carousel View"
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                layout === "carousel"
                  ? isDark
                    ? "bg-slate-800 text-white"
                    : "bg-white text-[#1B2A3D] shadow-xs"
                  : "text-[#6A737C] hover:text-[#1B2A3D]"
              }`}
            >
              <Repeat2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Carousel</span>
            </button>
            <button
              type="button"
              onClick={() => setLayout("ticker")}
              title="Digital Signage Ticker"
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                layout === "ticker"
                  ? isDark
                    ? "bg-slate-800 text-white"
                    : "bg-white text-[#1B2A3D] shadow-xs"
                  : "text-[#6A737C] hover:text-[#1B2A3D]"
              }`}
            >
              <MonitorPlay className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Signage</span>
            </button>
          </div>
        </div>
      </div>

      {/* Rendered Feed Content */}
      {loading && posts.length === 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className={`h-64 animate-pulse rounded-xl border ${
                isDark
                  ? "border-slate-800 bg-slate-900/60"
                  : "border-[#E2E6EB] bg-[#EEF1F6]"
              }`}
            />
          ))}
        </div>
      ) : layout === "grid" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} theme={theme} />
          ))}
        </div>
      ) : layout === "carousel" ? (
        <div className="space-y-4">
          {posts.length > 0 && (
            <div className="relative">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {posts
                  .slice(carouselIndex, carouselIndex + 2)
                  .map((post) => (
                    <PostCard key={post.id} post={post} theme={theme} />
                  ))}
              </div>

              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  {posts.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() =>
                        setCarouselIndex(
                          Math.min(idx, Math.max(0, posts.length - 2))
                        )
                      }
                      aria-label={`Slide ${idx + 1}`}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === carouselIndex ? "w-6" : "w-2 bg-slate-300"
                      }`}
                      style={
                        idx === carouselIndex
                          ? { backgroundColor: theme.primaryHex }
                          : undefined
                      }
                    />
                  ))}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCarouselIndex((i) => Math.max(0, i - 1))}
                    disabled={carouselIndex === 0}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-40 cursor-pointer ${
                      isDark
                        ? "border-slate-700 bg-slate-900 text-slate-200"
                        : "border-[#E2E6EB] bg-white text-[#1B2A3D]"
                    }`}
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCarouselIndex((i) =>
                        Math.min(Math.max(0, posts.length - 2), i + 1)
                      )
                    }
                    disabled={carouselIndex >= posts.length - 2}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-40 cursor-pointer ${
                      isDark
                        ? "border-slate-700 bg-slate-900 text-slate-200"
                        : "border-[#E2E6EB] bg-white text-[#1B2A3D]"
                    }`}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Digital Signage Ticker View */
        <div className="space-y-4">
          <div
            className="relative overflow-hidden rounded-xl border p-4"
            style={{
              borderColor: theme.primaryHex,
              background: "linear-gradient(135deg, #131F2E 0%, #1B2A3D 100%)",
            }}
          >
            <div className="mb-3 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400" />
                <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  4K Lobby Display Loop • Live Feed
                </span>
              </div>
              <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[10px] text-slate-300">
                Hover to pause ticker
              </span>
            </div>

            <div className="overflow-hidden">
              <div className="animate-ticker gap-4">
                {[...posts, ...posts].map((post, idx) => (
                  <PostCard
                    key={`${post.id}_${idx}`}
                    post={post}
                    theme={{ ...theme, isDark: true }}
                    compact
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </PartnerFrame>
  );
}
