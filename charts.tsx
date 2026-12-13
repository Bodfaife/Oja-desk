"use client";
import { useState } from "react";

/** Single-series area chart with crosshair tooltip. */
export function AreaChart({ values, labels, unit, height = 220 }: { values: number[]; labels: string[]; unit: string; height?: number }) {
  const [at, setAt] = useState<number | null>(null);
  const max = Math.ceil(Math.max(...values, 1) / 20) * 20;
  const x = (i: number) => (i / Math.max(values.length - 1, 1)) * 100;
  const y = (v: number) => 100 - (v / max) * 100;
  const line = values.map((v, i) => `${i ? "L" : "M"}${x(i)},${y(v)}`).join("");
  return (
    <figure>
      <div className="flex gap-2">
        <div className="flex flex-col justify-between text-right text-[11px] tabular-nums text-muted" style={{ height }}>{[max, max / 2, 0].map((t) => <span key={t} className="leading-none">{t}</span>)}</div>
        <div className="relative min-w-0 flex-1 touch-pan-y" style={{ height }} tabIndex={0} role="img" aria-label={`${unit}: ${values.length} points, highest ${Math.max(...values)}`}
          onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)}
          onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setAt(Math.round(Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * (values.length - 1))); }}
          onKeyDown={(e) => { if (e.key === "ArrowRight") setAt((a) => Math.min(values.length - 1, (a ?? -1) + 1)); if (e.key === "ArrowLeft") setAt((a) => Math.max(0, (a ?? values.length) - 1)); }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full overflow-visible">
            {[0, 50, 100].map((g) => <line key={g} x1="0" x2="100" y1={g} y2={g} stroke="var(--line)" vectorEffect="non-scaling-stroke" />)}
            <path d={`${line}L100,100L0,100Z`} fill="var(--primary)" opacity=".1" />
            <path d={line} fill="none" stroke="var(--primary)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {at !== null && (<>
            <span className="absolute inset-y-0 w-px bg-line-2" style={{ left: `${x(at)}%` }} />
            <span className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-2 ring-surface" style={{ left: `${x(at)}%`, top: `${y(values[at])}%` }} />
            <span className="pointer-events-none absolute top-0 whitespace-nowrap rounded-lg border border-line bg-surface px-2.5 py-1.5 text-xs shadow-lg" style={{ left: `${x(at)}%`, transform: `translateX(-${x(at)}%)` }}><b>{values[at]}</b> {unit}<span className="block text-muted">{labels[at]}</span></span>
          </>)}
        </div>
      </div>
      <figcaption className="mt-2 flex justify-between pl-7 text-[11px] text-muted"><span>{labels[0]}</span><span>{labels[Math.floor(labels.length / 2)]}</span><span>{labels[labels.length - 1]}</span></figcaption>
    </figure>
  );
}
export function BarList({ rows, format = String }: { rows: [string, number][]; format?: (n: number) => string }) {
  const max = Math.max(...rows.map((r) => r[1]), 1);
  return (
    <ul className="grid gap-3">
      {rows.map(([l, v]) => (
        <li key={l} title={`${l}: ${format(v)}`} className="group">
          <div className="mb-1 flex justify-between gap-3 text-sm"><span className="truncate">{l}</span><span className="tabular-nums text-muted">{format(v)}</span></div>
          <div className="h-2 rounded-r bg-subtle"><div className="h-2 rounded-r bg-primary group-hover:opacity-80" style={{ width: `${(v / max) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  );
}
export const dayLabels = (n: number) => Array.from({ length: n }, (_, i) => new Date(Date.UTC(2026, 11, 13 - (n - 1 - i))).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }));
