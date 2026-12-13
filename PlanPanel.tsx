"use client";
import { useState } from "react";
import { Check, FileText, Receipt } from "lucide-react";
import { useStore } from "@/lib/store";
import { cx, naira, PLANS } from "@/lib/utils";
import { BRAND } from "@/lib/brand";
import { Badge, Button, Card, DemoNote, Modal } from "@/components/ui";

const payments = [["1 Dec 2026", "HUB-0012"], ["1 Nov 2026", "HUB-0011"], ["1 Oct 2026", "HUB-0010"]];
export function PlanPanel() {
  const { account, products, customers, designs, set, toast } = useStore();
  const [down, setDown] = useState(false);
  const [invoice, setInvoice] = useState<string[] | null>(null);
  const plan = PLANS.find((p) => p.id === account.plan)!;
  const used = designs.filter((d) => d.downloaded).length + 7;
  const usage: [string, number, number | null][] = [["Design credits used", used, plan.credits], ["Products and services", products.length, plan.products], ["Customers saved", customers.length, plan.id === "starter" ? 200 : null]];
  return (
    <div className="grid gap-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Current plan" action={<Badge tone="ok">Active (demo)</Badge>}>
          <p className="font-display text-3xl font-extrabold">{plan.name}</p>
          <p className="text-muted">{naira(plan.price)} a month</p>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm"><div><dt className="text-muted">Next renewal</dt><dd className="font-semibold">1 January 2027</dd></div><div><dt className="text-muted">Credits available</dt><dd className="font-semibold">{Math.max(0, plan.credits - used)} designs</dd></div></dl>
        </Card>
        <Card title="Usage this month">
          <ul className="grid gap-4">{usage.map(([l, v, m]) => <li key={l}><div className="mb-1.5 flex justify-between text-sm"><span>{l}</span><span className="tabular-nums text-muted">{v}{m ? ` of ${m}` : ", unlimited"}</span></div><div className="h-2 rounded-full bg-subtle"><div className="h-2 rounded-full bg-primary" style={{ width: m ? `${Math.min(100, (v / m) * 100)}%` : "12%" }} /></div></li>)}</ul>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {PLANS.map((p) => <article key={p.id} className={cx("card flex flex-col p-5", p.id === plan.id && "!border-2 !border-primary")}>
          <h3>{p.name}, {naira(p.price)} a month</h3>
          <ul className="my-4 grid gap-1.5 text-sm text-muted">{p.features.map((f) => <li key={f} className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-primary" />{f}</li>)}</ul>
          {p.id === plan.id ? <Button variant="secondary" disabled className="mt-auto">Your plan</Button> : p.id === "growth" ? <Button href="/dashboard/billing/checkout?plan=growth" className="mt-auto">Upgrade to Growth</Button> : <Button variant="secondary" className="mt-auto" onClick={() => setDown(true)}>Downgrade to Starter</Button>}
        </article>)}
      </div>
      <Card title="Payments and invoices (sample records)">
        <table className="table stack"><thead><tr><th>Date</th><th>Invoice</th><th>Amount</th><th>Status</th><th><span className="sr-only">View</span></th></tr></thead><tbody>
          {payments.map(([d, no]) => <tr key={no}><td><span className="flex items-center gap-2"><Receipt size={15} className="text-muted" />{d}</span></td><td data-label="Invoice">{no}</td><td data-label="Amount">{naira(5000)}</td><td data-label="Status"><Badge>Sample</Badge></td><td data-label="View"><Button size="sm" variant="ghost" onClick={() => setInvoice([d, no])}><FileText size={15} />View</Button></td></tr>)}
        </tbody></table>
      </Card>
      <Modal open={down} onClose={() => setDown(false)} title="Move to Starter?">
        <p className="text-sm text-muted">You would lose the social inbox, caption assistant and detailed analytics, and keep up to 30 products.</p>
        <div className="mt-5 flex justify-end gap-2"><Button variant="secondary" onClick={() => setDown(false)}>Stay on Growth</Button><Button variant="danger" onClick={() => { set("account", (a) => ({ ...a, plan: "starter" })); setDown(false); toast("Demo plan changed to Starter"); }}>Downgrade</Button></div>
      </Modal>
      <Modal open={!!invoice} onClose={() => setInvoice(null)} title={`Invoice ${invoice?.[1]}`}>
        <div className="rounded-lg border border-line p-4 text-sm"><p className="font-semibold">{BRAND.parent}</p><p className="text-muted">Billed to {account.business}</p><div className="mt-4 flex justify-between border-t border-line pt-3"><span>Growth plan, {invoice?.[0]}</span><b>{naira(5000)}</b></div></div>
        <div className="mt-3"><DemoNote>Sample invoice. It is not proof of payment.</DemoNote></div>
      </Modal>
    </div>
  );
}
