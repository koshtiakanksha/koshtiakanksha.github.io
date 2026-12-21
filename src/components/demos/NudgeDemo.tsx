import { useMemo, useState } from "react";

const BUDGET = 1500;
const TODAY = 12;
const DAYS = 30;
// Spending so far this month (illustrative).
const SO_FAR = [0, 42, 88, 101, 160, 214, 236, 290, 338, 351, 402, 455, 500];

export function NudgeDemo() {
  const [daily, setDaily] = useState(72);

  const { points, overDay, projected } = useMemo(() => {
    const pts = SO_FAR.map((v, d) => ({ d, v }));
    let overDay: number | null = null;
    for (let d = TODAY + 1; d <= DAYS; d++) {
      const v = SO_FAR[TODAY] + daily * (d - TODAY);
      pts.push({ d, v });
      if (overDay === null && v > BUDGET) overDay = d;
    }
    return { points: pts, overDay, projected: pts[pts.length - 1].v };
  }, [daily]);

  const W = 320, H = 150, max = 2300;
  const x = (d: number) => (d / DAYS) * W;
  const y = (v: number) => H - (v / max) * H;
  const path = (arr: { d: number; v: number }[]) =>
    arr.map((p, i) => `${i ? "L" : "M"}${x(p.d).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");

  const over = projected > BUDGET;
  const cut = Math.ceil((projected - BUDGET) / (DAYS - TODAY));

  return (
    <div className="demo nudge">
      <div className="demo-label">try it · drag the slider</div>
      <svg viewBox={`0 0 ${W} ${H}`} className="nudge-chart" role="img" aria-label="Spending forecast chart">
        <line x1={0} x2={W} y1={y(BUDGET)} y2={y(BUDGET)} className="budget-line" />
        <text x={4} y={y(BUDGET) - 6} textAnchor="start" className="chart-note">budget $1,500</text>
        <path d={path(points.slice(0, TODAY + 1))} className="actual" />
        <path d={path(points.slice(TODAY))} className={over ? "forecast over" : "forecast"} />
        <circle cx={x(TODAY)} cy={y(SO_FAR[TODAY])} r={4} className="today-dot" />
        <text x={x(TODAY)} y={H - 4} textAnchor="middle" className="chart-note">today</text>
        {overDay && <circle cx={x(overDay)} cy={y(BUDGET)} r={5} className="over-dot" />}
      </svg>
      <label className="slider">
        <span>Daily spend from here</span>
        <input type="range" min={20} max={110} value={daily} onChange={(e) => setDaily(+e.target.value)} />
        <b>${daily}/day</b>
      </label>
      <div className={`nudge-msg ${over ? "warn" : "ok"}`} aria-live="polite">
        {over ? (
          <>
            <b>Heads up.</b> At this pace you pass your budget on day {overDay} and end near ${Math.round(projected).toLocaleString()}. Spending about ${cut} less a day keeps you on track.
          </>
        ) : (
          <>
            <b>You're good.</b> Projected month-end: ${Math.round(projected).toLocaleString()}, ${Math.round(BUDGET - projected).toLocaleString()} under budget.
          </>
        )}
      </div>
    </div>
  );
}
