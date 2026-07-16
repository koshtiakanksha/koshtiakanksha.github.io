import type { Project } from "../data/types";
import { asset } from "../lib/asset";

const accentColors: Record<Project["accent"], [string, string]> = {
  indigo: ["#6366f1", "#8b5cf6"],
  teal: ["#0d9488", "#2dd4bf"],
  amber: ["#d97706", "#f59e0b"],
  rose: ["#e11d48", "#fb7185"],
  violet: ["#7c3aed", "#a78bfa"],
  emerald: ["#059669", "#34d399"],
};

/**
 * A generated, on-brand abstract visual for projects that don't have a real
 * screenshot. Each variant is a small "interface preview" so cards feel
 * intentional rather than using unrelated stock imagery.
 */
export function ProjectVisual({ project }: { project: Project }) {
  const [c1, c2] = accentColors[project.accent];
  const gid = `pv-${project.id}`;

  if (project.image) {
    return (
      <div className="pv" style={{ background: `linear-gradient(135deg, ${c1}22, ${c2}18)` }}>
        <img className="pv-img" src={asset(project.image)} alt={`${project.name} preview`} loading="lazy" />
      </div>
    );
  }

  return (
    <div className="pv" style={{ background: `linear-gradient(135deg, ${c1}1f, ${c2}14)` }}>
      <svg viewBox="0 0 400 220" className="pv-svg" role="img" aria-label={`${project.name} illustration`}>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={c1} />
            <stop offset="1" stopColor={c2} />
          </linearGradient>
        </defs>
        <Variant project={project} gid={gid} c1={c1} c2={c2} />
      </svg>
    </div>
  );
}

function Variant({ project, gid, c1, c2 }: { project: Project; gid: string; c1: string; c2: string }) {
  switch (project.id) {
    case "nudge":
      return (
        <g>
          <polyline points="20,170 70,150 120,158 170,120 220,128 270,80 320,92 380,50" fill="none" stroke={`url(#${gid})`} strokeWidth="3.5" />
          <polygon points="20,170 70,150 120,158 170,120 220,128 270,80 320,92 380,50 380,200 20,200" fill={`url(#${gid})`} opacity="0.12" />
          <line x1="270" y1="60" x2="270" y2="200" stroke={c1} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
          <circle cx="270" cy="80" r="6" fill={c2} />
          <rect x="248" y="34" width="56" height="20" rx="6" fill={c1} opacity="0.9" />
          <text x="276" y="48" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="monospace">alert</text>
        </g>
      );
    case "clickpath-ai":
      return (
        <g>
          <rect x="30" y="30" width="340" height="160" rx="10" fill="none" stroke={c1} strokeWidth="1.5" opacity="0.4" />
          <rect x="30" y="30" width="340" height="26" rx="10" fill={c1} opacity="0.15" />
          <rect x="60" y="90" width="130" height="40" rx="8" fill={`url(#${gid})`} opacity="0.25" />
          <rect x="58" y="88" width="134" height="44" rx="9" fill="none" stroke={`url(#${gid})`} strokeWidth="3" />
          <circle cx="192" cy="110" r="14" fill={c2} />
          <path d="M186 110 l4 4 l8 -9" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="230" y="95" width="110" height="10" rx="5" fill={c1} opacity="0.3" />
          <rect x="230" y="115" width="80" height="10" rx="5" fill={c1} opacity="0.2" />
        </g>
      );
    case "torchvision-r":
      return (
        <g>
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((col) => (
              <rect key={`${r}-${col}`} x={40 + col * 82} y={40 + r * 50} width="64" height="34" rx="6" fill={`url(#${gid})`} opacity={0.18 + (r + col) * 0.05} />
            )),
          )}
          <rect x="40" y="40" width="64" height="34" rx="6" fill="none" stroke={c2} strokeWidth="2.5" />
          <text x="200" y="205" textAnchor="middle" fontSize="12" fill={c1} fontFamily="monospace" opacity="0.8">datasets · models · CRAN</text>
        </g>
      );
    case "curriculum-mapping":
      return (
        <g>
          <circle cx="200" cy="110" r="22" fill={`url(#${gid})`} />
          {[
            [80, 55], [320, 55], [70, 165], [330, 165], [200, 40],
          ].map(([x, y], i) => (
            <g key={i}>
              <line x1="200" y1="110" x2={x} y2={y} stroke={c1} strokeWidth="1.5" opacity="0.5" />
              <circle cx={x} cy={y} r="11" fill={c2} opacity="0.85" />
            </g>
          ))}
          <text x="200" y="114" textAnchor="middle" fontSize="11" fill="#fff" fontFamily="monospace">NLP</text>
        </g>
      );
    case "qtl-nlp":
      return (
        <g>
          {["curation", "trait", "QTL", "genome", "marker", "phenotype"].map((w, i) => {
            const x = 50 + (i % 3) * 120;
            const y = 70 + Math.floor(i / 3) * 70;
            const size = 24 - i * 2;
            return (
              <text key={w} x={x} y={y} fontSize={size} fill={i % 2 ? c2 : c1} fontFamily="monospace" opacity={0.9 - i * 0.08}>
                {w}
              </text>
            );
          })}
        </g>
      );
    case "fire-gap-tracker":
      return (
        <g>
          <polyline points="20,180 90,150 160,120 230,88 300,58 380,30" fill="none" stroke={c2} strokeWidth="3" />
          <polyline points="20,180 90,160 160,140 230,120 300,100 380,84" fill="none" stroke={c1} strokeWidth="3" />
          <polyline points="20,180 90,168 160,158 230,148 300,140 380,132" fill="none" stroke={c1} strokeWidth="2" strokeDasharray="5 4" opacity="0.7" />
          <line x1="20" y1="70" x2="380" y2="70" stroke={c1} strokeWidth="1.5" strokeDasharray="3 5" opacity="0.5" />
          <text x="26" y="62" fontSize="11" fill={c1} fontFamily="monospace">FIRE #</text>
        </g>
      );
    case "accessible-ai":
      return (
        <g>
          <path d="M60 110 q0 -40 40 -40 h40 q40 0 40 40 t-40 40 h-30 l-25 22 v-22 q-25 0 -25 -40z" fill={`url(#${gid})`} opacity="0.85" />
          <circle cx="280" cy="90" r="34" fill="none" stroke={c2} strokeWidth="3" />
          <path d="M266 90 h28 M280 76 v28" stroke={c2} strokeWidth="3" strokeLinecap="round" />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={255 + i * 16} y={140} width="8" height={20 + i * 10} rx="4" fill={c1} opacity="0.6" />
          ))}
        </g>
      );
    default:
      return (
        <g>
          {Array.from({ length: 5 }).map((_, i) => (
            <circle key={i} cx={70 + i * 65} cy={110} r={18 - i} fill={`url(#${gid})`} opacity={0.7 - i * 0.1} />
          ))}
          <polyline points="70,110 135,110 200,110 265,110 330,110" fill="none" stroke={c1} strokeWidth="1.5" opacity="0.4" />
        </g>
      );
  }
}
