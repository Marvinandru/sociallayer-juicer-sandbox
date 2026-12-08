export type PresetId =
  | "juicer"
  | "eventflow"
  | "campushub"
  | "signageos"
  | "custom";

export type SocialNetwork =
  | "instagram"
  | "tiktok"
  | "linkedin"
  | "youtube"
  | "facebook"
  | "x"
  | "bluesky";

export type PublishNetworkId =
  | "instagram"
  | "tiktok"
  | "linkedin"
  | "x"
  | "youtube_shorts"
  | "facebook"
  | "threads"
  | "pinterest"
  | "bluesky"
  | "mastodon"
  | "reddit"
  | "snapchat"
  | "google_business";

export interface BrandTheme {
  id: PresetId;
  name: string;
  tagline: string;
  verticalLabel: string;
  tenantId: string;
  domain: string;
  initials: string;
  primaryHex: string;
  accentHex: string;
  isDark: boolean;
  sampleAccountHandle: string;
  sampleAccountName: string;
  defaultBrand: string;
  defaultCompetitor: string;
  defaultPublishContent: string;
  publishTemplates: { label: string; content: string }[];
}

export interface SocialPost {
  id: string;
  network: SocialNetwork;
  external_id: string;
  author: {
    name: string;
    handle: string;
    avatar_url: string;
    verified: boolean;
    followers: number;
  };
  media: {
    type: "image" | "video" | "carousel";
    thumbnail_url: string;
    aspect_ratio: string;
    duration_sec?: number;
  };
  caption: string;
  hashtags: string[];
  engagement: {
    likes: number;
    comments: number;
    shares: number;
    views?: number;
    engagement_rate: number;
  };
  sentiment: {
    label: "positive" | "neutral" | "negative";
    score: number;
  };
  published_at: string;
  permalink: string;
}

export interface FeedResponse {
  status: "ok";
  meta: {
    tenant_id: string;
    white_label_brand: string;
    data_source: "juicer_live_api" | "juicer_v1_data_api" | "vertical_mock";
    upstream_url?: string;
    juicer_feed_slug?: string;
    network_filter: string;
    returned: number;
    total_available: number;
    aggregated_profiles: {
      network: SocialNetwork;
      handle: string;
      followers: number;
      status: "connected";
    }[];
  };
  data: SocialPost[];
}

export interface PublishRequestPayload {
  content: string;
  networks: PublishNetworkId[];
  scheduled_at: string | null;
  media_url?: string;
  tenant_id?: string;
}

export interface PublishNetworkResult {
  network: PublishNetworkId;
  display_name: string;
  status: "published" | "scheduled";
  post_id: string;
  post_url: string;
  estimated_reach: number;
  published_at: string;
  latency_ms: number;
}

export interface PublishResponse {
  status: "ok";
  mode: "mock_addon_preview";
  juicer_v1_compat: "/v1/publishing/posts";
  idempotency_key: string;
  job_id: string;
  tenant_id: string;
  dispatch_mode: "immediate" | "scheduled";
  scheduled_at: string | null;
  created_at: string;
  summary: {
    requested_networks: number;
    succeeded: number;
    failed: number;
    estimated_total_reach: number;
    character_count: number;
    media_attached: boolean;
  };
  results: PublishNetworkResult[];
}

export interface SentimentTrendPoint {
  date: string;
  brand_positive_pct: number;
  competitor_positive_pct: number;
  brand_mentions: number;
  competitor_mentions: number;
}

export interface TrendingKeyword {
  keyword: string;
  volume: number;
  sentiment: "positive" | "neutral" | "negative";
  growth_pct: number;
}

export interface ListeningMention {
  id: string;
  network: SocialNetwork | "x";
  author_handle: string;
  author_followers: number;
  excerpt: string;
  sentiment: "positive" | "neutral" | "negative";
  engagement: number;
  timestamp: string;
}

export interface ListeningResponse {
  status: "ok";
  mode: "mock_addon_preview";
  juicer_v1_compat: "/v1/search/posts";
  tenant_id: string;
  timeframe: string;
  brand: string;
  competitor: string;
  share_of_voice: {
    brand_pct: number;
    competitor_pct: number;
    others_pct: number;
    brand_mentions: number;
    competitor_mentions: number;
    growth_delta_pct: number;
  };
  sentiment_breakdown: {
    brand: {
      positive: number;
      neutral: number;
      negative: number;
      net_sentiment_score: number;
    };
    competitor: {
      positive: number;
      neutral: number;
      negative: number;
      net_sentiment_score: number;
    };
  };
  sentiment_trend: SentimentTrendPoint[];
  trending_keywords: TrendingKeyword[];
  top_mentions: ListeningMention[];
  executive_summary: {
    source: "deterministic_engine" | "live_llm";
    model: string;
    headline: string;
    summary: string;
    strategic_recommendations: string[];
  };
}

export interface JuicerSandboxStatus {
  status: "connected" | "fallback";
  upstream: "https://api.juicer.io/v1";
  api_key: string;
  api_key_masked: string;
  email_confirmation_required: boolean;
  api_plan: string;
  credits: {
    balance: number;
    allowance_total: number;
    sandbox: boolean;
  };
  platforms_count: number;
  platforms_preview: string[];
}

export interface ApiInspectorSnapshot {
  method: "GET" | "POST";
  endpoint: string;
  queryString?: string;
  requestBody?: unknown;
  statusCode: number;
  statusText: string;
  latencyMs: number;
  headers: Record<string, string>;
  responseBody: unknown;
  timestamp: string;
}
