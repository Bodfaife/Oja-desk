import Link from "next/link";
import { BRAND } from "@/lib/brand";
export function Mark({ size = 30 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden className="shrink-0">
      <rect width="32" height="32" rx="9" fill="var(--primary)" />
      <path d="M8 13l2.2-5h11.6L24 13a2.7 2.7 0 0 1-5.3.4a2.8 2.8 0 0 1-5.4 0A2.7 2.7 0 0 1 8 13z" fill="var(--on-primary)" />
      <path d="M10 18v6h12v-6" fill="none" stroke="var(--on-primary)" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="14" y="19.5" width="4" height="4.5" rx="1" fill="#f2a93b" />
    </svg>
  );
}
export function Logo({ href = "/", compact }: { href?: string; compact?: boolean }) {
  return (
    <Link href={href} className="flex items-center gap-2.5" aria-label={BRAND.name}>
      <Mark />
      {!compact && <span className="font-display text-[15px] font-extrabold tracking-tight">{BRAND.name}</span>}
    </Link>
  );
}
