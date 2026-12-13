"use client";
import { useEffect, useId, useRef, useState, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, EyeOff, Info, Loader2, Search, Upload, X, type LucideIcon } from "lucide-react";
import { cx, initials } from "@/lib/utils";

type BtnProps = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger"; size?: "sm" | "lg"; href?: string; loading?: boolean };
export function Button({ variant = "primary", size, href, loading, className, children, ...p }: BtnProps) {
  const cls = cx("btn", `btn-${variant}`, size && `btn-${size}`, className);
  if (href) return <Link href={href} className={cls}>{children}</Link>;
  return <button type="button" {...p} disabled={p.disabled || loading} className={cls}>{loading && <Loader2 size={16} className="animate-spin" />}{children}</button>;
}

export function Field({ label, error, hint, children }: { label: string; error?: string; hint?: string; children: ReactNode }) {
  return (
    <div>
      <label className="block"><span className="mb-1.5 block text-sm font-medium">{label}</span>{children}</label>
      {error ? <span className="mt-1 block text-xs text-bad" role="alert">{error}</span> : hint ? <span className="mt-1 block text-xs text-muted">{hint}</span> : null}
    </div>
  );
}
export function Input({ label, error, hint, type, ...p }: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hint?: string }) {
  const [show, setShow] = useState(false);
  const pw = type === "password";
  return (
    <Field label={label} error={error} hint={hint}>
      <span className="relative block">
        <input {...p} type={pw && show ? "text" : type} aria-invalid={!!error} className={cx("input", pw && "pr-11")} />
        {pw && <button type="button" onClick={() => setShow(!show)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-muted">{show ? <EyeOff size={17} /> : <Eye size={17} />}</button>}
      </span>
    </Field>
  );
}
export function Select({ label, value, onChange, options, className }: { label?: string; value: string; onChange: (v: string) => void; options: (string | [string, string])[]; className?: string }) {
  const el = (
    <select className={cx("input", className)} value={value} onChange={(e) => onChange(e.target.value)} aria-label={label}>
      {options.map((o) => { const [v, l] = Array.isArray(o) ? o : [o, o]; return <option key={v} value={v}>{l}</option>; })}
    </select>
  );
  return label ? <Field label={label}>{el}</Field> : el;
}
export function Textarea({ label, value, onChange, rows = 3, placeholder, error }: { label: string; value: string; onChange: (v: string) => void; rows?: number; placeholder?: string; error?: string }) {
  return <Field label={label} error={error}><textarea className="input" rows={rows} value={value} placeholder={placeholder} aria-invalid={!!error} onChange={(e) => onChange(e.target.value)} /></Field>;
}
export function SearchBox({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <span className="relative block w-full sm:max-w-xs">
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
      <input className="input !pl-9" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} aria-label={placeholder} />
    </span>
  );
}
export function FileButton({ label, onFile }: { label: string; onFile: (dataUrl: string) => void }) {
  const id = useId();
  const [error, setError] = useState("");
  return (
    <div>
      <input id={id} type="file" accept="image/png,image/jpeg,image/webp" className="peer sr-only" onChange={(e) => {
        const f = e.target.files?.[0]; e.target.value = "";
        if (!f) return;
        if (f.size > 1_500_000) return setError("Choose an image under 1.5 MB.");
        setError("");
        const r = new FileReader(); r.onload = () => onFile(String(r.result)); r.readAsDataURL(f);
      }} />
      <label htmlFor={id} className="btn btn-secondary w-full cursor-pointer peer-focus-visible:outline-2 peer-focus-visible:outline-primary"><Upload size={16} />{label}</label>
      {error && <p className="mt-1 text-xs text-bad" role="alert">{error}</p>}
    </div>
  );
}
export function Switch({ checked, onChange, label, hint }: { checked: boolean; onChange: (v: boolean) => void; label: string; hint?: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex w-full items-center justify-between gap-4 py-2.5 text-left">
      <span><span className="block text-sm font-medium">{label}</span>{hint && <span className="block text-xs text-muted">{hint}</span>}</span>
      <span className={cx("relative h-6 w-11 shrink-0 rounded-full transition-colors", checked ? "bg-primary" : "bg-line-2")}>
        <span className={cx("absolute top-0.5 size-5 rounded-full bg-white shadow transition-all", checked ? "left-[1.375rem]" : "left-0.5")} />
      </span>
    </button>
  );
}
export function Tabs<T extends string>({ value, onChange, items, className }: { value: T; onChange: (v: T) => void; items: [T, string][]; className?: string }) {
  return (
    <div role="tablist" className={cx("inline-flex max-w-full gap-1 overflow-x-auto rounded-xl bg-subtle p-1", className)}>
      {items.map(([v, l]) => <button key={v} type="button" role="tab" aria-selected={v === value} onClick={() => onChange(v)} className={cx("shrink-0 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors", v === value ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink")}>{l}</button>)}
    </div>
  );
}
const tones = { ok: "bg-ok-soft text-ok", warn: "bg-warn-soft text-warn", bad: "bg-bad-soft text-bad", info: "bg-primary-soft text-primary", neutral: "bg-subtle text-muted" };
export function Badge({ tone = "neutral", children }: { tone?: keyof typeof tones; children: ReactNode }) {
  return <span className={cx("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold", tones[tone])}>{children}</span>;
}
export function Avatar({ name, size = 36 }: { name: string; size?: number }) {
  const hues = ["#2448dc", "#0f7553", "#a8480f", "#7a2e8e", "#0b6b84", "#a32652"];
  const c = hues[[...name].reduce((a, ch) => a + ch.charCodeAt(0), 0) % hues.length];
  return <span aria-hidden className="grid shrink-0 place-items-center rounded-full font-semibold text-white" style={{ width: size, height: size, background: c, fontSize: size * 0.36 }}>{initials(name)}</span>;
}
export function Card({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cx("card min-w-0 p-4 sm:p-5", className)}>
      {(title || action) && <div className="mb-4 flex items-center justify-between gap-3"><h2>{title}</h2>{action}</div>}
      {children}
    </section>
  );
}
export function More({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="text-sm font-semibold text-primary hover:underline">{children}</Link>;
}
export function PageHeader({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="min-w-0"><h1>{title}</h1>{text && <p className="mt-1 text-sm text-muted">{text}</p>}</div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}
export function DemoNote({ children }: { children: ReactNode }) {
  return <p className="flex items-start gap-2 text-xs text-muted"><Info size={14} className="mt-0.5 shrink-0" /><span>{children}</span></p>;
}
export function EmptyState({ icon: Icon, title, text, action }: { icon: LucideIcon; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="grid justify-items-center rounded-2xl border border-dashed border-line-2 px-6 py-12 text-center">
      <span className="mb-3 grid size-12 place-items-center rounded-full bg-primary-soft text-primary"><Icon size={22} /></span>
      <h3>{title}</h3><p className="mt-1 max-w-sm text-sm text-muted">{text}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const close = useRef(onClose); close.current = onClose;
  useEffect(() => {
    if (!open) return;
    const before = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") close.current();
      if (e.key !== "Tab" || !ref.current) return;
      const f = ref.current.querySelectorAll<HTMLElement>("button:not(:disabled),input,select,textarea,a[href]");
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", key); document.body.style.overflow = ""; before?.focus(); };
  }, [open]);
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/45 sm:items-center sm:p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
          <motion.div ref={ref} tabIndex={-1} role="dialog" aria-modal="true" aria-label={title} initial={{ y: 24 }} animate={{ y: 0 }} exit={{ y: 24 }} className="max-h-[92dvh] w-full overflow-y-auto rounded-t-2xl border border-line bg-surface p-5 outline-none sm:max-w-lg sm:rounded-2xl" style={{ boxShadow: "var(--shadow)" }}>
            <div className="mb-4 flex items-center justify-between gap-3"><h2>{title}</h2><button type="button" onClick={onClose} className="btn btn-ghost btn-icon btn-sm" aria-label="Close"><X size={18} /></button></div>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
export function Dropdown({ label, trigger, children, className }: { label: string; trigger: ReactNode; children: (close: () => void) => ReactNode; className?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: Event) => { if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", out); document.addEventListener("keydown", out);
    return () => { document.removeEventListener("mousedown", out); document.removeEventListener("keydown", out); };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label={label} aria-expanded={open} onClick={() => setOpen(!open)} className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-subtle">{trigger}</button>
      {open && <div className={cx("rise fixed inset-x-3 top-16 z-50 rounded-xl border border-line bg-surface p-1.5 sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-64", className)} style={{ boxShadow: "var(--shadow)" }}>{children(() => setOpen(false))}</div>}
    </div>
  );
}
