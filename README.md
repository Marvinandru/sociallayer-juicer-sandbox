# SocialLayer — Unified White-Label Social Media API & Interactive Sales Sandbox

> **"One buyer, one pitch: the social layer for your platform, under your brand."**

**SocialLayer** is an interactive full-stack prototype built for B2B platform buyers (event software, higher-ed CMS, digital signage networks, website builders). It demonstrates how **Juicer's 3 core products** unify into a single white-label API suite that eliminates 13+ separate OAuth/API integrations and creates immediate Pro & Enterprise upsell tiers.

---

## Quick Start (Zero External Keys Required)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Mapping Prototype Features to Juicer's Unified GTM Strategy

| Juicer Product | Unified Endpoint | Partner Value & Monetization |
| :--- | :--- | :--- |
| **Juicer API** | `GET /api/v1/feed` | **Core / Retention Layer** — Embeds normalized social walls (Grid, Carousel, 4K Signage Ticker) across Instagram, TikTok, LinkedIn, and YouTube natively inside the partner's UI. |
| **API for Social Media** | `POST /api/v1/publish` | **Pro Growth Tier ($29/mo)** — White-label composer & scheduler dispatching to up to 13 networks (`Instagram`, `TikTok`, `LinkedIn`, `X`, `YouTube Shorts`, `Facebook`, `Threads`, `Pinterest`, `Bluesky`, `Mastodon`, `Reddit`, `Snapchat`, `Google Business`) in one call. |
| **Brand Listening** | `GET /api/v1/listening` | **Enterprise Intelligence Add-On ($149/mo)** — Share-of-voice benchmarking, 7-day sentiment trendlines, trending keywords, top mentions, and AI executive summaries (works offline out-of-the-box, with an optional live Gemini/OpenAI key toggle). |

---

## Interactive Demo Walkthrough

1. **White-Label Customizer (Top Bar):** Switch with 1 click between **EventFlow** (Indigo), **CampusHub** (Navy/Gold), **SignageOS** (Dark Mode/Emerald), or **Custom Brand** (live company name, initials, hex color, and dark/light surface). CSS variables, embedded app frames, `X-WhiteLabel-Tenant` headers, and API code snippets update in real time.
2. **Split-Screen Live API Inspector (Tabs 1–3):** Every UI interaction executes a real `fetch()` against the Next.js `/api/v1/...` backend with simulated network latency and authentic headers (`X-RateLimit-Remaining`, `X-WhiteLabel-Tenant`, `X-SocialLayer-Request-Id`), complete with copy-ready **cURL / JavaScript / Python** snippets and syntax-formatted JSON.
3. **Partner Architecture & ROI (Tab 4):** Visualizes replacing 13 fragmented OAuth integrations with 1 white-label contract, paired with an interactive ARR & engineering-payback simulator.

---

## Tech Stack
- **Framework:** Next.js 15 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, Lucide Icons, zero-dependency SVG charts & inline SVG media artwork (zero broken external images)
- **Backend:** Next.js Route Handlers (`/api/v1/feed`, `/api/v1/publish`, `/api/v1/listening`)
