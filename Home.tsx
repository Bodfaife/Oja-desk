"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { BarChart3, Check, Globe, Megaphone, Menu, MessageSquare, Minus, Palette, Plus, Users, X } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { cx, naira, PLANS, slug } from "@/lib/utils";
import { demoDesigns, demoProducts, demoSite, visitors } from "@/data/demo";
import { Button } from "@/components/ui";
import { Logo } from "@/components/layout/Logo";
import { ThemeButton } from "@/components/layout/AppShell";
import { SitePreview } from "@/components/website-builder/SitePreview";
import { Poster } from "@/components/graphics-studio/Poster";
import { AreaChart, dayLabels } from "@/components/analytics/charts";

const links: [string, string][] = [["features", "Features"], ["how", "How it works"], ["pricing", "Pricing"], ["about", "About"]];
const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
/** Add real, permissioned customer quotes and figures here. The section switches over automatically. */
const testimonials: { quote: string; name: string; business: string }[] = [];
const faqs: [string, string][] = [
  ["Do I need to know how to code?", "No. You choose a template, type your details, add photos and publish."],
  ["What will my website address be?", `It starts with your business name, like yourshop.${BRAND.domain}.`],
  ["How will I pay?", "Plans are billed monthly in naira. Card, bank transfer and USSD payments are planned through Paystack. Payments are not switched on in this preview."],
  ["Can I manage WhatsApp and Instagram messages here?", "The inbox is designed for that. Each channel has to be connected and approved through its official business tools, and those connections are not live yet."],
  ["Does it work on my phone?", "Yes. Every screen, including the website editor, is designed for phones as well as computers."],
  ["Can I change plans?", "You can move between Starter and Growth from Billing. The change applies from your next renewal."],
];

function Feature({ icon: Icon, title, text, children, className }: { icon: typeof Globe; title: string; text: string; children?: React.ReactNode; className?: string }) {
  return (
    <article className={cx("card flex flex-col overflow-hidden p-6", className)}>
      <Icon size={22} className="text-primary" />
      <h3 className="mt-4 !text-lg">{title}</h3>
      <p className="mt-2 max-w-md text-sm text-muted">{text}</p>
      {children && <div className="mt-auto pt-6">{children}</div>}
    </article>
  );
}

export function Home() {
  const [menu, setMenu] = useState(false);
  const [name, setName] = useState("");
  const [faq, setFaq] = useState(0);
  const site = { ...demoSite, name: name.trim() || "GreenLeaf Stores", sections: { ...demoSite.sections, services: false, about: false, location: false } };
  const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
  return (
    <div className="overflow-x-clip bg-surface">
      <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur">
        <div className={cx(wrap, "flex h-16 items-center justify-between gap-3")}>
          <Logo />
          <nav className="hidden gap-7 text-sm font-medium text-muted lg:flex">{links.map(([id, l]) => <button type="button" key={id} onClick={() => jump(id)} className="hover:text-ink">{l}</button>)}</nav>
          <div className="flex items-center gap-1.5">
            <ThemeButton />
            <Link href="/login" className="btn btn-ghost !hidden sm:!inline-flex">Log in</Link>
            <Link href="/signup" className="btn btn-primary !hidden min-[430px]:!inline-flex">Get started</Link>
            <button type="button" className="btn btn-ghost btn-icon lg:!hidden" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        <AnimatePresence>
          {menu && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden border-t border-line lg:hidden">
              <div className="grid gap-1 p-4">
                {links.map(([id, l]) => <button type="button" key={id} className="rounded-lg px-3 py-2.5 text-left font-medium hover:bg-subtle" onClick={() => { setMenu(false); setTimeout(() => jump(id), 250); }}>{l}</button>)}
                <Button href="/login" variant="secondary">Log in</Button><Button href="/signup">Get started</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section className={cx(wrap, "grid items-center gap-12 pb-16 pt-12 lg:grid-cols-[1.05fr_.95fr] lg:pt-20")}>
          <div className="rise">
            <h1 className="!text-[2.6rem] !font-extrabold !leading-[1.04] !tracking-[-.035em] sm:!text-6xl"><span className="block">Everything your business needs.</span> <span className="block">All in one place.</span></h1>
            <p className="mt-6 max-w-xl text-lg text-muted">Build your website, create stunning promotional graphics, manage customers and grow your business from one simple platform.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/signup" size="lg">Get started</Button>
              <Button variant="secondary" size="lg" onClick={() => jump("features")}>Explore features</Button>
            </div>
            <div className="mt-10 max-w-md">
              <label htmlFor="bn" className="text-sm font-semibold">Type your business name to see it online</label>
              <input id="bn" className="input mt-2 !min-h-12" placeholder="e.g. Mama Tee Kitchen" value={name} maxLength={28} onChange={(e) => setName(e.target.value)} />
              <p className="mt-2 truncate text-sm text-muted">Your address: <b className="text-primary">{slug(site.name)}.{BRAND.domain}</b></p>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[340px]">
            <div aria-hidden className="absolute -inset-x-6 bottom-10 top-16 -z-0 rounded-[2.5rem] bg-primary sm:-inset-x-12" />
            <div className="relative overflow-hidden rounded-[2.2rem] border-[9px] border-[#0e1629] bg-white shadow-2xl"><div className="h-[540px] overflow-hidden" inert><SitePreview site={site} products={demoProducts} /></div></div>
            <div className="absolute -left-3 bottom-16 w-56 rounded-2xl rounded-bl-sm border border-line bg-surface p-3 shadow-xl sm:-left-20">
              <p className="text-xs text-muted">New enquiry, 9:42 am</p>
              <p className="mt-1 text-sm font-semibold">Hi, is the blender still available?</p>
            </div>
          </div>
        </section>

        <section className={cx(wrap, "pb-20")} aria-label="Product preview">
          <div className="rounded-3xl border border-line bg-bg p-3 sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h2 className="!text-xl">Good morning, GreenLeaf Stores</h2><span className="text-xs text-muted">Product preview with demonstration data</span></div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[["Website visitors", "1,441"], ["Customer enquiries", "47"], ["Products listed", "8"], ["Unread messages", "3"]].map(([l, v]) => <div key={l} className="card p-4"><p className="text-xs text-muted">{l}</p><p className="mt-1 font-display text-2xl font-extrabold">{v}</p></div>)}
            </div>
            <div className="mt-3 grid gap-3 lg:grid-cols-[1.7fr_1fr]">
              <div className="card min-w-0 p-4"><h3 className="mb-3">Website visitors, last 30 days</h3><AreaChart values={visitors} labels={dayLabels(30)} unit="visitors" height={190} /></div>
              <div className="card p-4"><h3 className="mb-2">Recent enquiries</h3>{[["Amaka M.", "Hi, is the new blender available?"], ["Tobi O.", "Do you deliver to Lekki?"], ["Emeka K.", "I'd like to make a bulk order."]].map(([n, t]) => <div key={n} className="border-b border-line py-3 last:border-0"><p className="text-sm font-semibold">{n}</p><p className="truncate text-sm text-muted">{t}</p></div>)}</div>
            </div>
          </div>
        </section>

        <section className="border-y border-line bg-bg py-14">
          <div className={wrap}>
            {testimonials.length ? (
              <div className="grid gap-4 md:grid-cols-3">{testimonials.map((t) => <blockquote key={t.name} className="card p-6"><p>“{t.quote}”</p><footer className="mt-4 text-sm text-muted">{t.name}, {t.business}</footer></blockquote>)}</div>
            ) : (
              <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] lg:items-center">
                <h2 className="!text-2xl">Made for the businesses on your street</h2>
                <ul className="flex flex-wrap gap-2">{["Boutiques", "Food vendors", "Supermarkets", "Beauty salons", "Furniture makers", "Pharmacies", "Logistics", "Freelancers", "Instagram and WhatsApp sellers"].map((b) => <li key={b} className="rounded-full border border-line-2 bg-surface px-4 py-2 text-sm font-medium">{b}</li>)}</ul>
              </div>
            )}
          </div>
        </section>

        <section id="features" className={cx(wrap, "scroll-mt-20 py-20")}>
          <h2 className="max-w-xl !text-3xl sm:!text-4xl">One login instead of five apps</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-6">
            <Feature className="md:col-span-3" icon={Globe} title="Business website builder" text="Pick a template for your trade, add your products and publish a site that works on any phone.">
              <div className="rounded-xl bg-subtle p-4 text-sm"><span className="text-muted">https://</span><b>{slug(site.name)}</b><span className="text-muted">.{BRAND.domain}</span></div>
            </Feature>
            <Feature className="md:col-span-3" icon={Palette} title="Graphics Studio" text="Change the words and photo, then download a sharp square graphic for your status or feed.">
              <div className="grid grid-cols-3 gap-3">{demoDesigns.map((d) => <Poster key={d.id} d={d} business="GreenLeaf" className="w-full rounded-lg" />)}</div>
            </Feature>
            <Feature className="md:col-span-2" icon={MessageSquare} title="Social inbox" text="One queue for WhatsApp, Instagram and Facebook enquiries, designed to work once your channels are connected." />
            <Feature className="md:col-span-2" icon={Users} title="Customer management" text="Keep numbers, notes and follow-up dates so a promising buyer is not forgotten." />
            <Feature className="md:col-span-2" icon={BarChart3} title="Business analytics" text="See how many people visit, where they come from and which products they look at." />
            <Feature className="md:col-span-6" icon={Megaphone} title="Marketing tools" text="Draft captions, plan promotions around paydays and festive seasons, and keep your posts on a calendar." />
          </div>
        </section>

        <section id="how" className="scroll-mt-20 border-y border-line bg-bg py-20">
          <div className={wrap}>
            <h2 className="!text-3xl">How it works</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-4">
              {[["Create your account", "Sign up with your email and phone number."], ["Set up your business", "Add your name, logo, contacts and category."], ["Launch your website", "Choose a template, preview it and publish."], ["Manage and grow your business", "Reply to enquiries, post promotions and watch your numbers."]].map(([t, d], i) => (
                <li key={t} className="border-t-2 border-primary pt-4"><span className="font-display text-sm font-bold text-primary">Step {i + 1}</span><h3 className="mt-2 !text-lg">{t}</h3><p className="mt-2 text-sm text-muted">{d}</p></li>
              ))}
            </ol>
          </div>
        </section>

        <section id="pricing" className={cx(wrap, "scroll-mt-20 py-20")}>
          <h2 className="!text-3xl">Simple monthly pricing</h2>
          <p className="mt-2 text-muted">In naira. No setup fee.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:max-w-4xl">
            {PLANS.map((p) => (
              <article key={p.id} className={cx("card flex flex-col p-7", p.id === "growth" && "!border-2 !border-primary")}>
                <div className="flex items-center justify-between"><h3 className="!text-xl">{p.name}</h3>{p.id === "growth" && <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold text-[#241600]">Most tools</span>}</div>
                <p className="mt-4"><span className="font-display text-4xl font-extrabold">{naira(p.price)}</span> <span className="text-muted">a month</span></p>
                <p className="mt-2 text-sm text-muted">{p.blurb}</p>
                <ul className="my-6 grid gap-2.5 text-sm">{p.features.map((f) => <li key={f} className="flex gap-2.5"><Check size={17} className="mt-0.5 shrink-0 text-primary" />{f}</li>)}</ul>
                <Button href={`/signup?plan=${p.id}`} variant={p.id === "growth" ? "primary" : "secondary"} size="lg" className="mt-auto">Choose {p.name}</Button>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-y border-line bg-bg py-20">
          <div className={cx(wrap, "grid gap-10 lg:grid-cols-2")}>
            <div><h2 className="!text-3xl">About us</h2><p className="mt-4 max-w-md text-muted">{BRAND.name} is an independent product by {BRAND.parent}. We are building it for Nigerian small businesses first, where most selling already happens on phones and in chats, with other African markets to follow.</p></div>
            <div>
              <h2 className="mb-3 !text-xl">Questions people ask</h2>
              {faqs.map(([q, a], i) => (
                <div key={q} className="border-b border-line">
                  <button type="button" aria-expanded={faq === i} onClick={() => setFaq(faq === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 py-4 text-left font-semibold">{q}{faq === i ? <Minus size={18} className="shrink-0" /> : <Plus size={18} className="shrink-0" />}</button>
                  <AnimatePresence initial={false}>{faq === i && <motion.p initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden text-sm text-muted"><span className="block pb-4">{a}</span></motion.p>}</AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className={cx(wrap, "py-20")}>
          <div className="rounded-3xl bg-primary px-6 py-14 text-center text-on-primary sm:px-12">
            <h2 className="!text-3xl sm:!text-4xl">{BRAND.tagline}</h2>
            <p className="mx-auto mt-3 max-w-lg opacity-90">Set up your business today and have a website you can share before closing time.</p>
            <Link href="/signup" className="btn btn-lg mt-7 bg-surface text-ink">Get started</Link>
          </div>
        </section>
      </main>
      <footer className="border-t border-line py-10">
        <div className={cx(wrap, "flex flex-wrap justify-between gap-6 text-sm")}>
          <div><Logo /><p className="mt-3 text-muted">A product of {BRAND.parent}.</p></div>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-muted">{links.map(([id, l]) => <button type="button" key={id} onClick={() => jump(id)} className="hover:text-ink">{l}</button>)}<Link href="/login">Log in</Link><Link href="/signup">Sign up</Link></nav>
        </div>
      </footer>
    </div>
  );
}
