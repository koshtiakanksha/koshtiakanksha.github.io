import { useMemo, useState } from "react";

const COURSES = ["Anatomy", "Physiology", "Pharmacology", "Pathology", "Surgery", "Public Health"];
const DOMAINS = ["Clinical reasoning", "Animal care", "Population care", "Public health", "Communication", "Professionalism"];
const METHODS = ["rules", "embeddings", "LLM"] as const;

// Small deterministic pseudo-random so the grid looks the same every load.
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export function MapitDemo() {
  const [method, setMethod] = useState<(typeof METHODS)[number]>("embeddings");
  const [hover, setHover] = useState<{ c: number; d: number } | null>(null);

  const grid = useMemo(() => {
    const m = METHODS.indexOf(method);
    return COURSES.map((_, c) =>
      DOMAINS.map((_, d) => {
        const base = rand(c * 7 + d * 3 + 1);
        const affinity = (c === d ? 0.35 : 0) + (c === 5 && d === 3 ? 0.4 : 0) + (c === 4 && d === 1 ? 0.4 : 0);
        const noise = (rand(c * 13 + d * 5 + m * 31) - 0.5) * 0.3;
        return Math.max(0, Math.min(1, base * 0.6 + affinity + noise));
      }),
    );
  }, [method]);

  return (
    <div className="demo mapit">
      <div className="demo-label">try it · hover the map, switch methods</div>
      <div className="seg" role="tablist">
        {METHODS.map((m) => (
          <button key={m} role="tab" aria-selected={m === method} className={m === method ? "on" : ""} onClick={() => setMethod(m)}>
            {m}
          </button>
        ))}
      </div>
      <div className="heat" onMouseLeave={() => setHover(null)}>
        <div />
        {DOMAINS.map((d, j) => (
          <div key={d} className={`hd ${hover?.d === j ? "lit" : ""}`}>{d}</div>
        ))}
        {COURSES.map((c, i) => (
          <Row key={c} name={c} i={i} vals={grid[i]} hover={hover} setHover={setHover} />
        ))}
      </div>
      <div className="heat-read" aria-live="polite">
        {hover
          ? `${COURSES[hover.c]} → ${DOMAINS[hover.d]}: ${Math.round(grid[hover.c][hover.d] * 100)}% coverage (${method})`
          : "Illustrative data. The real tool maps hundreds of lecture transcripts."}
      </div>
    </div>
  );
}

function Row({ name, i, vals, hover, setHover }: {
  name: string; i: number; vals: number[];
  hover: { c: number; d: number } | null; setHover: (h: { c: number; d: number }) => void;
}) {
  return (
    <>
      <div className={`rh ${hover?.c === i ? "lit" : ""}`}>{name}</div>
      {vals.map((v, j) => (
        <button
          key={j}
          className="cell"
          aria-label={`${name}, ${Math.round(v * 100)}%`}
          style={{ ["--v" as string]: v.toFixed(2) }}
          onMouseEnter={() => setHover({ c: i, d: j })}
          onFocus={() => setHover({ c: i, d: j })}
        />
      ))}
    </>
  );
}
