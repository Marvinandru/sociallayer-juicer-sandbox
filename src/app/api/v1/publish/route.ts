import { NextRequest, NextResponse } from "next/server";
import { buildApiHeaders, delay } from "@/lib/api-headers";
import { PUBLISH_NETWORKS } from "@/lib/presets";
import {
  PublishNetworkId,
  PublishNetworkResult,
  PublishRequestPayload,
  PublishResponse,
} from "@/types/sociallayer";

const NETWORK_MAP = new Map(PUBLISH_NETWORKS.map((n) => [n.id, n]));

export async function POST(request: NextRequest) {
  const start = Date.now();
  let body: Partial<PublishRequestPayload>;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      {
        status: "error",
        error: {
          code: "INVALID_JSON",
          message: "Request body must be valid JSON.",
        },
      },
      {
        status: 400,
        headers: buildApiHeaders({
          tenantId:
            request.headers.get("x-tenant-id") || "tenant_juicer_official",
          latencyMs: Date.now() - start + 25,
        }),
      }
    );
  }

  const tenantId =
    request.headers.get("x-tenant-id") ||
    body.tenant_id ||
    "tenant_juicer_official";
  const idempotencyKey =
    request.headers.get("idempotency-key") ||
    `idem_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

  if (!body.content || typeof body.content !== "string" || !body.content.trim()) {
    return NextResponse.json(
      {
        status: "error",
        error: {
          code: "MISSING_CONTENT",
          message: "Field 'content' is required and must be a non-empty string.",
        },
      },
      {
        status: 400,
        headers: buildApiHeaders({ tenantId, latencyMs: Date.now() - start + 30 }),
      }
    );
  }

  if (!Array.isArray(body.networks) || body.networks.length === 0) {
    return NextResponse.json(
      {
        status: "error",
        error: {
          code: "MISSING_NETWORKS",
          message:
            "Field 'networks' must be a non-empty array of supported network IDs.",
        },
      },
      {
        status: 400,
        headers: buildApiHeaders({ tenantId, latencyMs: Date.now() - start + 30 }),
      }
    );
  }

  const invalidNetworks = body.networks.filter(
    (net) => !NETWORK_MAP.has(net as PublishNetworkId)
  );
  if (invalidNetworks.length > 0) {
    return NextResponse.json(
      {
        status: "error",
        error: {
          code: "UNSUPPORTED_NETWORK",
          message: `Unsupported networks: ${invalidNetworks.join(", ")}.`,
          supported_networks: PUBLISH_NETWORKS.map((n) => n.id),
        },
      },
      {
        status: 400,
        headers: buildApiHeaders({ tenantId, latencyMs: Date.now() - start + 30 }),
      }
    );
  }

  let scheduledAt: string | null = null;
  if (
    body.scheduled_at !== undefined &&
    body.scheduled_at !== null &&
    body.scheduled_at !== ""
  ) {
    const parsedDate = new Date(body.scheduled_at);
    if (Number.isNaN(parsedDate.getTime())) {
      return NextResponse.json(
        {
          status: "error",
          error: {
            code: "INVALID_SCHEDULED_AT",
            message:
              "Field 'scheduled_at' must be a valid ISO-8601 timestamp or null.",
          },
        },
        {
          status: 400,
          headers: buildApiHeaders({ tenantId, latencyMs: Date.now() - start + 30 }),
        }
      );
    }
    scheduledAt = parsedDate.toISOString();
  }

  const simulatedWait = 150 + Math.floor(Math.random() * 100);
  await delay(simulatedWait);

  const nowIso = new Date().toISOString();
  const isScheduled = scheduledAt !== null;
  const uniqueNetworks = Array.from(new Set(body.networks)) as PublishNetworkId[];

  const results: PublishNetworkResult[] = uniqueNetworks.map((netId, index) => {
    const meta = NETWORK_MAP.get(netId)!;
    const postId = `${meta.shortName.toLowerCase()}_${Date.now().toString(36)}${index}`;
    const variance = 0.85 + ((body.content!.length + index * 13) % 35) / 100;
    const estimatedReach = Math.round(meta.baseReach * variance);

    return {
      network: netId,
      display_name: meta.name,
      status: isScheduled ? "scheduled" : "published",
      post_id: postId,
      post_url: `https://sociallayer-juicer-sandbox.vercel.app/preview/${tenantId}/${netId}/${postId}`,
      estimated_reach: estimatedReach,
      published_at: scheduledAt ?? nowIso,
      latency_ms: 48 + ((index * 19 + body.content!.length) % 85),
    };
  });

  const totalReach = results.reduce((sum, item) => sum + item.estimated_reach, 0);

  const responsePayload: PublishResponse = {
    status: "ok",
    mode: "mock_addon_preview",
    juicer_v1_compat: "/v1/publishing/posts",
    idempotency_key: idempotencyKey,
    job_id: `pub_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`,
    tenant_id: tenantId,
    dispatch_mode: isScheduled ? "scheduled" : "immediate",
    scheduled_at: scheduledAt,
    created_at: nowIso,
    summary: {
      requested_networks: uniqueNetworks.length,
      succeeded: results.length,
      failed: 0,
      estimated_total_reach: totalReach,
      character_count: body.content.length,
      media_attached: Boolean(body.media_url && body.media_url.trim()),
    },
    results,
  };

  const latencyMs = Date.now() - start;
  return NextResponse.json(responsePayload, {
    status: 200,
    headers: {
      ...buildApiHeaders({
        tenantId,
        latencyMs,
        remainingOffset: uniqueNetworks.length,
      }),
      "X-Juicer-Compat": "/v1/publishing/posts",
      "Idempotency-Key": idempotencyKey,
      "X-Data-Source": "mock_addon_preview",
    },
  });
}
