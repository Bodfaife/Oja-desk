"use client";
import { useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, MailCheck } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { useStore } from "@/lib/store";
import { Button, DemoNote, Input } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";

export function AuthFrame({ title, text, children }: { title: string; text: ReactNode; children: ReactNode }) {
  return (
    <div className="grid min-h-dvh bg-surface lg:grid-cols-[5fr_6fr]">
      <aside className="hidden flex-col justify-between bg-[#14205c] p-12 text-white lg:flex">
        <span className="font-display text-lg font-extrabold">{BRAND.name}</span>
        <div>
          <p className="font-display text-4xl font-extrabold leading-tight tracking-tight">{BRAND.tagline}</p>
          <ul className="mt-8 grid max-w-sm gap-3 text-sm">
            {["Your website, ready to share", "Graphics for every sale and new arrival", "Every customer and follow-up in one list"].map((t) => <li key={t} className="flex gap-3 rounded-xl bg-white/10 p-4"><CheckCircle2 size={18} className="shrink-0 text-[#f2a93b]" />{t}</li>)}
          </ul>
        </div>
        <p className="text-sm text-white/70">A product of {BRAND.parent}</p>
      </aside>
      <main className="flex flex-col p-5 sm:p-10">
        <div className="lg:invisible"><Logo /></div>
        <div className="m-auto w-full max-w-sm py-10">
          <h1 className="!text-3xl">{title}</h1>
          <p className="mb-7 mt-2 text-sm text-muted">{text}</p>
          {children}
        </div>
      </main>
    </div>
  );
}
const emailOk = (v: string) => /^\S+@\S+\.\S+$/.test(v);
type Mode = "signup" | "login" | "forgot" | "reset";

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const { set, toast } = useStore();
  const [v, setV] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [err, setErr] = useState<Partial<typeof v>>({});
  const [state, setState] = useState<"idle" | "loading" | "failed" | "done">("idle");
  const bind = (k: keyof typeof v) => ({ value: v[k], error: err[k], onChange: (e: React.ChangeEvent<HTMLInputElement>) => { setV({ ...v, [k]: e.target.value }); setErr({ ...err, [k]: undefined }); setState("idle"); } });
  function submit(e: FormEvent) {
    e.preventDefault();
    const x: Partial<typeof v> = {};
    if (mode === "signup" && v.name.trim().split(/\s+/).length < 2) x.name = "Enter your first and last name.";
    if (mode !== "reset" && !emailOk(v.email)) x.email = "Enter an email like name@example.com.";
    if (mode === "signup" && !/^(\+?234|0)[789]\d{9}$/.test(v.phone.replace(/[\s-]/g, ""))) x.phone = "Enter a Nigerian number, e.g. 0801 234 5678.";
    if (mode !== "forgot" && v.password.length < 8) x.password = "Use at least 8 characters.";
    if ((mode === "signup" || mode === "reset") && v.confirm !== v.password) x.confirm = "The passwords don't match.";
    setErr(x);
    if (Object.keys(x).length) return;
    setState("loading");
    setTimeout(() => {
      if (mode === "login" && v.email.startsWith("wrong")) return setState("failed");
      setState("done");
      if (mode === "signup") { set("account", (a) => ({ ...a, fullName: v.name, email: v.email, phone: v.phone })); router.push("/verify-email"); }
      if (mode === "login") { toast("Signed in to the demo workspace"); router.push("/dashboard"); }
    }, 800);
  }
  if (state === "done" && mode === "forgot") return <Done icon={<MailCheck />} title="Check your email" text={`If an account exists for ${v.email}, a reset link would be sent to it.`}><Button href="/reset-password" className="w-full">Continue to reset (demo)</Button></Done>;
  if (state === "done" && mode === "reset") return <Done icon={<CheckCircle2 />} title="Password updated" text="You can now log in with your new password."><Button href="/login" className="w-full">Go to log in</Button></Done>;
  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      {state === "failed" && <p role="alert" className="flex gap-2 rounded-lg bg-bad-soft p-3 text-sm text-bad"><AlertCircle size={18} className="shrink-0" />That email and password don't match. Check them or reset your password.</p>}
      {mode === "signup" && <Input label="Full name" autoComplete="name" placeholder="Adaeze Okafor" {...bind("name")} />}
      {mode !== "reset" && <Input label="Email" type="email" autoComplete="email" placeholder="you@example.com" {...bind("email")} />}
      {mode === "signup" && <Input label="Phone number" type="tel" autoComplete="tel" placeholder="0801 234 5678" {...bind("phone")} />}
      {mode !== "forgot" && <Input label={mode === "reset" ? "New password" : "Password"} type="password" autoComplete={mode === "login" ? "current-password" : "new-password"} hint={mode === "login" ? undefined : "At least 8 characters"} {...bind("password")} />}
      {(mode === "signup" || mode === "reset") && <Input label="Confirm password" type="password" autoComplete="new-password" {...bind("confirm")} />}
      {mode === "login" && <Link href="/forgot-password" className="justify-self-end text-sm font-semibold text-primary">Forgot password?</Link>}
      <Button type="submit" size="lg" loading={state === "loading"}>{{ signup: "Create account", login: "Log in", forgot: "Send reset link", reset: "Update password" }[mode]}</Button>
      <DemoNote>Demo only: nothing is sent to a server and no password is stored.{mode === "login" && " Use wrong@example.com to see the error state."}</DemoNote>
      <p className="text-center text-sm text-muted">
        {mode === "signup" ? <>Have an account? <Link href="/login" className="font-semibold text-primary">Log in</Link></> : mode === "login" ? <>New here? <Link href="/signup" className="font-semibold text-primary">Create an account</Link></> : <Link href="/login" className="font-semibold text-primary">Back to log in</Link>}
      </p>
    </form>
  );
}
function Done({ icon, title, text, children }: { icon: ReactNode; title: string; text: string; children: ReactNode }) {
  return <div className="rise grid gap-3 rounded-2xl border border-line p-6 text-center"><span className="mx-auto grid size-12 place-items-center rounded-full bg-ok-soft text-ok">{icon}</span><h2>{title}</h2><p className="text-sm text-muted">{text}</p>{children}</div>;
}
export function Verify() {
  const { account, toast } = useStore();
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <AuthFrame title="Verify your email" text={<>Enter the 6-digit code for <b className="text-ink">{account.email}</b>.</>}>
      <form className="grid gap-4" onSubmit={(e) => { e.preventDefault(); if (code.length !== 6) return setError("Enter all 6 digits."); setBusy(true); setTimeout(() => { toast("Email verified (demo)"); router.push("/onboarding"); }, 700); }}>
        <Input label="Verification code" inputMode="numeric" autoComplete="one-time-code" value={code} error={error} placeholder="123456" onChange={(e) => { setCode(e.target.value.replace(/\D/g, "").slice(0, 6)); setError(""); }} />
        <Button type="submit" size="lg" loading={busy}>Verify email</Button>
        <Button variant="ghost" onClick={() => toast("Demo: no email is sent. Enter any 6 digits.")}>Send a new code</Button>
        <DemoNote>No email is sent in this preview. Any 6 digits work.</DemoNote>
      </form>
    </AuthFrame>
  );
}
