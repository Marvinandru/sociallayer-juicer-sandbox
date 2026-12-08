"use client";

import { SocialNetwork } from "@/types/sociallayer";

const NETWORK_STYLES: Record<
  string,
  { label: string; short: string; bg: string; text: string }
> = {
  instagram: {
    label: "Instagram",
    short: "IG",
    bg: "bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600",
    text: "text-white",
  },
  tiktok: {
    label: "TikTok",
    short: "TT",
    bg: "bg-slate-900",
    text: "text-cyan-300",
  },
  linkedin: {
    label: "LinkedIn",
    short: "in",
    bg: "bg-[#0A66C2]",
    text: "text-white",
  },
  youtube: {
    label: "YouTube",
    short: "YT",
    bg: "bg-red-600",
    text: "text-white",
  },
  facebook: {
    label: "Facebook",
    short: "FB",
    bg: "bg-[#1877F2]",
    text: "text-white",
  },
  bluesky: {
    label: "Bluesky",
    short: "BS",
    bg: "bg-[#0085FF]",
    text: "text-white",
  },
  x: {
    label: "X",
    short: "X",
    bg: "bg-slate-900",
    text: "text-white",
  },
};

export function NetworkBadge({
  network,
  compact = false,
}: {
  network: SocialNetwork | "x" | string;
  compact?: boolean;
}) {
  const style = NETWORK_STYLES[network] ?? {
    label: network,
    short: network.slice(0, 2).toUpperCase(),
    bg: "bg-slate-700",
    text: "text-white",
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold tracking-tight ${style.bg} ${style.text} shadow-xs`}
    >
      <span>{compact ? style.short : style.label}</span>
    </span>
  );
}
