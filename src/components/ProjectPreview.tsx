import type { Project } from "../content/types";

const accentMap: Record<Project["accent"], { from: string; to: string; glyph: string }> = {
  saffron: { from: "#e8b454", to: "#d69a35", glyph: "#0b1020" },
  teal: { from: "#4fd1bd", to: "#25b6a0", glyph: "#062b27" },
  violet: { from: "#a78bfa", to: "#7c5cf0", glyph: "#170b2e" },
  rose: { from: "#fb7ba2", to: "#e0567f", glyph: "#2e0b18" },
  sky: { from: "#7cc7f5", to: "#3f9fe0", glyph: "#08243a" },
};

// A generative, on-brand preview for projects that don't have a real screenshot.
// Deterministic per project id so it stays stable between renders.
export function ProjectPreview({ project }: { project: Project }) {
  const a = accentMap[project.accent];
  const seed = hash(project.id);
  const bars = Array.from({ length: 7 }, (_, i) => 20 + ((seed >> i) & 7) * 9);
  const initials = project.name
    .replace(/[^a-zA-Z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

  return (
    <svg
      viewBox="0 0 400 225"
      className="h-full w-full"
      role="img"
      aria-label={`${project.name} preview`}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`g-${project.id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={a.from} />
          <stop offset="100%" stopColor={a.to} />
        </linearGradient>
      </defs>
      <rect width="400" height="225" fill="#0b1020" />
      <rect width="400" height="225" fill={`url(#g-${project.id})`} opacity="0.12" />
      {/* faux chart bars */}
      <g transform="translate(28,150)">
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 20}
            y={-h}
            width="12"
            height={h}
            rx="3"
            fill={a.from}
            opacity={0.35 + (i / bars.length) * 0.5}
          />
        ))}
      </g>
      {/* trend line */}
      <polyline
        points="200,120 240,90 280,102 320,60 360,72"
        fill="none"
        stroke={a.from}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      {/* monogram badge */}
      <g transform="translate(28,30)">
        <rect width="52" height="52" rx="14" fill={`url(#g-${project.id})`} />
        <text
          x="26"
          y="34"
          textAnchor="middle"
          fontFamily="'Space Grotesk', sans-serif"
          fontSize="22"
          fontWeight="700"
          fill={a.glyph}
        >
          {initials}
        </text>
      </g>
      <text
        x="92"
        y="52"
        fontFamily="'JetBrains Mono', monospace"
        fontSize="11"
        letterSpacing="2"
        fill={a.from}
      >
        {project.year}
      </text>
    </svg>
  );
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}
