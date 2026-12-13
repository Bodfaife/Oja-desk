"use client";
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Bell, ChevronDown, CreditCard, Globe, Home, LogOut, Megaphone, Menu, MessageSquare, Moon, Package, Palette, PanelLeft, RotateCcw, Settings, Sun, Users, X, type LucideIcon } from "lucide-react";
import { useStore } from "@/lib/store";
import { cx, naira, PLANS } from "@/lib/utils";
import { Avatar, Dropdown } from "@/components/ui";
import { Logo } from "./Logo";

export type NavGroup = { label: string; items: [string, string, LucideIcon][] };
const groups: NavGroup[] = [
  { label: "Workspace", items: [["/dashboard", "Overview", Home], ["/dashboard/website", "My Website", Globe], ["/dashboard/products", "Products & Services", Package], ["/dashboard/graphics", "Graphics Studio", Palette], ["/dashboard/inbox", "Social Inbox", MessageSquare], ["/dashboard/customers", "Customers", Users]] },
  { label: "Grow your business", items: [["/dashboard/marketing", "Marketing", Megaphone], ["/dashboard/analytics", "Analytics", BarChart3]] },
  { label: "Account", items: [["/dashboard/billing", "Billing & Plan", CreditCard], ["/dashboard/settings", "Settings", Settings]] },
];

export function Nav({ groups, root, collapsed, badges = {}, onGo }: { groups: NavGroup[]; root: string; collapsed?: boolean; badges?: Record<string, number>; onGo?: () => void }) {
  const path = usePathname();
  return (
    <nav aria-label="Main" className="flex-1 overflow-y-auto px-3 py-3">
      {groups.map((g) => (
        <div key={g.label} className="mb-5">
          {collapsed ? <div className="mx-2 mb-2 border-t border-line" /> : <p className="mb-1.5 px-2.5 text-xs font-medium text-muted">{g.label}</p>}
          {g.items.map(([href, label, Icon]) => {
            const on = href === root ? path === root : path.startsWith(href);
            return (
              <Link key={href} href={href} onClick={onGo} title={collapsed ? label : undefined} aria-label={label} aria-current={on ? "page" : undefined}
                className={cx("relative mb-0.5 flex h-10 items-center gap-3 rounded-lg px-2.5 text-sm font-medium transition-colors", collapsed && "justify-center", on ? "bg-primary-soft text-primary" : "text-muted hover:bg-subtle hover:text-ink")}>
                <Icon size={18} />
                {!collapsed && <span className="flex-1">{label}</span>}
                {!!badges[href] && <span className={cx("grid min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] font-bold leading-5 text-on-primary", collapsed && "absolute -right-1 -top-1")}>{badges[href]}</span>}
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}

export function ThemeButton() {
  const { theme, toggleTheme } = useStore();
  return <button type="button" onClick={toggleTheme} className="btn btn-ghost btn-icon" aria-label={theme === "dark" ? "Use light mode" : "Use dark mode"}>{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>;
}

export function AppShell({ children }: { children: ReactNode }) {
  const { account, conversations, reset } = useStore();
  const path = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [read, setRead] = useState(false);
  useEffect(() => { setDrawer(false); window.scrollTo(0, 0); }, [path]);
  useEffect(() => { setCollapsed(window.innerWidth < 1200); }, []);
  const unread = conversations.reduce((a, c) => a + (c.archived ? 0 : c.unread), 0);
  const badges = { "/dashboard/inbox": unread };
  const plan = PLANS.find((p) => p.id === account.plan)!;
  const current = groups.flatMap((g) => g.items).filter(([h]) => (h === "/dashboard" ? path === h : path.startsWith(h)))[0] ?? groups[0].items[0];
  const sub = path.slice(current[0].length).split("/").filter(Boolean)[0];
  const notices: [string, string, string][] = [["New enquiry from Amaka M.", "1 hour ago", "/dashboard/inbox"], ["Follow up with Amaka tomorrow", "Reminder", "/dashboard/customers/c1"], [`Your ${plan.name} plan renews on 1 Jan 2027`, "Billing", "/dashboard/billing"]];

  if (path.endsWith("/editor")) return <>{children}</>;
  return (
    <div className="min-h-dvh md:flex">
      <aside className={cx("sticky top-0 hidden h-dvh shrink-0 flex-col border-r border-line bg-surface transition-[width] duration-200 md:flex", collapsed ? "w-[72px]" : "w-60")}>
        <div className={cx("flex h-16 items-center border-b border-line", collapsed ? "justify-center" : "px-4")}><Logo href="/dashboard" compact={collapsed} /></div>
        <Nav groups={groups} root="/dashboard" collapsed={collapsed} badges={badges} />
        {!collapsed && (
          <Link href="/dashboard/billing" className="m-3 rounded-xl border border-line p-3 hover:border-primary">
            <span className="block text-xs text-muted">Your plan</span>
            <span className="block text-sm font-semibold">{plan.name}, {naira(plan.price)} a month</span>
          </Link>
        )}
      </aside>
      <AnimatePresence>
        {drawer && (
          <motion.div className="fixed inset-0 z-[60] bg-black/45 md:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)}>
            <motion.div className="flex h-full w-[82%] max-w-xs flex-col bg-surface" initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.22 }} onClick={(e) => e.stopPropagation()}>
              <div className="flex h-16 items-center justify-between border-b border-line px-4"><Logo href="/dashboard" /><button type="button" className="btn btn-ghost btn-icon" aria-label="Close menu" onClick={() => setDrawer(false)}><X size={20} /></button></div>
              <Nav groups={groups} root="/dashboard" badges={badges} onGo={() => setDrawer(false)} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-40 flex h-16 items-center gap-2 border-b border-line bg-surface/95 px-3 backdrop-blur sm:px-6">
          <button type="button" className="btn btn-ghost btn-icon md:!hidden" aria-label="Open menu" onClick={() => setDrawer(true)}><Menu size={20} /></button>
          <button type="button" className="btn btn-ghost btn-icon !hidden md:!inline-flex" aria-label="Toggle sidebar" onClick={() => setCollapsed(!collapsed)}><PanelLeft size={18} /></button>
          <ol aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
            <li className="hidden text-muted sm:block"><Link href="/dashboard">{account.business}</Link></li><li className="hidden text-muted sm:block">/</li>
            <li className="truncate font-semibold"><Link href={current[0]}>{current[1]}</Link></li>
            {sub && <><li className="text-muted">/</li><li className="truncate capitalize text-muted">{current[1] === "Customers" ? "Profile" : sub}</li></>}
          </ol>
          <div className="ml-auto flex items-center gap-1">
            <ThemeButton />
            <Dropdown label="Notifications" className="sm:w-80" trigger={<span className="relative grid size-7 place-items-center"><Bell size={18} />{!read && <span className="absolute right-1 top-0.5 size-2 rounded-full bg-accent" />}</span>}>
              {(close) => (<>
                <div className="flex items-center justify-between px-3 py-2"><h3>Notifications</h3><button type="button" className="text-xs font-semibold text-primary" onClick={() => setRead(true)}>Mark all read</button></div>
                {notices.map(([t, w, h]) => <Link key={t} href={h} onClick={close} className="block rounded-lg px-3 py-2 hover:bg-subtle"><span className={cx("block text-sm", !read && "font-semibold")}>{t}</span><span className="text-xs text-muted">{w}</span></Link>)}
              </>)}
            </Dropdown>
            <Dropdown label="Account menu" trigger={<><Avatar name={account.business} size={30} /><ChevronDown size={14} className="hidden sm:block" /></>}>
              {(close) => (<>
                <div className="border-b border-line px-3 py-2"><p className="text-sm font-semibold">{account.business}</p><p className="truncate text-xs text-muted">{account.email}</p></div>
                {([["/dashboard/settings", "Business profile", Settings], ["/dashboard/billing", "Billing & Plan", CreditCard], ["/login", "Log out", LogOut]] as const).map(([h, l, I]) => <Link key={l} href={h} onClick={close} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm hover:bg-subtle"><I size={16} />{l}</Link>)}
                <button type="button" onClick={() => { reset(); close(); }} className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm hover:bg-subtle"><RotateCcw size={16} />Reset demo data</button>
              </>)}
            </Dropdown>
          </div>
        </header>
        <main className="mx-auto max-w-[1240px] p-4 pb-16 sm:p-6 lg:p-8">
          {children}
          <p className="mt-10 text-center text-xs text-muted">Demonstration workspace. Figures, customers and messages are sample data.</p>
        </main>
      </div>
    </div>
  );
}
