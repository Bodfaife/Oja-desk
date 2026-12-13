"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { uid } from "@/lib/utils";
import type { Customer } from "@/types";
import { Button, Input, Select } from "@/components/ui";

export function CustomerForm({ customer, done }: { customer?: Customer; done: () => void }) {
  const { set, toast } = useStore();
  const [f, setF] = useState({ name: customer?.name ?? "", phone: customer?.phone ?? "", email: customer?.email ?? "", source: customer?.source ?? "WhatsApp" });
  const [err, setErr] = useState<Record<string, string>>({});
  return (
    <form noValidate className="grid gap-4" onSubmit={(e) => {
      e.preventDefault();
      const x: Record<string, string> = {};
      if (!f.name.trim()) x.name = "Enter the customer's name.";
      if (f.phone.replace(/\D/g, "").length < 10) x.phone = "Enter a full phone number.";
      if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) x.email = "Check the email address.";
      setErr(x);
      if (Object.keys(x).length) return;
      set("customers", (l) => customer ? l.map((c) => c.id === customer.id ? { ...c, ...f } : c) : [{ id: uid(), ...f, last: "13 Dec", notes: [], enquiries: [] }, ...l]);
      toast(customer ? "Customer updated" : "Customer added"); done();
    }}>
      <Input label="Full name" value={f.name} error={err.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
      <Input label="Phone number" type="tel" value={f.phone} error={err.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
      <Input label="Email (optional)" type="email" value={f.email} error={err.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
      <Select label="How did they find you?" value={f.source} onChange={(v) => setF({ ...f, source: v })} options={["WhatsApp", "Instagram", "Facebook", "Website", "Walk-in", "Referral"]} />
      <Button type="submit">{customer ? "Save changes" : "Add customer"}</Button>
    </form>
  );
}
