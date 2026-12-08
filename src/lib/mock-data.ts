import {
  ListeningResponse,
  SocialNetwork,
  SocialPost,
} from "@/types/sociallayer";
import { createAvatarDataUri, createMediaThumbnailDataUri } from "./svg-artwork";

const BASE_POSTS_BY_TENANT: Record<string, SocialPost[]> = {
  tenant_eventflow: [
    {
      id: "post_ef_01",
      network: "instagram",
      external_id: "ig_3498210482",
      author: {
        name: "SaaS Conf Official",
        handle: "@saasconf_global",
        avatar_url: createAvatarDataUri("SC", "#4F46E5", "#7C3AED"),
        verified: true,
        followers: 48200,
      },
      media: {
        type: "carousel",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Main Stage Keynote",
          subtitle: "4,200+ Founders & GTM Leaders in San Francisco",
          badge: "INSTAGRAM CAROUSEL",
          c1: "#312E81",
          c2: "#4F46E5",
          accent: "#EC4899",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "Packed house in Hall A for the Opening Keynote! Live speaker moments are streaming straight onto the EventFlow agenda wall all day. #SaaSConf2026 #EventFlow",
      hashtags: ["#SaaSConf2026", "#EventFlow", "#GTM"],
      engagement: { likes: 1842, comments: 96, shares: 214, engagement_rate: 4.46 },
      sentiment: { label: "positive", score: 0.94 },
      published_at: "2026-12-08T16:45:00Z",
      permalink: "https://instagram.com/p/saasconf-keynote",
    },
    {
      id: "post_ef_02",
      network: "tiktok",
      external_id: "tt_7492019381",
      author: {
        name: "Maya Lin • Tech Creator",
        handle: "@mayabuilds",
        avatar_url: createAvatarDataUri("ML", "#EC4899", "#F43F5E"),
        verified: true,
        followers: 132000,
      },
      media: {
        type: "video",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "60s Expo Floor Tour",
          subtitle: "Inside the AI Product Pavilion + Live Swag Drops",
          badge: "TIKTOK • 0:58",
          c1: "#0F172A",
          c2: "#312E81",
          accent: "#06B6D4",
          isVideo: true,
        }),
        aspect_ratio: "9:16",
        duration_sec: 58,
      },
      caption:
        "POV: Walking into Day 1 of SaaS Conf and seeing attendee TikToks live on the 40ft lobby screen powered by EventFlow! #TechTok #SaaSConf2026",
      hashtags: ["#TechTok", "#SaaSConf2026"],
      engagement: {
        likes: 9410,
        comments: 312,
        shares: 845,
        views: 118400,
        engagement_rate: 8.92,
      },
      sentiment: { label: "positive", score: 0.96 },
      published_at: "2026-12-08T15:20:00Z",
      permalink: "https://tiktok.com/@mayabuilds/video/7492019381",
    },
    {
      id: "post_ef_03",
      network: "linkedin",
      external_id: "li_9920184712",
      author: {
        name: "David Morales",
        handle: "in/dmorales-vp",
        avatar_url: createAvatarDataUri("DM", "#0A66C2", "#1D4ED8"),
        verified: true,
        followers: 24900,
      },
      media: {
        type: "image",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "PLG + Enterprise Panel",
          subtitle: "Why White-Label Ecosystem Integrations Win in 2027",
          badge: "LINKEDIN POST",
          c1: "#1E293B",
          c2: "#0F172A",
          accent: "#38BDF8",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "Key takeaway from the CRO roundtable: platforms that embed social aggregation & publishing natively keep users 3.1x longer than linking out to third-party tabs.",
      hashtags: ["#B2BSaaS", "#ProductStrategy", "#APIFirst"],
      engagement: { likes: 628, comments: 54, shares: 119, engagement_rate: 3.21 },
      sentiment: { label: "positive", score: 0.89 },
      published_at: "2026-12-08T14:10:00Z",
      permalink: "https://linkedin.com/feed/update/urn:li:activity:9920184712",
    },
    {
      id: "post_ef_04",
      network: "youtube",
      external_id: "yt_dQw92Kx41",
      author: {
        name: "EventFlow Studio",
        handle: "@EventFlowTV",
        avatar_url: createAvatarDataUri("EF", "#DC2626", "#991B1B"),
        verified: true,
        followers: 61500,
      },
      media: {
        type: "video",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Fireside: Scaling Developer GTM",
          subtitle: "Full 18-min HD Replay • Session Track 2",
          badge: "YOUTUBE • 18:24",
          c1: "#450A0A",
          c2: "#1E1B4B",
          accent: "#EF4444",
          isVideo: true,
        }),
        aspect_ratio: "16:9",
        duration_sec: 1104,
      },
      caption:
        "Missed the Track 2 Fireside Chat? Watch the full recording now, synced directly into the EventFlow mobile attendee hub.",
      hashtags: ["#FoundingSales", "#DeveloperGTM"],
      engagement: {
        likes: 1290,
        comments: 83,
        shares: 174,
        views: 27800,
        engagement_rate: 5.56,
      },
      sentiment: { label: "positive", score: 0.91 },
      published_at: "2026-12-08T12:30:00Z",
      permalink: "https://youtube.com/watch?v=dQw92Kx41",
    },
    {
      id: "post_ef_05",
      network: "instagram",
      external_id: "ig_3498119204",
      author: {
        name: "Booth 14 • CloudPulse",
        handle: "@cloudpulse_hq",
        avatar_url: createAvatarDataUri("CP", "#6366F1", "#4338CA"),
        verified: false,
        followers: 12400,
      },
      media: {
        type: "image",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Sponsor Lounge Espresso Bar",
          subtitle: "Live Demos & Architecture Reviews at Booth #14",
          badge: "INSTAGRAM PHOTO",
          c1: "#3730A3",
          c2: "#1E1B4B",
          accent: "#F59E0B",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "Refueling between sessions! Swing by Booth #14 before 4 PM — every badge scan enters our acoustic studio headphones giveaway.",
      hashtags: ["#SaaSConf2026", "#SponsorSpotlight"],
      engagement: { likes: 412, comments: 29, shares: 31, engagement_rate: 3.81 },
      sentiment: { label: "neutral", score: 0.68 },
      published_at: "2026-12-08T11:15:00Z",
      permalink: "https://instagram.com/p/cloudpulse-booth14",
    },
    {
      id: "post_ef_06",
      network: "linkedin",
      external_id: "li_9920172301",
      author: {
        name: "Priya Nair",
        handle: "in/priyanair-events",
        avatar_url: createAvatarDataUri("PN", "#059669", "#0D9488"),
        verified: true,
        followers: 19300,
      },
      media: {
        type: "image",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Networking Mixer Schedule",
          subtitle: "VIP Rooftop Reception Starts at 6:30 PM PST",
          badge: "LINKEDIN UPDATE",
          c1: "#134E4A",
          c2: "#1E293B",
          accent: "#10B981",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "Heads up attendees — badge pickup lines were slightly long at 9 AM, so we opened two express lanes in Lobby West. Rooftop mixer kicks off at 6:30 PM!",
      hashtags: ["#EventOps", "#SaaSConf2026"],
      engagement: { likes: 348, comments: 41, shares: 28, engagement_rate: 2.16 },
      sentiment: { label: "neutral", score: 0.61 },
      published_at: "2026-12-08T09:50:00Z",
      permalink: "https://linkedin.com/feed/update/urn:li:activity:9920172301",
    },
    {
      id: "post_ef_07",
      network: "tiktok",
      external_id: "tt_7492001122",
      author: {
        name: "Alex Rivera",
        handle: "@alexshipscode",
        avatar_url: createAvatarDataUri("AR", "#8B5CF6", "#6D28D9"),
        verified: false,
        followers: 54200,
      },
      media: {
        type: "video",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Live API Hackathon Demo",
          subtitle: "Built a White-Label Social Wall in 12 Minutes",
          badge: "TIKTOK • 0:42",
          c1: "#2E1065",
          c2: "#0F172A",
          accent: "#A855F7",
          isVideo: true,
        }),
        aspect_ratio: "9:16",
        duration_sec: 42,
      },
      caption:
        "One GET endpoint, zero OAuth headaches. Watching teams ship native social feeds during the EventFlow hackathon was wild. #BuildInPublic #APIs",
      hashtags: ["#BuildInPublic", "#APIs"],
      engagement: {
        likes: 3890,
        comments: 147,
        shares: 402,
        views: 49200,
        engagement_rate: 9.02,
      },
      sentiment: { label: "positive", score: 0.95 },
      published_at: "2026-12-08T08:40:00Z",
      permalink: "https://tiktok.com/@alexshipscode/video/7492001122",
    },
    {
      id: "post_ef_08",
      network: "youtube",
      external_id: "yt_91LmP882q",
      author: {
        name: "SaaS Weekly",
        handle: "@SaaSWeeklyPod",
        avatar_url: createAvatarDataUri("SW", "#EA580C", "#DC2626"),
        verified: true,
        followers: 88900,
      },
      media: {
        type: "video",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Backstage Founder Interviews",
          subtitle: "5 GTM Lessons from This Year's Keynote Speakers",
          badge: "YOUTUBE • 11:08",
          c1: "#1E293B",
          c2: "#7C2D12",
          accent: "#F97316",
          isVideo: true,
        }),
        aspect_ratio: "16:9",
        duration_sec: 668,
      },
      caption:
        "We set up mics backstage at SaaS Conf to ask 5 CROs what changed in enterprise software buying this year. Watch the highlight reel!",
      hashtags: ["#EnterpriseSales", "#SaaSConf2026"],
      engagement: {
        likes: 2150,
        comments: 129,
        shares: 310,
        views: 41600,
        engagement_rate: 6.22,
      },
      sentiment: { label: "positive", score: 0.92 },
      published_at: "2026-12-07T22:15:00Z",
      permalink: "https://youtube.com/watch?v=91LmP882q",
    },
    {
      id: "post_ef_09",
      network: "instagram",
      external_id: "ig_3498001928",
      author: {
        name: "DesignOps Guild",
        handle: "@designopsguild",
        avatar_url: createAvatarDataUri("DG", "#DB2777", "#9333EA"),
        verified: false,
        followers: 31800,
      },
      media: {
        type: "image",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Workshop: Embedded UX",
          subtitle: "Designing Native Social Feeds Without Iframe Clutter",
          badge: "INSTAGRAM",
          c1: "#500724",
          c2: "#3B0764",
          accent: "#F472B6",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "Standing-room-only workshop on white-label design systems! Clean JSON + CSS tokens > clunky legacy embeds every single time.",
      hashtags: ["#DesignSystems", "#ProductDesign"],
      engagement: { likes: 918, comments: 44, shares: 92, engagement_rate: 3.31 },
      sentiment: { label: "positive", score: 0.9 },
      published_at: "2026-12-07T19:05:00Z",
      permalink: "https://instagram.com/p/designops-workshop",
    },
    {
      id: "post_ef_10",
      network: "linkedin",
      external_id: "li_9920110044",
      author: {
        name: "Jordan Vance",
        handle: "in/jordanvance-gtm",
        avatar_url: createAvatarDataUri("JV", "#0284C7", "#1E40AF"),
        verified: false,
        followers: 14100,
      },
      media: {
        type: "image",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Day 1 Wrap & Day 2 Agenda",
          subtitle: "All 14 Breakout Tracks Synced Live",
          badge: "LINKEDIN",
          c1: "#0C4A6E",
          c2: "#1E1B4B",
          accent: "#38BDF8",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "One minor complaint: the espresso bar line by Track 3 was 15 mins deep! Otherwise, Day 1 logistics and live social walls were seamless.",
      hashtags: ["#ConferenceLife", "#SaaSConf2026"],
      engagement: { likes: 204, comments: 19, shares: 14, engagement_rate: 1.68 },
      sentiment: { label: "negative", score: 0.34 },
      published_at: "2026-12-07T17:40:00Z",
      permalink: "https://linkedin.com/feed/update/urn:li:activity:9920110044",
    },
  ],

  tenant_campushub: [
    {
      id: "post_ch_01",
      network: "instagram",
      external_id: "ig_5512903841",
      author: {
        name: "State University",
        handle: "@state_univ",
        avatar_url: createAvatarDataUri("SU", "#1E3A8A", "#1D4ED8"),
        verified: true,
        followers: 142000,
      },
      media: {
        type: "carousel",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Robotics Lab National Win",
          subtitle: "College of Engineering Takes 1st Place in Autonomous Rover",
          badge: "INSTAGRAM CAROUSEL",
          c1: "#172554",
          c2: "#1E3A8A",
          accent: "#F59E0B",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "Gold & Navy pride! Our Robotics & AI Lab seniors brought home the National Collegiate Innovation Prize! Featured live on the CampusHub Admissions Portal.",
      hashtags: ["#StateUniv", "#EngineeringExcellence", "#CampusHub"],
      engagement: { likes: 4820, comments: 214, shares: 530, engagement_rate: 3.92 },
      sentiment: { label: "positive", score: 0.97 },
      published_at: "2026-12-08T16:10:00Z",
      permalink: "https://instagram.com/p/state-robotics-win",
    },
    {
      id: "post_ch_02",
      network: "tiktok",
      external_id: "tt_8841203911",
      author: {
        name: "State Student Life",
        handle: "@statecampuslife",
        avatar_url: createAvatarDataUri("SL", "#D97706", "#B45309"),
        verified: true,
        followers: 86500,
      },
      media: {
        type: "video",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "A Day in the New Science Quad",
          subtitle: "Touring the 24/7 Makerspace & Rooftop Greenhouse",
          badge: "TIKTOK • 0:49",
          c1: "#1E3A8A",
          c2: "#0F172A",
          accent: "#FBBF24",
          isVideo: true,
        }),
        aspect_ratio: "9:16",
        duration_sec: 49,
      },
      caption:
        "Prospective students asking what finals week feels like on campus — cozy study nooks, free midnight pancakes, and zero gatekeeping! #CollegeLife #StateUniv",
      hashtags: ["#CollegeLife", "#StateUniv"],
      engagement: {
        likes: 12300,
        comments: 428,
        shares: 1120,
        views: 164000,
        engagement_rate: 8.44,
      },
      sentiment: { label: "positive", score: 0.95 },
      published_at: "2026-12-08T14:55:00Z",
      permalink: "https://tiktok.com/@statecampuslife/video/8841203911",
    },
    {
      id: "post_ch_03",
      network: "linkedin",
      external_id: "li_7712903110",
      author: {
        name: "State Alumni Network",
        handle: "school/state-university-alumni",
        avatar_url: createAvatarDataUri("SA", "#1E40AF", "#0F172A"),
        verified: true,
        followers: 318000,
      },
      media: {
        type: "image",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Class of '18 Startup Exit",
          subtitle: "Alumni Founders Donate $2.5M to CleanTech Scholarship Fund",
          badge: "LINKEDIN ALUMNI",
          c1: "#0F172A",
          c2: "#1E3A8A",
          accent: "#F59E0B",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "From Capstone project in Hall C to a $2.5M endowment for first-gen STEM scholars. Read the full alumni spotlight on the State University website.",
      hashtags: ["#AlumniImpact", "#HigherEd", "#FirstGenSTEM"],
      engagement: { likes: 2140, comments: 165, shares: 312, engagement_rate: 0.82 },
      sentiment: { label: "positive", score: 0.96 },
      published_at: "2026-12-08T13:20:00Z",
      permalink: "https://linkedin.com/feed/update/urn:li:activity:7712903110",
    },
    {
      id: "post_ch_04",
      network: "youtube",
      external_id: "yt_StateTour26",
      author: {
        name: "State Admissions TV",
        handle: "@StateAdmissions",
        avatar_url: createAvatarDataUri("AT", "#B91C1C", "#1E3A8A"),
        verified: true,
        followers: 44100,
      },
      media: {
        type: "video",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Virtual Campus Tour 2027",
          subtitle: "Student Ambassadors Walk Through Honors Housing & Labs",
          badge: "YOUTUBE • 08:42",
          c1: "#172554",
          c2: "#312E81",
          accent: "#F59E0B",
          isVideo: true,
        }),
        aspect_ratio: "16:9",
        duration_sec: 522,
      },
      caption:
        "Can't make it to campus this semester? Join Maya & Liam for an unfiltered 8-minute tour of dorms, dining halls, and research labs.",
      hashtags: ["#CampusTour", "#FutureClass"],
      engagement: {
        likes: 1580,
        comments: 112,
        shares: 245,
        views: 39400,
        engagement_rate: 4.91,
      },
      sentiment: { label: "positive", score: 0.93 },
      published_at: "2026-12-08T11:00:00Z",
      permalink: "https://youtube.com/watch?v=StateTour26",
    },
    {
      id: "post_ch_05",
      network: "instagram",
      external_id: "ig_5512844102",
      author: {
        name: "State Athletics",
        handle: "@state_athletics",
        avatar_url: createAvatarDataUri("ST", "#D97706", "#1E3A8A"),
        verified: true,
        followers: 95400,
      },
      media: {
        type: "image",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Varsity Basketball Tip-Off",
          subtitle: "Sold-Out Arena Tonight at 7:00 PM vs. Rival College",
          badge: "INSTAGRAM",
          c1: "#1E3A8A",
          c2: "#451A03",
          accent: "#FBBF24",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "White-out night in the Pavilion! Student section doors open at 5:45 PM. Tag #GoldOut to hit the jumbotron feed.",
      hashtags: ["#GoldOut", "#GoState"],
      engagement: { likes: 3410, comments: 140, shares: 290, engagement_rate: 4.02 },
      sentiment: { label: "positive", score: 0.91 },
      published_at: "2026-12-08T10:15:00Z",
      permalink: "https://instagram.com/p/state-basketball-tipoff",
    },
    {
      id: "post_ch_06",
      network: "linkedin",
      external_id: "li_7712801944",
      author: {
        name: "Dr. Elena Brooks",
        handle: "in/elenabrooks-dean",
        avatar_url: createAvatarDataUri("EB", "#1E3A8A", "#0369A1"),
        verified: true,
        followers: 16200,
      },
      media: {
        type: "image",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Fall Research Symposium",
          subtitle: "120+ Undergraduate Posters Now Archived Online",
          badge: "LINKEDIN",
          c1: "#0F172A",
          c2: "#1E40AF",
          accent: "#60A5FA",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "Parking near the Main Auditorium was tight for guests, and we'll expand shuttle loops next spring — huge applause to all 120 student presenters!",
      hashtags: ["#UndergradResearch", "#HigherEdLeadership"],
      engagement: { likes: 410, comments: 28, shares: 44, engagement_rate: 2.97 },
      sentiment: { label: "neutral", score: 0.64 },
      published_at: "2026-12-07T20:30:00Z",
      permalink: "https://linkedin.com/feed/update/urn:li:activity:7712801944",
    },
    {
      id: "post_ch_07",
      network: "tiktok",
      external_id: "tt_8841100291",
      author: {
        name: "Campus Dining Crew",
        handle: "@statedining",
        avatar_url: createAvatarDataUri("CD", "#059669", "#1E3A8A"),
        verified: false,
        followers: 28400,
      },
      media: {
        type: "video",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Secret Menu Matcha Latte",
          subtitle: "Available All Finals Week at Commons Cafe",
          badge: "TIKTOK • 0:24",
          c1: "#064E3B",
          c2: "#1E3A8A",
          accent: "#34D399",
          isVideo: true,
        }),
        aspect_ratio: "9:16",
        duration_sec: 24,
      },
      caption:
        "Barista Sam drops the oat-brown-sugar matcha recipe keeping half the library alive this week. #CampusEats #FinalsWeek",
      hashtags: ["#CampusEats", "#FinalsWeek"],
      engagement: {
        likes: 5120,
        comments: 194,
        shares: 610,
        views: 74200,
        engagement_rate: 7.98,
      },
      sentiment: { label: "positive", score: 0.93 },
      published_at: "2026-12-07T18:05:00Z",
      permalink: "https://tiktok.com/@statedining/video/8841100291",
    },
    {
      id: "post_ch_08",
      network: "youtube",
      external_id: "yt_GradChoir26",
      author: {
        name: "State Conservatory",
        handle: "@StateMusic",
        avatar_url: createAvatarDataUri("SM", "#7C3AED", "#1E3A8A"),
        verified: false,
        followers: 19800,
      },
      media: {
        type: "video",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Winter Concert Highlights",
          subtitle: "Chamber Orchestra & Jazz Ensemble Live at Recital Hall",
          badge: "YOUTUBE • 05:19",
          c1: "#1E1B4B",
          c2: "#172554",
          accent: "#F59E0B",
          isVideo: true,
        }),
        aspect_ratio: "16:9",
        duration_sec: 319,
      },
      caption:
        "Relive last night's standing ovation from the Winter Concert! Automatically synced to the Arts Department page via CampusHub.",
      hashtags: ["#CampusArts", "#StateConservatory"],
      engagement: {
        likes: 760,
        comments: 47,
        shares: 98,
        views: 15900,
        engagement_rate: 5.69,
      },
      sentiment: { label: "positive", score: 0.94 },
      published_at: "2026-12-07T15:25:00Z",
      permalink: "https://youtube.com/watch?v=GradChoir26",
    },
  ],

  tenant_signageos: [
    {
      id: "post_so_01",
      network: "instagram",
      external_id: "ig_9102938471",
      author: {
        name: "Metro Flagship",
        handle: "@metro_flagship",
        avatar_url: createAvatarDataUri("MF", "#10B981", "#047857"),
        verified: true,
        followers: 215000,
      },
      media: {
        type: "carousel",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "SoHo Window Interactive Wall",
          subtitle: "Real-Time Customer Looks Playing on 4K MicroLEDs",
          badge: "DOOH SCREEN • IG",
          c1: "#022C22",
          c2: "#0F172A",
          accent: "#10B981",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "Walk past our SoHo flagship and tag #MetroInTheWild — your post goes live on our 18-foot street-facing SignageOS display in under 15 seconds.",
      hashtags: ["#MetroInTheWild", "#RetailTech", "#SignageOS"],
      engagement: { likes: 6240, comments: 281, shares: 740, engagement_rate: 3.38 },
      sentiment: { label: "positive", score: 0.95 },
      published_at: "2026-12-08T16:30:00Z",
      permalink: "https://instagram.com/p/metro-soho-wall",
    },
    {
      id: "post_so_02",
      network: "tiktok",
      external_id: "tt_6610293845",
      author: {
        name: "Jules • Retail Design",
        handle: "@julesretail",
        avatar_url: createAvatarDataUri("JR", "#059669", "#0D9488"),
        verified: true,
        followers: 79400,
      },
      media: {
        type: "video",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "1,400 Screens Synced Live",
          subtitle: "Zero Manual Playlists — Powered by Unified Social Feed",
          badge: "TIKTOK • 0:36",
          c1: "#0B1120",
          c2: "#064E3B",
          accent: "#34D399",
          isVideo: true,
        }),
        aspect_ratio: "9:16",
        duration_sec: 36,
      },
      caption:
        "How Metro Retail keeps every airport kiosk and flagship lobby fresh without hiring 10 social managers. #DigitalSignage #DOOH #RetailOps",
      hashtags: ["#DigitalSignage", "#DOOH"],
      engagement: {
        likes: 8140,
        comments: 215,
        shares: 930,
        views: 109000,
        engagement_rate: 8.52,
      },
      sentiment: { label: "positive", score: 0.93 },
      published_at: "2026-12-08T14:40:00Z",
      permalink: "https://tiktok.com/@julesretail/video/6610293845",
    },
    {
      id: "post_so_03",
      network: "linkedin",
      external_id: "li_3301928475",
      author: {
        name: "SignageOS Enterprise",
        handle: "company/signageos-cloud",
        avatar_url: createAvatarDataUri("SO", "#10B981", "#065F46"),
        verified: true,
        followers: 42800,
      },
      media: {
        type: "image",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Q4 Fleet Telemetry Report",
          subtitle: "99.98% Uptime Across 48,000 Commercial Displays",
          badge: "LINKEDIN ENTERPRISE",
          c1: "#0F172A",
          c2: "#064E3B",
          accent: "#34D399",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "New native SocialLayer integration lets SignageOS fleet admins turn moderated UGC & executive LinkedIn updates into zero-touch lobby playlists.",
      hashtags: ["#SignageOS", "#EnterpriseAV", "#DOOH"],
      engagement: { likes: 540, comments: 38, shares: 94, engagement_rate: 1.57 },
      sentiment: { label: "positive", score: 0.9 },
      published_at: "2026-12-08T12:10:00Z",
      permalink: "https://linkedin.com/feed/update/urn:li:activity:3301928475",
    },
    {
      id: "post_so_04",
      network: "youtube",
      external_id: "yt_Signage4K",
      author: {
        name: "AV Integrators Daily",
        handle: "@AVIntegrators",
        avatar_url: createAvatarDataUri("AV", "#047857", "#111827"),
        verified: true,
        followers: 33900,
      },
      media: {
        type: "video",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Stadium Concourse Social Ticker",
          subtitle: "Low-Latency Fan Wall Architecture Walkthrough",
          badge: "YOUTUBE • 07:12",
          c1: "#090D16",
          c2: "#065F46",
          accent: "#10B981",
          isVideo: true,
        }),
        aspect_ratio: "16:9",
        duration_sec: 432,
      },
      caption:
        "Testing pre-moderated sentiment filtering before pushing fan posts onto 200+ concourse screens on game day.",
      hashtags: ["#ProAV", "#StadiumTech"],
      engagement: {
        likes: 980,
        comments: 62,
        shares: 135,
        views: 22400,
        engagement_rate: 5.25,
      },
      sentiment: { label: "positive", score: 0.91 },
      published_at: "2026-12-08T09:30:00Z",
      permalink: "https://youtube.com/watch?v=Signage4K",
    },
    {
      id: "post_so_05",
      network: "instagram",
      external_id: "ig_9102811220",
      author: {
        name: "Metro Roast Coffee",
        handle: "@metroroast",
        avatar_url: createAvatarDataUri("MR", "#0D9488", "#0F172A"),
        verified: false,
        followers: 41200,
      },
      media: {
        type: "image",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Digital Menu Board Sync",
          subtitle: "Auto-Updating Seasonal Drinks & Customer Reels",
          badge: "INSTAGRAM",
          c1: "#0F172A",
          c2: "#134E4A",
          accent: "#2DD4BF",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "Every time a guest tags our seasonal cold brew, our counter screens highlight the photo next to the order-ahead QR code!",
      hashtags: ["#CafeTech", "#MetroRoast"],
      engagement: { likes: 1120, comments: 51, shares: 88, engagement_rate: 3.05 },
      sentiment: { label: "positive", score: 0.88 },
      published_at: "2026-12-07T21:15:00Z",
      permalink: "https://instagram.com/p/metro-roast-menu",
    },
    {
      id: "post_so_06",
      network: "linkedin",
      external_id: "li_3301811029",
      author: {
        name: "Marcus Chen",
        handle: "in/marcuschen-dooh",
        avatar_url: createAvatarDataUri("MC", "#059669", "#1E293B"),
        verified: false,
        followers: 11700,
      },
      media: {
        type: "image",
        thumbnail_url: createMediaThumbnailDataUri({
          title: "Wi-Fi Fallback Cache Check",
          subtitle: "Offline Media Persistence on Edge Players",
          badge: "LINKEDIN",
          c1: "#111827",
          c2: "#064E3B",
          accent: "#6EE7B7",
        }),
        aspect_ratio: "16:10",
      },
      caption:
        "Heads up for legacy SoC players: older 2021 firmware needs the lightweight JSON feed limit=6 setting so animations stay at 60fps.",
      hashtags: ["#EdgeCompute", "#SignageOps"],
      engagement: { likes: 185, comments: 22, shares: 19, engagement_rate: 1.93 },
      sentiment: { label: "neutral", score: 0.59 },
      published_at: "2026-12-07T16:45:00Z",
      permalink: "https://linkedin.com/feed/update/urn:li:activity:3301811029",
    },
  ],
};

export function getPostsForTenant(
  tenantId: string,
  networkFilter: string = "all",
  limit: number = 10
): { posts: SocialPost[]; totalAvailable: number } {
  const pool =
    BASE_POSTS_BY_TENANT[tenantId] ?? BASE_POSTS_BY_TENANT["tenant_eventflow"];
  const normalizedFilter = networkFilter.toLowerCase();
  const filtered =
    normalizedFilter === "all"
      ? pool
      : pool.filter((p) => p.network === (normalizedFilter as SocialNetwork));

  return {
    posts: filtered.slice(0, Math.max(1, Math.min(25, limit))),
    totalAvailable: filtered.length,
  };
}

export function buildListeningDataset(params: {
  tenantId: string;
  brand: string;
  competitor: string;
}): ListeningResponse {
  const brand = params.brand.trim() || "SaaS Conf";
  const competitor = params.competitor.trim() || "TechSummit";

  // Deterministic hash so any custom brand/competitor combo yields realistic, stable numbers
  const seedStr = `${brand.toLowerCase()}::${competitor.toLowerCase()}`;
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (hash * 31 + seedStr.charCodeAt(i)) % 100000;
  }

  const brandPct = 42 + (hash % 18); // 42% - 59%
  const competitorPct = 24 + ((hash >> 3) % 14); // 24% - 37%
  const othersPct = Math.max(8, 100 - brandPct - competitorPct);

  const brandMentions = 3800 + (hash % 4900);
  const competitorMentions = Math.round(
    brandMentions * (competitorPct / brandPct)
  );

  const brandPos = 64 + (hash % 15);
  const brandNeg = 6 + ((hash >> 2) % 7);
  const brandNeu = 100 - brandPos - brandNeg;

  const compPos = 48 + ((hash >> 4) % 14);
  const compNeg = 14 + ((hash >> 1) % 11);
  const compNeu = 100 - compPos - compNeg;

  const dates = [
    "Dec 02",
    "Dec 03",
    "Dec 04",
    "Dec 05",
    "Dec 06",
    "Dec 07",
    "Dec 08",
  ];

  const sentiment_trend = dates.map((date, idx) => {
    const wave = ((hash + idx * 17) % 9) - 4;
    const compWave = ((hash + idx * 23) % 11) - 5;
    return {
      date,
      brand_positive_pct: Math.min(92, Math.max(48, brandPos + wave)),
      competitor_positive_pct: Math.min(82, Math.max(34, compPos + compWave)),
      brand_mentions: Math.round((brandMentions / 7) * (0.82 + idx * 0.06)),
      competitor_mentions: Math.round(
        (competitorMentions / 7) * (0.95 - idx * 0.02)
      ),
    };
  });

  const slug = brand.replace(/\s+/g, "");
  const compSlug = competitor.replace(/\s+/g, "");

  return {
    status: "ok",
    mode: "mock_addon_preview",
    juicer_v1_compat: "/v1/search/posts",
    tenant_id: params.tenantId,
    timeframe: "Last 30 Days",
    brand,
    competitor,
    share_of_voice: {
      brand_pct: brandPct,
      competitor_pct: competitorPct,
      others_pct: othersPct,
      brand_mentions: brandMentions,
      competitor_mentions: competitorMentions,
      growth_delta_pct: Number((14.2 + (hash % 18) * 0.7).toFixed(1)),
    },
    sentiment_breakdown: {
      brand: {
        positive: brandPos,
        neutral: brandNeu,
        negative: brandNeg,
        net_sentiment_score: brandPos - brandNeg,
      },
      competitor: {
        positive: compPos,
        neutral: compNeu,
        negative: compNeg,
        net_sentiment_score: compPos - compNeg,
      },
    },
    sentiment_trend,
    trending_keywords: [
      {
        keyword: `#${slug}2026`,
        volume: Math.round(brandMentions * 0.34),
        sentiment: "positive",
        growth_pct: 48,
      },
      {
        keyword: "live experience",
        volume: Math.round(brandMentions * 0.22),
        sentiment: "positive",
        growth_pct: 31,
      },
      {
        keyword: "white-label feed",
        volume: Math.round(brandMentions * 0.17),
        sentiment: "positive",
        growth_pct: 64,
      },
      {
        keyword: `${competitor} pricing`,
        volume: Math.round(competitorMentions * 0.21),
        sentiment: "negative",
        growth_pct: 19,
      },
      {
        keyword: "community wall",
        volume: Math.round(brandMentions * 0.14),
        sentiment: "neutral",
        growth_pct: 12,
      },
      {
        keyword: "mobile check-in",
        volume: Math.round(brandMentions * 0.11),
        sentiment: "positive",
        growth_pct: 27,
      },
    ],
    top_mentions: [
      {
        id: "mnt_01",
        network: "linkedin",
        author_handle: "@elena_product_vp",
        author_followers: 38400,
        excerpt: `Switched our team from ${competitor} to ${brand} this quarter — the native social wall & instant cross-posting lifted attendee engagement by 38%.`,
        sentiment: "positive",
        engagement: 612,
        timestamp: "2026-12-08T15:42:00Z",
      },
      {
        id: "mnt_02",
        network: "tiktok",
        author_handle: "@maya_builds_live",
        author_followers: 132000,
        excerpt: `${brand} energy is unmatched right now. Seeing real-time community reactions embedded right inside the app makes ${competitor} feel stuck in 2019.`,
        sentiment: "positive",
        engagement: 4290,
        timestamp: "2026-12-08T13:18:00Z",
      },
      {
        id: "mnt_03",
        network: "x",
        author_handle: "@marcus_revops",
        author_followers: 19100,
        excerpt: `Evaluating ${brand} vs ${competitor} for Q1 rollout. ${brand}'s sentiment velocity is +${brandPos - compPos} pts higher across LinkedIn & Instagram.`,
        sentiment: "neutral",
        engagement: 284,
        timestamp: "2026-12-08T10:05:00Z",
      },
      {
        id: "mnt_04",
        network: "instagram",
        author_handle: `@${compSlug.toLowerCase()}_watcher`,
        author_followers: 9400,
        excerpt: `Support response times on ${competitor} spiked during peak launch week — several creators flagged delayed TikTok syncs.`,
        sentiment: "negative",
        engagement: 193,
        timestamp: "2026-12-07T21:11:00Z",
      },
    ],
    executive_summary: {
      source: "deterministic_engine",
      model: "sociallayer-intel-v2",
      headline: `${brand} leads Share of Voice (${brandPct}% vs. ${competitorPct}%) with a +${brandPos - compPos}pt Net Sentiment advantage over ${competitor}.`,
      summary: `Over the past 30 days, ${brand} generated ${brandMentions.toLocaleString()} organic mentions across Instagram, TikTok, LinkedIn, X, and YouTube — outpacing ${competitor} (${competitorMentions.toLocaleString()} mentions). Positive sentiment for ${brand} reached ${brandPos}%, driven by real-time UGC walls and cross-network video clips, while ${competitor} saw rising friction around ${competitor} pricing and creator sync delays.`,
      strategic_recommendations: [
        `Amplify high-performing TikTok & Instagram video mentions from ${brand} advocates directly onto partner landing pages.`,
        `Target ${competitor} detractors discussing pricing & sync latency with a frictionless migration campaign.`,
        `Bundle Competitive Brand Listening as a high-margin Pro/Enterprise analytics upsell inside the white-label dashboard.`,
      ],
    },
  };
}
