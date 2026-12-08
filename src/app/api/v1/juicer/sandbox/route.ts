import { NextRequest, NextResponse } from "next/server";
import { buildApiHeaders } from "@/lib/api-headers";
import {
  getJuicerSandboxStatus,
  mintJuicerSandboxKey,
} from "@/lib/juicer-upstream";

export async function GET(request: NextRequest) {
  const start = Date.now();
  const overrideKey = request.headers.get("x-juicer-api-key");
  const status = await getJuicerSandboxStatus(overrideKey);
  const latencyMs = Date.now() - start;

  return NextResponse.json(status, {
    status: 200,
    headers: {
      ...buildApiHeaders({ tenantId: "tenant_juicer_official", latencyMs }),
      "X-Juicer-Upstream": "https://api.juicer.io/v1",
      "X-Juicer-Sandbox-Plan": status.api_plan,
    },
  });
}

export async function POST(request: NextRequest) {
  const start = Date.now();
  let body: { email?: string; client_name?: string; api_key?: string } = {};
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  if (body.api_key && body.api_key.trim().startsWith("jcr_")) {
    const status = await getJuicerSandboxStatus(body.api_key.trim());
    const latencyMs = Date.now() - start;
    return NextResponse.json(status, {
      status: 200,
      headers: {
        ...buildApiHeaders({ tenantId: "tenant_juicer_official", latencyMs }),
        "X-Juicer-Upstream": "https://api.juicer.io/v1/account",
      },
    });
  }

  const minted = await mintJuicerSandboxKey(body.email, body.client_name);
  const status = await getJuicerSandboxStatus(minted?.api_key);
  const latencyMs = Date.now() - start;

  return NextResponse.json(status, {
    status: 200,
    headers: {
      ...buildApiHeaders({ tenantId: "tenant_juicer_official", latencyMs }),
      "X-Juicer-Upstream": "https://api.juicer.io/v1/authorize",
    },
  });
}
