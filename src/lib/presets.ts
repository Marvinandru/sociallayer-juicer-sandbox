import { BrandTheme, PresetId, PublishNetworkId } from "@/types/sociallayer";

export const BRAND_PRESETS: Record<Exclude<PresetId, "custom">, BrandTheme> = {
  juicer: {
    id: "juicer",
    name: "Juicer Native",
    tagline: "Official Juicer.io API & Unified Social Layer",
    verticalLabel: "Live Juicer.io/api Feed",
    tenantId: "tenant_juicer_official",
    domain: "app.juicer.io",
    initials: "JR",
    primaryHex: "#F05B4A",
    accentHex: "#1B2A3D",
    isDark: false,
    sampleAccountHandle: "@juicerio",
    sampleAccountName: "Juicer Official",
    defaultBrand: "Juicer.io",
    defaultCompetitor: "Walls.io",
    defaultPublishContent:
      "One unified social layer for B2B platforms: aggregate 15+ social networks via Juicer API, publish across 13 channels, and unlock Brand Listening — under your own brand. #JuicerAPI #WhiteLabel",
    publishTemplates: [
      {
        label: "Unified API Pitch",
        content:
          "One unified social layer for B2B platforms: aggregate 15+ social networks via Juicer API, publish across 13 channels, and unlock Brand Listening — under your own brand. #JuicerAPI #WhiteLabel",
      },
      {
        label: "Sandbox Launch",
        content:
          "Developers can now mint a free Juicer Sandbox API key (`jcr_...`) in 1 second via POST /v1/authorize with 30 instant credits. Zero credit card required.",
      },
      {
        label: "Partner Scale",
        content:
          "Why build 13 fragile OAuth integrations when 1 white-label contract gives your users social walls, cross-posting, and competitive intelligence in 14 days?",
      },
    ],
  },
  eventflow: {
    id: "eventflow",
    name: "EventFlow",
    tagline: "Live Event & Conference Experience OS",
    verticalLabel: "Event Management Platform",
    tenantId: "tenant_eventflow",
    domain: "app.eventflow.io",
    initials: "EF",
    primaryHex: "#4F46E5",
    accentHex: "#EC4899",
    isDark: false,
    sampleAccountHandle: "@saasconf_global",
    sampleAccountName: "SaaS Conf 2026",
    defaultBrand: "SaaS Conf",
    defaultCompetitor: "TechSummit",
    defaultPublishContent:
      "Doors just opened at Main Stage A! Join 4,200+ product & GTM leaders live or stream the keynote right inside your EventFlow agenda. #SaaSConf2026 #ProductLed",
    publishTemplates: [
      {
        label: "Keynote Live",
        content:
          "Doors just opened at Main Stage A! Join 4,200+ product & GTM leaders live or stream the keynote right inside your EventFlow agenda. #SaaSConf2026 #ProductLed",
      },
      {
        label: "Speaker Clip",
        content:
          "\"Stop building 13 API integrations when your customers just want one seamless social layer.\" — Standing ovation in Hall B! Replay drops in 10 mins.",
      },
      {
        label: "Sponsor Shoutout",
        content:
          "Huge thanks to our Platinum Partners powering today's VIP Networking Lounge. Stop by Booth #12 for live demos & espresso!",
      },
    ],
  },
  campushub: {
    id: "campushub",
    name: "CampusHub",
    tagline: "Higher-Ed Web & Alumni Engagement CMS",
    verticalLabel: "School & University Builder",
    tenantId: "tenant_campushub",
    domain: "cms.campushub.edu",
    initials: "CH",
    primaryHex: "#1E3A8A",
    accentHex: "#D97706",
    isDark: false,
    sampleAccountHandle: "@state_univ",
    sampleAccountName: "State University",
    defaultBrand: "State University",
    defaultCompetitor: "Rival College",
    defaultPublishContent:
      "Congratulations to our Robotics & AI Lab seniors for winning the National Collegiate Innovation Prize! Read their story and tour the new engineering wing.",
    publishTemplates: [
      {
        label: "Campus Spotlight",
        content:
          "Congratulations to our Robotics & AI Lab seniors for winning the National Collegiate Innovation Prize! Read their story and tour the new engineering wing.",
      },
      {
        label: "Admissions Deadline",
        content:
          "Fall Early Action applications close this Friday at 11:59 PM! Join our live student ambassador Q&A tonight across Instagram, TikTok & LinkedIn.",
      },
      {
        label: "Homecoming Week",
        content:
          "Gold & Navy spirit is taking over the Quad! Tag #StateHomecoming to get featured on the CampusHub Alumni Wall and stadium jumbotron.",
      },
    ],
  },
  signageos: {
    id: "signageos",
    name: "SignageOS",
    tagline: "Cloud Digital Signage & DOOH Fleet Network",
    verticalLabel: "Digital Signage Cloud",
    tenantId: "tenant_signageos",
    domain: "cloud.signageos.net",
    initials: "SO",
    primaryHex: "#10B981",
    accentHex: "#34D399",
    isDark: true,
    sampleAccountHandle: "@metro_flagship",
    sampleAccountName: "Metro Flagship Displays",
    defaultBrand: "Metro Retail",
    defaultCompetitor: "Urban Outlets",
    defaultPublishContent:
      "Now playing across 1,400+ flagship lobby & retail screens: our Spring Zero-Carbon Capsule drop is live in-store and online. Scan the screen QR to unlock early access.",
    publishTemplates: [
      {
        label: "Retail Drop",
        content:
          "Now playing across 1,400+ flagship lobby & retail screens: our Spring Zero-Carbon Capsule drop is live in-store and online. Scan the screen QR to unlock early access.",
      },
      {
        label: "Lobby Welcome",
        content:
          "Good morning HQ & visiting partners! Today's real-time community highlights are streaming live in 4K across Floors 1–14.",
      },
      {
        label: "Flash Promo",
        content:
          "Happy Hour starts in 15 minutes at all Downtown kiosks — tag your latte art with #MetroRoast to appear on our storefront windows!",
      },
    ],
  },
};

export interface PublishNetworkMeta {
  id: PublishNetworkId;
  name: string;
  shortName: string;
  charLimit: number;
  baseReach: number;
  color: string;
  category: "core" | "social" | "community";
}

export const PUBLISH_NETWORKS: PublishNetworkMeta[] = [
  { id: "instagram", name: "Instagram", shortName: "IG", charLimit: 2200, baseReach: 14800, color: "#E1306C", category: "core" },
  { id: "tiktok", name: "TikTok", shortName: "TT", charLimit: 2200, baseReach: 26400, color: "#00F2EA", category: "core" },
  { id: "linkedin", name: "LinkedIn", shortName: "LI", charLimit: 3000, baseReach: 11200, color: "#0A66C2", category: "core" },
  { id: "x", name: "X (Twitter)", shortName: "X", charLimit: 280, baseReach: 9400, color: "#1DA1F2", category: "core" },
  { id: "youtube_shorts", name: "YouTube Shorts", shortName: "YT", charLimit: 5000, baseReach: 18900, color: "#FF0000", category: "core" },
  { id: "facebook", name: "Facebook", shortName: "FB", charLimit: 63206, baseReach: 12100, color: "#1877F2", category: "social" },
  { id: "threads", name: "Threads", shortName: "TH", charLimit: 500, baseReach: 7300, color: "#101010", category: "social" },
  { id: "pinterest", name: "Pinterest", shortName: "PI", charLimit: 500, baseReach: 8600, color: "#E60023", category: "social" },
  { id: "bluesky", name: "Bluesky", shortName: "BS", charLimit: 300, baseReach: 5100, color: "#0085FF", category: "social" },
  { id: "mastodon", name: "Mastodon", shortName: "MD", charLimit: 500, baseReach: 3400, color: "#6364FF", category: "community" },
  { id: "reddit", name: "Reddit", shortName: "RD", charLimit: 40000, baseReach: 15700, color: "#FF4500", category: "community" },
  { id: "snapchat", name: "Snapchat", shortName: "SC", charLimit: 250, baseReach: 9800, color: "#FFFC00", category: "social" },
  { id: "google_business", name: "Google Business", shortName: "GB", charLimit: 1500, baseReach: 6900, color: "#4285F4", category: "community" },
];

export const MEDIA_PRESETS = [
  {
    id: "keynote",
    label: "Keynote Stage",
    url: "https://sociallayer-juicer-sandbox.vercel.app/media/keynote-stage.jpg",
  },
  {
    id: "campus",
    label: "Campus Quad",
    url: "https://sociallayer-juicer-sandbox.vercel.app/media/campus-lab.jpg",
  },
  {
    id: "signage",
    label: "Flagship Screen",
    url: "https://sociallayer-juicer-sandbox.vercel.app/media/flagship-dooh.mp4",
  },
  {
    id: "product",
    label: "Juicer API Launch",
    url: "https://sociallayer-juicer-sandbox.vercel.app/media/juicer-unified-api.png",
  },
];

export const LISTENING_BENCHMARK_PRESETS = [
  {
    label: "Juicer.io vs. Walls.io",
    vertical: "Social API",
    brand: "Juicer.io",
    competitor: "Walls.io",
  },
  {
    label: "SaaS Conf vs. TechSummit",
    vertical: "Events",
    brand: "SaaS Conf",
    competitor: "TechSummit",
  },
  {
    label: "State University vs. Rival College",
    vertical: "Higher Ed",
    brand: "State University",
    competitor: "Rival College",
  },
  {
    label: "Metro Retail vs. Urban Outlets",
    vertical: "Digital Signage",
    brand: "Metro Retail",
    competitor: "Urban Outlets",
  },
];
