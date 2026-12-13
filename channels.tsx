"use client";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { Badge, Button, DemoNote, Modal } from "@/components/ui";

export type ChannelState = "connected" | "none" | "expired" | "setup";
const info: Record<ChannelState, ["ok" | "neutral" | "bad" | "warn", string, string]> = { connected: ["ok", "Connected", "Manage"], none: ["neutral", "Not connected", "Connect"], expired: ["bad", "Connection expired", "Reconnect"], setup: ["warn", "Setup required", "Finish setup"] };
const channels: [string, ChannelState, string[]][] = [
  ["WhatsApp", "setup", ["Have a WhatsApp Business account and a phone number for it.", "Verify your business with Meta.", "Approve access for this app."]],
  ["Instagram", "expired", ["Switch to a professional Instagram account.", "Link it to your Facebook Page.", "Approve message access."]],
  ["Facebook", "none", ["Be an admin of your Facebook Page.", "Sign in with Facebook.", "Choose the Page and approve message access."]],
];
export function ChannelList() {
  const { toast } = useStore();
  const [open, setOpen] = useState<string | null>(null);
  const c = channels.find((x) => x[0] === open);
  return (
    <>
      <ul className="grid gap-2">
        {channels.map(([name, state]) => <li key={name} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line p-3"><span><b className="mr-2 text-sm">{name}</b><Badge tone={info[state][0]}>{info[state][1]}</Badge></span><Button size="sm" variant="secondary" onClick={() => setOpen(name)}>{info[state][2]}</Button></li>)}
      </ul>
      <div className="mt-3"><DemoNote>Connection states are examples. No channel is linked to a real account yet.</DemoNote></div>
      <Modal open={!!c} onClose={() => setOpen(null)} title={`Set up ${c?.[0]}`}>
        <ol className="grid list-decimal gap-3 pl-5 text-sm">{c?.[2].map((s) => <li key={s}>{s}</li>)}</ol>
        <p className="mt-4 rounded-lg bg-warn-soft p-3 text-sm text-warn">The {c?.[0]} integration hasn't been built yet, so there is nothing to authorise today.</p>
        <Button className="mt-4 w-full" onClick={() => { toast(`We'll note that you want ${c?.[0]} (demo)`); setOpen(null); }}>Tell me when it's ready</Button>
      </Modal>
    </>
  );
}
