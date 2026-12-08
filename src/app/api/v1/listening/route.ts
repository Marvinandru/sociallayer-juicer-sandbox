import { NextRequest, NextResponse } from "next/server";
import { buildApiHeaders, delay } from "@/lib/api-headers";
import { buildListeningDataset } from "@/lib/mock-data";

async function tryLiveLlmSummary(opts: {
  provider: string;
  apiKey: string;
  brand: string;
  competitor: string;
  brandPct: number;
  competitorPct: number;
  brandPos: number;
  compPos: number;
}): Promise<{
  headline: string;
  summary: string;
  strategic_recommendations: string[];
  model: string;
} | null> {
  const prompt = `You are a Brand Intelligence analyst inside a B2B white-label social analytics API.
Compare "${opts.brand}" (${opts.brandPct}% Share of Voice, ${opts.brandPos}% positive sentiment) against competitor "${opts.competitor}" (${opts.competitorPct}% Share of Voice, ${opts.compPos}% positive sentiment).
Return valid JSON only with keys:
- "headline": 1 punchy sentence
- "summary": 2 sentences executive comparison
- "strategic_recommendations": array of 3 concise actionable bullets.`;

  try {
    if (opts.provider === "openai") {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${opts.apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          response_format: { type: "json_object" },
          messages: [{ role: "user", content: prompt }],
          temperature: 0.4,
        }),
      });
      if (!res.ok) return null;
      const data = await res.json();
      const raw = data?.choices?.[0]?.message?.content;
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return {
        headline: String(parsed.headline),
        summary: String(parsed.summary),
        strategic_recommendations: Array.isArray(parsed.strategic_recommendations)
          ? parsed.strategic_recommendations.map(String).slice(0, 3)
          : [],
        model: "gpt-4o-mini",
      };
    }

    if (opts.provider === "gemini") {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          opts.apiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" },
          }),
        }
      );
      if (!res.ok) return null;
      const data = await res.json();
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return {
        headline: String(parsed.headline),
        summary: String(parsed.summary),
        strategic_recommendations: Array.isArray(parsed.strategic_recommendations)
          ? parsed.strategic_recommendations.map(String).slice(0, 3)
          : [],
        model: "gemini-2.0-flash",
      };
    }
  } catch {
    return null;
  }
  return null;
}

export async function GET(request: NextRequest) {
  const start = Date.now();
  const { searchParams } = new URL(request.url);

  const brand = searchParams.get("brand") || "SaaS Conf";
  const competitor = searchParams.get("competitor") || "TechSummit";
  const tenantId =
    request.headers.get("x-tenant-id") ||
    searchParams.get("tenant_id") ||
    "tenant_eventflow";

  const llmKey = request.headers.get("x-llm-api-key");
  const llmProvider = (request.headers.get("x-llm-provider") || "gemini").toLowerCase();

  const simulatedWait = 135 + Math.floor(Math.random() * 90);
  await delay(simulatedWait);

  const dataset = buildListeningDataset({
    tenantId,
    brand,
    competitor,
  });

  if (llmKey && llmKey.trim().length > 8) {
    const liveSummary = await tryLiveLlmSummary({
      provider: llmProvider,
      apiKey: llmKey.trim(),
      brand: dataset.brand,
      competitor: dataset.competitor,
      brandPct: dataset.share_of_voice.brand_pct,
      competitorPct: dataset.share_of_voice.competitor_pct,
      brandPos: dataset.sentiment_breakdown.brand.positive,
      compPos: dataset.sentiment_breakdown.competitor.positive,
    });

    if (liveSummary && liveSummary.strategic_recommendations.length > 0) {
      dataset.executive_summary = {
        source: "live_llm",
        model: liveSummary.model,
        headline: liveSummary.headline,
        summary: liveSummary.summary,
        strategic_recommendations: liveSummary.strategic_recommendations,
      };
    }
  }

  const latencyMs = Date.now() - start;
  return NextResponse.json(dataset, {
    status: 200,
    headers: {
      ...buildApiHeaders({ tenantId, latencyMs }),
      "X-Juicer-Compat": "/v1/search/posts",
      "X-Data-Source": "mock_addon_preview",
    },
  });
}
