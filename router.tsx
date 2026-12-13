/* Stand-ins for next/link and next/navigation so the whole app runs as one HTML file. */
import { useSyncExternalStore, type AnchorHTMLAttributes } from "react";
let path = "/";
const subs = new Set<() => void>();
export function go(to: string) {
  const [p, q] = to.split("?");
  path = p; (window as any).__query = q ? "?" + q : "";
  subs.forEach((f) => f()); window.scrollTo(0, 0);
}
(window as any).__query = "";
export const usePathname = () => useSyncExternalStore((f) => { subs.add(f); return () => subs.delete(f); }, () => path);
const router = { push: go, replace: go, back: () => go("/") };
export const useRouter = () => router;
export const useParams = <T,>() => ({ id: path.split("/").pop() }) as T;
export default function Link({ href, onClick, ...p }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  return <a {...p} href={"#" + href} onClick={(e) => { e.preventDefault(); onClick?.(e); go(href); }} />;
}
