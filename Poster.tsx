import type { Design } from "@/types";

const icon: Record<string, string> = {
  blender: "M38 22h26l-4 40H42zM40 66h22l5 18H35zM64 28h8v18h-10", pot: "M26 44h48v24a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10zM22 44h56M16 52h10M74 52h10M42 44a8 8 0 0 1 16 0",
  mug: "M28 34h36v36a10 10 0 0 1-10 10H38a10 10 0 0 1-10-10zM64 44c18 0 18 24 0 24M38 26c-4-6 4-8 0-14M52 26c-4-6 4-8 0-14", basket: "M22 46h56l-8 34H30zM34 46c0-30 32-30 32 0M26 60h48",
};
const wrap = (t: string, n: number) => t.split(/\s+/).reduce<string[]>((l, w) => { const last = l[l.length - 1]; if (last !== undefined && (last + " " + w).length <= n) l[l.length - 1] = last + " " + w; else l.push(w); return l; }, []).slice(0, 3);

/** 1080×1080 promotional graphic drawn as SVG, so the preview and the PNG export are identical. */
export function Poster({ d, business, className, svgRef }: { d: Design; business: string; className?: string; svgRef?: React.Ref<SVGSVGElement> }) {
  const mid = d.align === "center";
  const x = mid ? 540 : 90;
  const anchor = mid ? "middle" : "start";
  const font = d.font === "Georgia" ? "Georgia, serif" : d.font === "Arial" ? "Arial, sans-serif" : "'Manrope Variable', Arial, sans-serif";
  const lines = wrap(d.headline, 13);
  const size = lines.some((l) => l.length > 11) ? 108 : 128;
  const top = 250 + d.y;
  const after = top + (lines.length - 1) * size * 1.02;
  return (
    <svg ref={svgRef} viewBox="0 0 1080 1080" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label={`${d.headline}, ${d.offer}`} fontFamily={font}>
      <rect width="1080" height="1080" fill={d.bg} />
      <circle cx={mid ? 540 : 800} cy="770" r="250" fill={d.ink} opacity=".1" />
      {d.image
        ? (<><clipPath id={`c${d.id}`}><circle cx={mid ? 540 : 800} cy="750" r="215" /></clipPath><image href={d.image} x={(mid ? 540 : 800) - 215} y="535" width="430" height="430" preserveAspectRatio="xMidYMid slice" clipPath={`url(#c${d.id})`} /></>)
        : <g transform={`translate(${(mid ? 540 : 800) - 210},545) scale(4.2)`}><path d={icon[d.art] ?? icon.basket} fill={d.accent} stroke={d.ink} strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" /></g>}
      {d.logo && <g><rect x={mid ? 540 - (business.length * 9 + 30) : 90} y="70" width={business.length * 18 + 60} height="62" rx="31" fill={d.ink} /><text x={mid ? 540 : 120 + business.length * 9} y="111" textAnchor="middle" fontSize="31" fontWeight="700" fill={d.bg}>{business}</text></g>}
      {lines.map((l, i) => <text key={i} x={x} y={top + i * size * 1.02} textAnchor={anchor} fontSize={size} fontWeight="800" letterSpacing="-3" fill={d.ink}>{l}</text>)}
      <text x={x} y={after + 80} textAnchor={anchor} fontSize="40" fill={d.ink} opacity=".88">{d.sub}</text>
      <text x={x} y={after + 180} textAnchor={anchor} fontSize="66" fontWeight="800" fill={d.accent}>{d.offer}</text>
      <rect x={mid ? 300 : 90} y="964" width="480" height="76" rx="38" fill={d.accent} />
      <text x={mid ? 540 : 330} y="1014" textAnchor="middle" fontSize="33" fontWeight="700" fill="#14151a">{d.cta}</text>
    </svg>
  );
}
