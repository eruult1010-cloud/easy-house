"use client";
import { useState } from "react";
import { contactSchema } from "@/lib/validation";

export default function ContactForm() {
  const [f, setF] = useState({ fullName: "", phone: "", message: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "ok" | "fail" | "nocfg">("idle");
  const set = (k: string, v: string | boolean) => setF((s) => ({ ...s, [k]: v }));
  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const r = contactSchema.safeParse(f);
    if (!r.success) { const er: Record<string, string> = {}; r.error.issues.forEach((i) => (er[String(i.path[0])] ??= i.message)); setErrors(er); return; }
    setErrors({}); setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const j = await res.json().catch(() => ({}));
      setState(res.ok && j.ok ? "ok" : j.code === "not_configured" ? "nocfg" : "fail");
    } catch { setState("fail"); }
  }
  if (state === "ok") return <div role="status" className="py-8 text-center"><div className="text-3xl text-[#1a8a4a]" aria-hidden>✓</div><h3 className="mt-3 text-xl font-extrabold text-navy">Зурвас хүлээн авлаа</h3><p className="mt-2 text-ink/65">Тантай удахгүй холбогдоно.</p></div>;
  const ai = (k: string) => ({ "aria-invalid": !!errors[k] });
  const Err = ({ k }: { k: string }) => (errors[k] ? <p className="mt-1.5 text-sm text-red" role="alert">{errors[k]}</p> : null);
  return (
    <form onSubmit={submit} noValidate className="space-y-5" aria-label="Холбоо барих форм">
      <input type="text" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden value={f.website} onChange={(e) => set("website", e.target.value)} />
      <div><label htmlFor="c-name" className="mb-1.5 block text-sm font-semibold">Нэр *</label><input id="c-name" className="field" autoComplete="name" value={f.fullName} onChange={(e) => set("fullName", e.target.value)} {...ai("fullName")} /><Err k="fullName" /></div>
      <div><label htmlFor="c-phone" className="mb-1.5 block text-sm font-semibold">Утас *</label><input id="c-phone" inputMode="tel" autoComplete="tel" className="field" value={f.phone} onChange={(e) => set("phone", e.target.value)} {...ai("phone")} /><Err k="phone" /></div>
      <div><label htmlFor="c-msg" className="mb-1.5 block text-sm font-semibold">Зурвас *</label><textarea id="c-msg" rows={4} className="field" value={f.message} onChange={(e) => set("message", e.target.value)} {...ai("message")} /><Err k="message" /></div>
      <label className="flex cursor-pointer items-start gap-3 text-sm text-ink/70"><input type="checkbox" className="mt-1 h-4 w-4 accent-[#262a6b]" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} {...ai("consent")} /><span>Миний мэдээллийг зөвхөн хариу өгөх зорилгоор ашиглахыг зөвшөөрч байна. *</span></label><Err k="consent" />
      {state === "nocfg" && <p role="alert" className="bg-[#fff8e6] p-4 text-sm text-[#7a5200]"><b>Зурвас илгээгдээгүй.</b> Зурвасын сан одоогоор холбогдоогүй байна. Дээрх холбоо барих сувгаар шууд хандана уу.</p>}
      {state === "fail" && <p role="alert" className="border border-red/30 bg-red/5 p-4 text-sm text-red">Илгээж чадсангүй. Дахин оролдоно уу.</p>}
      <button className="btn btn-primary" disabled={state === "sending"}>{state === "sending" ? "Илгээж байна…" : "Зурвас илгээх"}</button>
    </form>
  );
}
