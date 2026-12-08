"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Heart,
  LayoutGrid,
  MessageCircle,
  MonitorPlay,
  RefreshCw,
  Repeat2,
  Share2,
  Sparkles,
} from "lucide-react";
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
  onApiActivity: (snapshot: ApiInspectorSnapshot, loading: boolean) => void;
}

type WallLayout = "grid" | "carousel" | "ticker";
type NetworkFilter = "all" | "instagram" | "tiktok" | "linkedin" | "youtube";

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
      : "bg-emerald-50 text-emerald-700 border-emerald-200",
    neutral: isDark
      ? "bg-slate-700/60 text-slate-300 border-slate-600"
      : "bg-slate-100 text-slate-600 border-slate-200",
    negative: isDark
      ? "bg-rose-500/15 text-rose-300 border-rose-500/30"
      : "bg-rose-50 text-rose-700 border-rose-200",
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

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-xl border transition-all ${
        isDark
          ? "border-slate-800 bg-slate-900/80 hover:border-slate-700"
          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
      } ${compact ? "w-[290px] shrink-0" : ""}`}
    >
      {/* Card Header */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src={post.author.avatar_url}
            alt={post.author.name}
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
                isDark ? "text-slate-400" : "text-slate-500"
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
          src={post.media.thumbnail_url}
          alt={post.caption.slice(0, 48)}
          className="h-40 w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      {/* Caption & Footer */}
      <div className="flex flex-1 flex-col justify-between p-3.5">
        <p
          className={`line-clamp-3 text-xs leading-relaxed ${
            isDark ? "text-slate-300" : "text-slate-700"
          }`}
        >
          {post.caption}
        </p>

        <div
          className={`mt-3 flex items-center justify-between border-t pt-2.5 text-[11px] ${
            isDark
              ? "border-slate-800 text-slate-400"
              : "border-slate-100 text-slate-500"
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1">
              <Heart className="h-3.5 w-3.5 text-rose-500" />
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

export function AggregateTab({ theme, onApiActivity }: AggregateTabProps) {
  const [network, setNetwork] = useState<NetworkFilter>("all");
  const [limit, setLimit] = useState<number>(6);
  const [layout, setLayout] = useState<WallLayout>(
    theme.id === "signageos" ? "ticker" : "grid"
  );
  const [feed, setFeed] = useState<FeedResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [carouselIndex, setCarouselIndex] = useState<number>(0);

  // Auto-switch signage preset to ticker showcase if user picks SignageOS
  useEffect(() => {
    if (theme.id === "signageos") {
      setLayout("ticker");
    }
  }, [theme.id]);

  const fetchFeed = useCallback(async () => {
    setLoading(true);
    const queryString = `network=${network}&limit=${limit}&tenant_id=${encodeURIComponent(
      theme.tenantId
    )}`;

    onApiActivity(
      {
        method: "GET",
        endpoint: "/api/v1/feed",
        queryString,
        statusCode: 200,
        statusText: "Loading",
        latencyMs: 0,
        headers: {},
        responseBody: { status: "loading..." },
        timestamp: new Date().toISOString(),
      },
      true
    );

    const start = performance.now();
    try {
      const res = await fetch(`/api/v1/feed?${queryString}`, {
        headers: {
          "X-Tenant-Id": theme.tenantId,
          "X-Brand-Name": theme.name || "Custom Partner",
        },
      });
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
  }, [network, limit, theme.tenantId, theme.name, onApiActivity]);

  useEffect(() => {
    fetchFeed();
  }, [fetchFeed]);

  const isDark = theme.isDark;
  const posts = feed?.data ?? [];

  const networkOptions: { id: NetworkFilter; label: string }[] = [
    { id: "all", label: "All Networks" },
    { id: "instagram", label: "Instagram" },
    { id: "tiktok", label: "TikTok" },
    { id: "linkedin", label: "LinkedIn" },
    { id: "youtube", label: "YouTube" },
  ];

  return (
    <PartnerFrame
      theme={theme}
      routeSuffix="/social-wall"
      sectionTitle="Juicer Aggregation API"
      sectionSubtitle="Native embedded social wall & connected creator profiles — zero iframe clutter."
    >
      {/* Connected Profiles Summary Strip */}
      {feed?.meta.aggregated_profiles && (
        <div
          className={`mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
            isDark
              ? "border-slate-800 bg-slate-900/70"
              : "border-slate-200/80 bg-slate-50"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 font-semibold ${
                isDark ? "text-slate-300" : "text-slate-700"
              }`}
            >
              <Sparkles
                className="h-3.5 w-3.5"
                style={{ color: theme.primaryHex }}
              />
              Connected Profiles:
            </span>
            {feed.meta.aggregated_profiles.map((prof) => (
              <span
                key={prof.network}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-2 py-1 text-[11px] ${
                  isDark
                    ? "border-slate-700 bg-slate-950 text-slate-300"
                    : "border-slate-200 bg-white text-slate-700"
                }`}
              >
                <NetworkBadge network={prof.network} compact />
                <span className="font-mono">{prof.handle}</span>
                <span className="text-slate-400">
                  ({formatCompact(prof.followers)})
                </span>
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={fetchFeed}
            disabled={loading}
            className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer ${
              isDark
                ? "bg-slate-800 text-slate-200 hover:bg-slate-700"
                : "bg-white text-slate-700 border border-slate-200 hover:bg-slate-100"
            }`}
          >
            <RefreshCw
              className={`h-3 w-3 ${loading ? "animate-spin" : ""}`}
            />
            Sync
          </button>
        </div>
      )}

      {/* Filter & Layout Toolbar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        {/* Network Filter Pills */}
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
                      ? "bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200/80"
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
                : "border-slate-200 bg-white text-slate-700"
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
                : "border-slate-200 bg-slate-100"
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
                    : "bg-white text-slate-900 shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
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
                    : "bg-white text-slate-900 shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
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
                    : "bg-white text-slate-900 shadow-xs"
                  : "text-slate-500 hover:text-slate-700"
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
                  : "border-slate-200 bg-slate-100"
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
                        setCarouselIndex(Math.min(idx, Math.max(0, posts.length - 2)))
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
                    onClick={() =>
                      setCarouselIndex((i) => Math.max(0, i - 1))
                    }
                    disabled={carouselIndex === 0}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border disabled:opacity-40 cursor-pointer ${
                      isDark
                        ? "border-slate-700 bg-slate-900 text-slate-200"
                        : "border-slate-200 bg-white text-slate-700"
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
                        : "border-slate-200 bg-white text-slate-700"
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
              background: isDark
                ? "linear-gradient(135deg, #090D16 0%, #111827 100%)"
                : "linear-gradient(135deg, #0F172A 0%, #1E293B 100%)",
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
