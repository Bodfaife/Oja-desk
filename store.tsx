"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import type { Account, Conversation, Customer, Design, Product, Site } from "@/types";
import { demoAccount, demoConversations, demoCustomers, demoDesigns, demoProducts, demoSite } from "@/data/demo";
import { uid } from "@/lib/utils";

/** Demo state persisted in the browser. Replace with Supabase queries when the backend lands. */
type State = { account: Account; site: Site; products: Product[]; customers: Customer[]; conversations: Conversation[]; designs: Design[] };
const initial: State = { account: demoAccount, site: demoSite, products: demoProducts, customers: demoCustomers, conversations: demoConversations, designs: demoDesigns };
type Ctx = State & {
  set: <K extends keyof State>(key: K, value: State[K] | ((v: State[K]) => State[K])) => void;
  toast: (text: string) => void; theme: "light" | "dark"; toggleTheme: () => void; reset: () => void;
};
const C = createContext<Ctx | null>(null);
const KEY = "hub-demo-v1";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initial);
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [toasts, setToasts] = useState<{ id: string; text: string }[]>([]);
  useEffect(() => {
    try {
      const s = localStorage.getItem(KEY);
      if (s) setState({ ...initial, ...JSON.parse(s) });
      if (localStorage.getItem(KEY + "-theme") === "dark") setTheme("dark");
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} }, [state, ready]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    if (ready) try { localStorage.setItem(KEY + "-theme", theme); } catch {}
  }, [theme, ready]);
  const set = useCallback<Ctx["set"]>((key, value) => setState((s) => ({ ...s, [key]: typeof value === "function" ? (value as (v: unknown) => unknown)(s[key]) : value })), []);
  const toast = useCallback((text: string) => {
    const id = uid();
    setToasts((t) => [...t, { id, text }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);
  return (
    <C.Provider value={{ ...state, set, toast, theme, toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")), reset: () => { setState(initial); toast("Demo data restored"); } }}>
      {children}
      <div className="toasts" role="status" aria-live="polite">{toasts.map((t) => <div key={t.id} className="toast">{t.text}</div>)}</div>
    </C.Provider>
  );
}
export const useStore = () => { const v = useContext(C); if (!v) throw new Error("StoreProvider missing"); return v; };
