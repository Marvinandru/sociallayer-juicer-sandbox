"use client";

import { useEffect, useMemo, useState } from "react";
import { Code2, FileJson, Globe, ListChecks, Terminal } from "lucide-react";
import {
  ApiInspectorSnapshot,
  BrandTheme,
  JuicerSandboxStatus,
} from "@/types/sociallayer";
import { CopyButton } from "./CopyButton";

interface ApiInspectorProps {
  snapshot: ApiInspectorSnapshot | null;
  isLoading: boolean;
  theme: BrandTheme;
  juicerSandbox: JuicerSandboxStatus | null;
}

type SnippetLang = "curl" | "javascript" | "python";
type ResponseView = "json" | "headers";

const DEFAULT_PROD_HOST = "https://sociallayer-juicer-sandbox.vercel.app";

function buildCodeSnippet(
  lang: SnippetLang,
  snapshot: ApiInspectorSnapshot | null,
  theme: BrandTheme,
  hostOrigin: string,
  juicerKey?: string
): string {
  if (!snapshot) return "// Waiting for first API request...";

  const fullPath = snapshot.queryString
    ? `${snapshot.endpoint}?${snapshot.queryString}`
    : snapshot.endpoint;
  const liveUrl = `${hostOrigin}${fullPath}`;
  const isPost = snapshot.method === "POST";
  const bodyJson = snapshot.requestBody
    ? JSON.stringify(snapshot.requestBody, null, 2)
    : null;
  const authToken = juicerKey || `sl_live_${theme.tenantId}_94a8f`;

  if (lang === "curl") {
    const lines = [
      `curl -X ${snapshot.method} "${liveUrl}" \\`,
      `  -H "Authorization: Bearer ${authToken}" \\`,
      `  -H "X-Tenant-Id: ${theme.tenantId}" \\`,
      `  -H "Content-Type: application/json"${isPost && bodyJson ? " \\" : ""}`,
    ];
    if (isPost && bodyJson) {
      lines.push(`  -d '${JSON.stringify(snapshot.requestBody)}'`);
    }
    return lines.join("\n");
  }

  if (lang === "javascript") {
    if (isPost && bodyJson) {
      return `const response = await fetch("${liveUrl}", {
  method: "POST",
  headers: {
    "Authorization": "Bearer ${authToken}",
    "X-Tenant-Id": "${theme.tenantId}",
    "Content-Type": "application/json"
  },
  body: JSON.stringify(${bodyJson})
});

const data = await response.json();
console.log(data.summary);`;
    }

    return `const response = await fetch("${liveUrl}", {
  method: "GET",
  headers: {
    "Authorization": "Bearer ${authToken}",
    "X-Tenant-Id": "${theme.tenantId}"
  }
});

const data = await response.json();
console.log(data);`;
  }

  // Python
  if (isPost && bodyJson) {
    return `import requests

response = requests.post(
    "${liveUrl}",
    headers={
        "Authorization": "Bearer ${authToken}",
        "X-Tenant-Id": "${theme.tenantId}",
        "Content-Type": "application/json",
    },
    json=${bodyJson.replace(/null/g, "None").replace(/true/g, "True").replace(/false/g, "False")},
)

print(response.status_code, response.json()["summary"])`;
  }

  return `import requests

response = requests.get(
    "${liveUrl}",
    headers={
        "Authorization": "Bearer ${authToken}",
        "X-Tenant-Id": "${theme.tenantId}",
    },
)

print(response.status_code, response.json())`;
}

export function ApiInspector({
  snapshot,
  isLoading,
  theme,
  juicerSandbox,
}: ApiInspectorProps) {
  const [snippetLang, setSnippetLang] = useState<SnippetLang>("curl");
  const [responseView, setResponseView] = useState<ResponseView>("json");
  const [hostOrigin, setHostOrigin] = useState<string>(DEFAULT_PROD_HOST);

  useEffect(() => {
    if (typeof window !== "undefined" && window.location?.origin) {
      setHostOrigin(window.location.origin);
    }
  }, []);

  const codeSnippet = useMemo(
    () =>
      buildCodeSnippet(
        snippetLang,
        snapshot,
        theme,
        hostOrigin,
        juicerSandbox?.api_key
      ),
    [snippetLang, snapshot, theme, hostOrigin, juicerSandbox?.api_key]
  );

  const formattedJson = useMemo(
    () => (snapshot ? JSON.stringify(snapshot.responseBody, null, 2) : "{}"),
    [snapshot]
  );

  const formattedHeaders = useMemo(
    () => (snapshot ? JSON.stringify(snapshot.headers, null, 2) : "{}"),
    [snapshot]
  );

  const headerEntries = snapshot ? Object.entries(snapshot.headers) : [];

  return (
    <aside className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#1B2A3D]/80 bg-[#131F2E] text-slate-100 shadow-xl">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/90 bg-[#1B2A3D] px-4 py-3">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-[#F05B4A]" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Live API Inspector
          </span>
          <span className="hidden rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300 sm:inline">
            {hostOrigin.replace(/^https?:\/\//, "")}
          </span>
        </div>

        {snapshot && (
          <div className="flex items-center gap-2 font-mono text-[11px]">
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-semibold ${
                snapshot.statusCode >= 200 && snapshot.statusCode < 300
                  ? "bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-500/30"
                  : "bg-rose-500/15 text-rose-300 ring-1 ring-rose-500/30"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isLoading
                    ? "animate-ping bg-amber-400"
                    : snapshot.statusCode < 300
                      ? "bg-emerald-400"
                      : "bg-rose-400"
                }`}
              />
              {snapshot.statusCode} {snapshot.statusText}
            </span>
            <span className="rounded-md bg-slate-800 px-2 py-0.5 text-slate-300">
              {snapshot.latencyMs}ms
            </span>
          </div>
        )}
      </div>

      {/* Endpoint Pill */}
      {snapshot && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800/70 bg-[#0F1926] px-4 py-2.5 font-mono text-xs">
          <div className="flex items-center gap-2 overflow-x-auto">
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                snapshot.method === "POST"
                  ? "bg-[#F05B4A]/20 text-[#FF8A7A]"
                  : "bg-sky-500/20 text-sky-300"
              }`}
            >
              {snapshot.method}
            </span>
            <span className="truncate text-slate-200">
              {snapshot.endpoint}
              {snapshot.queryString ? (
                <span className="text-slate-400">?{snapshot.queryString}</span>
              ) : null}
            </span>
          </div>
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
            <Globe className="h-3 w-3" />
            {theme.tenantId}
          </span>
        </div>
      )}

      {/* Request Code Snippet Section */}
      <div className="border-b border-slate-800/80">
        <div className="flex items-center justify-between bg-[#162334] px-4 py-2">
          <div className="flex items-center gap-1">
            <Code2 className="mr-1.5 h-3.5 w-3.5 text-slate-400" />
            {(["curl", "javascript", "python"] as SnippetLang[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setSnippetLang(lang)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-medium capitalize transition-colors cursor-pointer ${
                  snippetLang === lang
                    ? "bg-[#F05B4A] text-white"
                    : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {lang === "curl" ? "cURL" : lang}
              </button>
            ))}
          </div>
          <CopyButton text={codeSnippet} label="Live Snippet" />
        </div>

        <pre className="inspector-scroll max-h-44 overflow-auto bg-[#0D1622] px-4 py-3 font-mono text-[11.5px] leading-relaxed text-sky-200">
          <code>{codeSnippet}</code>
        </pre>
      </div>

      {/* Response Section */}
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-slate-800/80 bg-[#162334] px-4 py-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setResponseView("json")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                responseView === "json"
                  ? "bg-slate-800 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <FileJson className="h-3.5 w-3.5 text-emerald-400" />
              Response JSON
            </button>
            <button
              type="button"
              onClick={() => setResponseView("headers")}
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                responseView === "headers"
                  ? "bg-slate-800 text-white"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <ListChecks className="h-3.5 w-3.5 text-[#F05B4A]" />
              Headers ({headerEntries.length})
            </button>
          </div>
          <CopyButton
            text={responseView === "json" ? formattedJson : formattedHeaders}
            label={responseView === "json" ? "JSON" : "Headers"}
          />
        </div>

        <div className="inspector-scroll relative min-h-[340px] flex-1 overflow-auto bg-[#131F2E] p-4">
          {isLoading && (
            <div className="absolute right-4 top-3 z-10 rounded-full bg-[#F05B4A]/20 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#FF8A7A] ring-1 ring-[#F05B4A]/40">
              Fetching live endpoint...
            </div>
          )}

          {responseView === "json" ? (
            <pre className="font-mono text-[11.5px] leading-relaxed text-emerald-200/95">
              <code>{formattedJson}</code>
            </pre>
          ) : (
            <div className="space-y-2">
              {headerEntries.map(([key, value]) => (
                <div
                  key={key}
                  className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg border border-slate-800/80 bg-[#0F1926] px-3 py-2 font-mono text-[11.5px]"
                >
                  <span className="font-semibold text-[#FF8A7A]">{key}</span>
                  <span className="break-all text-emerald-300">{value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
