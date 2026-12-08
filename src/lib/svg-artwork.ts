function encodeSvg(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg.trim())}`;
}

export function createAvatarDataUri(
  initials: string,
  bgFrom: string,
  bgTo: string
): string {
  const safeInitials = initials.slice(0, 2).toUpperCase();
  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="80" height="80">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgFrom}" />
          <stop offset="100%" stop-color="${bgTo}" />
        </linearGradient>
      </defs>
      <rect width="80" height="80" rx="40" fill="url(#g)" />
      <circle cx="40" cy="40" r="37" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="2" />
      <text x="40" y="47" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="26" font-weight="700" fill="#ffffff" letter-spacing="0.5">${safeInitials}</text>
    </svg>
  `);
}

export function createMediaThumbnailDataUri(opts: {
  title: string;
  subtitle: string;
  badge: string;
  c1: string;
  c2: string;
  accent: string;
  isVideo?: boolean;
}): string {
  const esc = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const playButton = opts.isVideo
    ? `
      <circle cx="300" cy="185" r="28" fill="rgba(15,23,42,0.72)" stroke="rgba(255,255,255,0.85)" stroke-width="2"/>
      <polygon points="293,173 293,197 314,185" fill="#ffffff"/>
    `
    : "";

  return encodeSvg(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 380" width="600" height="380">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${opts.c1}" />
          <stop offset="100%" stop-color="${opts.c2}" />
        </linearGradient>
        <radialGradient id="glow" cx="80%" cy="20%" r="60%">
          <stop offset="0%" stop-color="${opts.accent}" stop-opacity="0.45" />
          <stop offset="100%" stop-color="${opts.accent}" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="600" height="380" fill="url(#bg)" />
      <rect width="600" height="380" fill="url(#glow)" />
      <g opacity="0.14" stroke="#ffffff" stroke-width="1">
        <line x1="0" y1="95" x2="600" y2="95" />
        <line x1="0" y1="190" x2="600" y2="190" />
        <line x1="0" y1="285" x2="600" y2="285" />
        <line x1="150" y1="0" x2="150" y2="380" />
        <line x1="300" y1="0" x2="300" y2="380" />
        <line x1="450" y1="0" x2="450" y2="380" />
      </g>
      <circle cx="510" cy="82" r="95" fill="${opts.accent}" fill-opacity="0.18" />
      <circle cx="95" cy="320" r="75" fill="#ffffff" fill-opacity="0.08" />
      ${playButton}
      <rect x="32" y="28" width="160" height="28" rx="14" fill="rgba(255,255,255,0.16)" stroke="rgba(255,255,255,0.28)" />
      <text x="112" y="46" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="600" fill="#ffffff">${esc(opts.badge)}</text>
      <text x="32" y="302" font-family="Inter, system-ui, sans-serif" font-size="28" font-weight="700" fill="#ffffff">${esc(opts.title)}</text>
      <text x="32" y="334" font-family="Inter, system-ui, sans-serif" font-size="16" font-weight="500" fill="rgba(255,255,255,0.82)">${esc(opts.subtitle)}</text>
    </svg>
  `);
}
