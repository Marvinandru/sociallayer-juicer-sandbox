import { NextRequest, NextResponse } from "next/server";
import { buildApiHeaders, delay } from "@/lib/api-headers";
import { fetchLiveJuicerFeed } from "@/lib/juicer-upstream";
import { getPostsForTenant } from "@/lib/mock-data";
import { BRAND_PRESETS } from "@/lib/presets";
import { FeedResponse, SocialNetwork } from "@/types/sociallayer";

const VALID_NETWORKS = new Set([
  "all",
  "instagram",
  "tiktok",
  "linkedin",
  "youtube",
  "facebook",
  "x",
  "bluesky",
]);

export async function GET(request: NextRequest) {
  const start = Date.now();
  const { searchParams } = new URL(request.url);

  const network = (searchParams.get("network") || "all").toLowerCase();
  const limitRaw = searchParams.get("limit") || "10";
  const limit = Number.parseInt(limitRaw, 10);
  const tenantId =
    request.headers.get("x-tenant-id") ||
    searchParams.get("tenant_id") ||
    "tenant_juicer_official";
  const brandNameHeader = request.headers.get("x-brand-name");
  const juicerKey = request.headers.get("x-juicer-api-key");
  const sourceParam = (searchParams.get("source") || "").toLowerCase();
  const juicerFeedSlug = searchParams.get("juicer_feed") || "juicer";

  const useLiveJuicer =
    sourceParam === "live" ||
    (sourceParam !== "mock" && tenantId === "tenant_juicer_official");

  if (!VALID_NETWORKS.has(network)) {
    const latencyMs = Date.now() - start + 35;
    return NextResponse.json(
      {
        status: "error",
        error: {
          code: "INVALID_NETWORK_FILTER",
          message: `Unsupported network '${network}'. Must be one of: all, instagram, tiktok, linkedin, youtube, facebook, x, bluesky.`,
        },
      },
      {
        status: 400,
        headers: buildApiHeaders({ tenantId, latencyMs }),
      }
    );
  }

  if (Number.isNaN(limit) || limit < 1 || limit > 25) {
    const latencyMs = Date.now() - start + 35;
    return NextResponse.json(
      {
        status: "error",
        error: {
          code: "INVALID_LIMIT",
          message: "Query parameter 'limit' must be an integer between 1 and 25.",
        },
      },
      {
        status: 400,
        headers: buildApiHeaders({ tenantId, latencyMs }),
      }
    );
  }

  const matchedPreset = Object.values(BRAND_PRESETS).find(
    (p) => p.tenantId === tenantId
  );
  const whiteLabelBrand =
    brandNameHeader || matchedPreset?.name || "Custom White-Label Partner";
  const baseHandle =
    matchedPreset?.sampleAccountHandle.replace("@", "") ||
    tenantId.replace("tenant_", "");

  const aggregatedProfiles: {
    network: SocialNetwork;
    handle: string;
    followers: number;
    status: "connected";
  }[] = [
    {
      network: "instagram",
      handle: `@${baseHandle}`,
      followers: 48200,
      status: "connected",
    },
    {
      network: "tiktok",
      handle: `@${baseHandle}_live`,
      followers: 132000,
      status: "connected",
    },
    {
      network: "linkedin",
      handle: `company/${baseHandle}`,
      followers: 24900,
      status: "connected",
    },
    {
      network: "youtube",
      handle: `@${baseHandle}TV`,
      followers: 61500,
      status: "connected",
    },
  ];

  if (useLiveJuicer) {
    const liveResult = await fetchLiveJuicerFeed({
      feedSlug: juicerFeedSlug,
      networkFilter: network,
      limit,
      juicerKey,
    });

    if (liveResult && liveResult.posts.length > 0) {
      const latencyMs = Date.now() - start;
      const payload: FeedResponse = {
        status: "ok",
        meta: {
          tenant_id: tenantId,
          white_label_brand: whiteLabelBrand,
          data_source: liveResult.dataSource,
          upstream_url: liveResult.upstreamUrl,
          juicer_feed_slug: juicerFeedSlug,
          network_filter: network,
          returned: liveResult.posts.length,
          total_available: liveResult.posts.length,
          aggregated_profiles: aggregatedProfiles,
        },
        data: liveResult.posts,
      };

      return NextResponse.json(payload, {
        status: 200,
        headers: {
          ...buildApiHeaders({ tenantId, latencyMs }),
          "X-Juicer-Upstream": liveResult.upstreamUrl,
          "X-Data-Source": liveResult.dataSource,
        },
      });
    }
  }

  const simulatedWait = 120 + Math.floor(Math.random() * 80);
  await delay(simulatedWait);

  const { posts, totalAvailable } = getPostsForTenant(tenantId, network, limit);
  const payload: FeedResponse = {
    status: "ok",
    meta: {
      tenant_id: tenantId,
      white_label_brand: whiteLabelBrand,
      data_source: "vertical_mock",
      network_filter: network,
      returned: posts.length,
      total_available: totalAvailable,
      aggregated_profiles: aggregatedProfiles,
    },
    data: posts,
  };

  const latencyMs = Date.now() - start;
  return NextResponse.json(payload, {
    status: 200,
    headers: {
      ...buildApiHeaders({ tenantId, latencyMs }),
      "X-Data-Source": "vertical_mock",
    },
  });
}
