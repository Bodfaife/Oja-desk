"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Check, Eye } from "lucide-react";
import { useStore } from "@/lib/store";
import { BRAND } from "@/lib/brand";
import { cx, naira, PLANS, slug } from "@/lib/utils";
import type { PlanId } from "@/types";
import { Button, FileButton, Input, Modal, Select, Textarea } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";
import { templates, type Template } from "@/components/website-builder/templates";
import { SitePreview } from "@/components/website-builder/SitePreview";

const steps = ["Business", "Contact", "Online", "Website", "Plan"];
export default function Onboarding() {
  const { account, site, products, set, toast } = useStore();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [preview, setPreview] = useState<Template | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [f, setF] = useState({ business: "", category: "General retail", description: "", logo: "", phone: account.phone, whatsapp: "", email: account.email, address: "", state: "Lagos", city: "", instagram: "", facebook: "", website: "", template: "market", accent: "#1F6F54", plan: "growth" as PlanId });
  const up = (k: keyof typeof f) => (v: string) => { setF((s) => ({ ...s, [k]: v })); setErrors((e) => ({ ...e, [k]: "" })); };
  const text = (k: keyof typeof f, label: string, placeholder = "", type = "text") => <Input label={label} type={type} placeholder={placeholder} value={f[k]} error={errors[k]} onChange={(e) => up(k)(e.target.value)} />;
  const siteFor = (t: Template) => ({ ...site, template: t.id, accent: f.template === t.id ? f.accent : t.accent, font: t.font, layout: t.layout, name: f.business || "Your business", logo: f.logo, heroTitle: t.title, heroText: f.description || t.text, phone: f.phone, email: f.email, address: f.address || "Your address" });

  function next() {
    const need: (keyof typeof f)[] = step === 0 ? ["business", "description"] : step === 1 ? ["phone", "whatsapp", "email", "address", "city"] : [];
    const bad = Object.fromEntries(need.filter((k) => !f[k].trim()).map((k) => [k, "This is needed to set up your business."]));
    setErrors(bad);
    if (Object.keys(bad).length) return;
    if (step < 4) { setStep(step + 1); window.scrollTo(0, 0); return; }
    const t = templates.find((x) => x.id === f.template)!;
    set("account", (a) => ({ ...a, business: f.business, category: f.category, description: f.description, phone: f.phone, email: f.email, state: f.state, city: f.city, plan: f.plan }));
    set("site", { ...siteFor(t), whatsapp: f.whatsapp, about: f.description, footer: `© ${f.business}`, status: "draft" });
    toast("Your business is set up. Publish your website when ready.");
    router.push("/dashboard");
  }
  return (
    <div className="min-h-dvh">
      <header className="border-b border-line bg-surface"><div className="mx-auto flex h-16 max-w-3xl items-center justify-between px-5"><Logo /><Button variant="ghost" size="sm" href="/dashboard">Skip for now</Button></div></header>
      <main className="mx-auto max-w-3xl px-5 py-8">
        <ol className="grid grid-cols-5 gap-2" aria-label="Progress">
          {steps.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined}><div className={cx("h-1.5 rounded-full transition-colors", i <= step ? "bg-primary" : "bg-line")} /><span className={cx("mt-1.5 block text-xs font-medium", i === step ? "text-ink" : "text-muted")}>{s}</span></li>)}
        </ol>
        <motion.div key={step} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="card mt-6 p-5 sm:p-8">
          <p className="text-sm text-muted">Step {step + 1} of 5</p>
          <h1 className="mb-6 mt-1">{["Tell us about your business", "How can customers reach you?", "Where are you online now?", "Choose how your website looks", "Pick a plan"][step]}</h1>
          {step === 0 && <div className="grid gap-4">
            {text("business", "Business name", "Mama Tee Kitchen")}
            <Select label="Category" value={f.category} onChange={up("category")} options={["General retail", "Fashion and boutique", "Restaurant or food", "Supermarket", "Beauty and salon", "Furniture", "Logistics", "Pharmacy", "Freelance or professional services", "Instagram and WhatsApp vendor", "Other"]} />
            <Textarea label="What do you sell or do?" value={f.description} onChange={up("description")} error={errors.description} placeholder="One or two sentences customers will read." />
            <div className="flex items-center gap-4">{f.logo
              // eslint-disable-next-line @next/next/no-img-element
              ? <img src={f.logo} alt="Your logo" className="size-16 rounded-xl border border-line object-cover" /> : <span className="grid size-16 place-items-center rounded-xl bg-subtle text-xs text-muted">Logo</span>}<FileButton label="Upload logo (optional)" onFile={up("logo")} /></div>
          </div>}
          {step === 1 && <div className="grid gap-4 sm:grid-cols-2">
            {text("phone", "Phone number", "0801 234 5678", "tel")}{text("whatsapp", "WhatsApp number", "0801 234 5678", "tel")}
            <div className="sm:col-span-2">{text("email", "Business email", "", "email")}</div>
            <div className="sm:col-span-2">{text("address", "Business address", "Shop number and street")}</div>
            <Select label="State" value={f.state} onChange={up("state")} options={"Abia,Adamawa,Akwa Ibom,Anambra,Bauchi,Bayelsa,Benue,Borno,Cross River,Delta,Ebonyi,Edo,Ekiti,Enugu,FCT Abuja,Gombe,Imo,Jigawa,Kaduna,Kano,Katsina,Kebbi,Kogi,Kwara,Lagos,Nasarawa,Niger,Ogun,Ondo,Osun,Oyo,Plateau,Rivers,Sokoto,Taraba,Yobe,Zamfara".split(",")} />
            {text("city", "City", "Ikeja")}
          </div>}
          {step === 2 && <div className="grid gap-4"><p className="-mt-3 text-sm text-muted">All optional. Add what you already use.</p>{text("instagram", "Instagram", "@yourshop")}{text("facebook", "Facebook page", "facebook.com/yourshop")}{text("website", "Existing website", "https://")}</div>}
          {step === 3 && <>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {templates.map((t) => (
                <div key={t.id} className={cx("overflow-hidden rounded-xl border-2", f.template === t.id ? "border-primary" : "border-line")}>
                  <button type="button" aria-pressed={f.template === t.id} aria-label={`Choose ${t.name}`} onClick={() => setF((s) => ({ ...s, template: t.id, accent: t.accent }))} className="relative block h-36 w-full overflow-hidden text-left"><div className="pointer-events-none w-[200%] origin-top-left scale-50" inert><SitePreview site={siteFor(t)} products={products} /></div>{f.template === t.id && <span className="absolute right-2 top-2 grid size-6 place-items-center rounded-full bg-primary text-on-primary"><Check size={14} /></span>}</button>
                  <div className="flex items-center justify-between gap-1 border-t border-line p-2.5"><span className="min-w-0"><b className="block text-sm">{t.name}</b><span className="block truncate text-xs text-muted">{t.category}</span></span><button type="button" className="btn btn-ghost btn-sm btn-icon" aria-label={`Preview ${t.name}`} onClick={() => setPreview(t)}><Eye size={16} /></button></div>
                </div>
              ))}
            </div>
            <p className="mb-2 mt-6 text-sm font-medium">Colour</p>
            <div className="flex flex-wrap gap-2">{["#1F6F54", "#1E3A8A", "#A63D1F", "#9D3C6B", "#7A4B25", "#C2410C", "#1C1917"].map((c) => <button type="button" key={c} aria-label={`Colour ${c}`} aria-pressed={f.accent === c} onClick={() => up("accent")(c)} className={cx("size-9 rounded-full border-2 border-surface", f.accent === c && "ring-2 ring-primary")} style={{ background: c }} />)}</div>
            <p className="mt-4 text-sm text-muted">Your address will be <b className="text-ink">{slug(f.business)}.{BRAND.domain}</b></p>
          </>}
          {step === 4 && <div className="grid gap-3 sm:grid-cols-2">{PLANS.map((p) => (
            <button type="button" key={p.id} aria-pressed={f.plan === p.id} onClick={() => up("plan")(p.id)} className={cx("rounded-xl border-2 p-5 text-left", f.plan === p.id ? "border-primary bg-primary-soft" : "border-line")}>
              <b>{p.name}</b><span className="mt-2 block font-display text-2xl font-extrabold">{naira(p.price)}<span className="text-sm font-medium text-muted"> a month</span></span>
              <ul className="mt-3 grid gap-1.5 text-sm text-muted">{p.features.map((x) => <li key={x} className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-primary" />{x}</li>)}</ul>
            </button>))}<p className="text-xs text-muted sm:col-span-2">You will not be charged in this preview.</p></div>}
          <div className="mt-8 flex justify-between gap-3">
            <Button variant="secondary" disabled={step === 0} onClick={() => setStep(step - 1)}>Back</Button>
            <Button onClick={next}>{step === 4 ? "Finish setup" : "Continue"}</Button>
          </div>
        </motion.div>
      </main>
      <Modal open={!!preview} onClose={() => setPreview(null)} title={`${preview?.name} template`}>
        {preview && <><div className="max-h-[55dvh] overflow-y-auto rounded-lg border border-line"><SitePreview site={siteFor(preview)} products={products} /></div><Button className="mt-4 w-full" onClick={() => { setF((s) => ({ ...s, template: preview.id, accent: preview.accent })); setPreview(null); }}>Use this template</Button></>}
      </Modal>
    </div>
  );
}
