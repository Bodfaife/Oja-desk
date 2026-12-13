/* Simple product illustrations so demo catalogues look real without stock photography. */
import { cx } from "@/lib/utils";
const paths: Record<string, [string, string]> = {
  blender: ["#E7ECFF", "M38 22h26l-4 40H42zM40 66h22l5 18H35zM64 28h8v18h-10M45 32h14"],
  pot: ["#FDEBD9", "M26 44h48v24a10 10 0 0 1-10 10H36a10 10 0 0 1-10-10zM22 44h56M16 52h10M74 52h10M42 44a8 8 0 0 1 16 0"],
  kettle: ["#E2F3EE", "M34 38h30l6 42H28zM64 44c16 2 14 26 3 28M34 44L20 36M42 38a8 6 0 0 1 16 0"],
  fan: ["#EAF0F7", "M50 18a26 26 0 1 0 0 52a26 26 0 1 0 0-52zM50 44c-2-16 18-14 8-2M50 44c15 6 3 22-4 8M50 44c-13 10-23-8-7-8M50 70v14M36 86h28"],
  basket: ["#F7EEDC", "M22 46h56l-8 34H30zM34 46c0-30 32-30 32 0M26 60h48M40 46l3 34M60 46l-3 34"],
  mug: ["#F4E6F2", "M28 34h36v36a10 10 0 0 1-10 10H38a10 10 0 0 1-10-10zM64 44c18 0 18 24 0 24M38 26c-4-6 4-8 0-14M52 26c-4-6 4-8 0-14"],
  truck: ["#E4EEFC", "M16 34h42v34H16zM58 46h16l10 12v10H58M30 68a6 6 0 1 0 .1 0M70 68a6 6 0 1 0 .1 0"],
  tool: ["#EEEDF6", "M62 20a17 17 0 0 0-20 22L20 66a8 8 0 0 0 12 12l23-23a17 17 0 0 0 22-21l-11 11-12-3-3-11z"],
};
export const artKeys = Object.keys(paths);
export function ProductArt({ art, image, className }: { art: string; image?: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  if (image) return <img src={image} alt="" className={cx("object-cover", className)} />;
  const [bg, d] = paths[art] ?? paths.basket;
  return (
    <svg viewBox="0 0 100 100" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden style={{ background: bg }}>
      <ellipse cx="50" cy="86" rx="30" ry="4" fill="#0e1629" opacity=".08" />
      <path d={d} fill="#fff" stroke="#1d2945" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
