"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { CreditCard, LayoutDashboard, LogOut, Menu, SlidersHorizontal, Users, X } from "lucide-react";
import { Nav, ThemeButton, type NavGroup } from "./AppShell";
import { Logo } from "./Logo";

const groups: NavGroup[] = [{ label: "Platform admin", items: [["/admin", "Overview", LayoutDashboard], ["/admin/customers", "Customers", Users], ["/admin/subscriptions", "Subscriptions", CreditCard], ["/admin/platform", "Platform", SlidersHorizontal]] }];
export function AdminShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const login = path === "/admin/login";
  const [ok, setOk] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(false);
    if (login) return;
    let allowed = false;
    try { allowed = sessionStorage.getItem("hub-admin") === "1"; } catch {}
    if (allowed || (window as unknown as { hubAdmin?: boolean }).hubAdmin) setOk(true);
    else router.replace("/admin/login");
  }, [path, login, router]);
  if (login) return <>{children}</>;
  if (!ok) return <p className="p-8 text-sm text-muted" role="status">Checking access…</p>;
  const out = () => { try { sessionStorage.removeItem("hub-admin"); } catch {} (window as unknown as { hubAdmin?: boolean }).hubAdmin = false; router.push("/admin/login"); };
  return (
    <div className="min-h-dvh md:flex">
      <aside className="sticky top-0 hidden h-dvh w-56 shrink-0 flex-col border-r border-line bg-surface md:flex">
        <div className="flex h-16 items-center border-b border-line px-4"><Logo href="/admin" /></div>
        <Nav groups={groups} root="/admin" />
      </aside>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-40 flex h-16 items-center gap-2 border-b border-line bg-surface px-3 sm:px-6">
          <button type="button" className="btn btn-ghost btn-icon md:!hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
          <span className="rounded-full bg-[#14205c] px-3 py-1 text-xs font-bold text-white">Internal admin</span>
          <div className="ml-auto flex gap-1"><ThemeButton /><button type="button" className="btn btn-ghost" onClick={out}><LogOut size={16} /><span className="hidden sm:inline">Sign out</span></button></div>
        </header>
        {open && <div className="border-b border-line bg-surface md:hidden"><Nav groups={groups} root="/admin" onGo={() => setOpen(false)} /></div>}
        <main className="mx-auto max-w-[1200px] p-4 pb-16 sm:p-8">{children}<p className="mt-10 text-center text-xs text-muted">All admin records are fictional demonstration data.</p></main>
      </div>
    </div>
  );
}
