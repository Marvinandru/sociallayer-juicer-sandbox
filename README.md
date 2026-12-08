# SocialLayer — Unified White-Label Social Media API & Interactive Sales Sandbox

> **"One buyer, one pitch: the social layer for your platform, under your brand."**

**SocialLayer** is an interactive full-stack prototype styled in **Juicer.io's design system** (`#F05B4A` coral-red, `#1B2A3D` deep navy, `#F7F8FB` surface) that demonstrates how **Juicer's 3 core products** unify into a single white-label API suite for B2B platforms.

Live Production Sandbox: **[https://sociallayer-juicer-sandbox.vercel.app](https://sociallayer-juicer-sandbox.vercel.app)**

---

## Live Juicer.io/api Sandbox + Unified Add-On Architecture

| Product Layer | Endpoint | Mode | What It Demonstrates |
| :--- | :--- | :--- | :--- |
| **Juicer Sandbox Auth** | `GET/POST /api/v1/juicer/sandbox` | **Live `api.juicer.io/v1`** | Auto-mints & validates a real `jcr_...` Sandbox key (`POST /v1/authorize`, `GET /v1/account`, `GET /v1/platforms`) with 30 live sandbox credits, plus support for pasting a confirmed `jcr_` key. |
| **Juicer Aggregation API** | `GET /api/v1/feed` | **Live `juicer.io/api` + Vertical Mock** | Pulls real live posts from `https://www.juicer.io/api/feeds/juicer` (or `api.juicer.io/v1/data/posts` with a confirmed `jcr_` key) alongside curated vertical demos for EventFlow, CampusHub, and SignageOS. |
| **API for Social Media** | `POST /api/v1/publish` | **Mock Add-On** (`/v1/publishing/posts` compat) | White-label composer & scheduler dispatching across 13 networks with `Idempotency-Key` support, per-network post IDs, and estimated reach. |
| **Brand Listening** | `GET /api/v1/listening` | **Mock Add-On** (`/v1/search/posts` compat) | Share-of-voice benchmarking, 7-day sentiment trendlines, trending keywords, top mentions, and AI executive briefs (optional Gemini/OpenAI live key toggle). |

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. All cURL, JavaScript, and Python snippets in the Live API Inspector automatically point to the active host (`window.location.origin` in the browser, or `https://sociallayer-juicer-sandbox.vercel.app`).
