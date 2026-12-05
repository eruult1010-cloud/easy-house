"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { allOptions, optionGroups } from "@/data/options";
import type { Pricing } from "@/data/pricing";
import { mnt, product } from "@/data/product";
import type { Contact } from "@/data/site";
import { quote } from "@/lib/calc";
import { useConfig } from "@/lib/store";
import { orderSchema } from "@/lib/validation";

type Status = "idle" | "submitting" | "success" | "error" | "not_configured";

export default function OrderForm({ pricing, contact }: { pricing: Pricing; contact: Contact }) {
  const cfg = useConfig();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [f, setF] = useState({ fullName: "", phone: "", email: "", location: "", comments: "", consent: false, website: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [ref, setRef] = useState<string | null>(null);
  const [serverMsg, setServerMsg] = useState("");
  const set = (k: string, v: string | boolean) => setF((s) => ({ ...s, [k]: v }));

  const selected = mounted ? cfg.selected : [];
  const region = mounted ? cfg.region : "ub";
  const installOn = mounted ? cfg.installOn : true;
  const q = quote(pricing, selected, region, installOn);

  async function submit(ev: React.FormEvent) {
    ev.preventDefault();
    const r = orderSchema.safeParse({ ...f, region, installOn, options: selected });
    if (!r.success) {
      const e: Record<string, string> = {}; for (const i of r.error.issues) e[String(i.path[0])] ??= i.message;
      setErrors(e); setTimeout(() => document.querySelector<HTMLElement>("[aria-invalid=true]")?.focus(), 0); return;
    }
    setErrors({}); setStatus("submitting");
    try {
      const res = await fetch("/api/orders", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...r.data, website: f.website }) });
      const j = await res.json().catch(() => ({}));
      if (res.ok && j.ok) { setRef(j.ref); setStatus("success"); }
      else if (j.code === "not_configured") { setServerMsg(j.message); setStatus("not_configured"); }
      else if (j.code === "validation") { setErrors(Object.fromEntries(Object.entries(j.errors ?? {}).map(([k, v]) => [k, (v as string[])[0]]))); setStatus("idle"); }
      else { setServerMsg(j.message ?? "Алдаа гарлаа."); setStatus("error"); }
    } catch { setServerMsg("Сүлжээний алдаа. Холболтоо шалгаад дахин оролдоно уу."); setStatus("error"); }
  }

  const optLabels = selected.map((id) => allOptions.find((o) => o.id === id)?.label).filter(Boolean) as string[];
  const summaryText = [`Бүтээгдэхүүн: ${product.fullName}`, `Байршил: ${region === "ub" ? "Улаанбаатар" : "Орон нутаг"} — ${f.location}`, `Угсралт: ${installOn ? "шаардлагатай" : "шаардлагагүй"}`, optLabels.length && `Нэмэлт: ${optLabels.join(", ")}`, `Урьдчилсан нийт (суурь ${mnt(q.base)}-өөс эхлэн + хүргэлт ${mnt(q.delivery)}): ${mnt(q.total)}`, `Нэр: ${f.fullName}`, `Утас: ${f.phone}`, f.comments && `Тайлбар: ${f.comments}`].filter(Boolean).join("\n");

  const Summary = () => (
    <aside className="border border-line bg-white p-6 lg:sticky lg:top-24" aria-label="Захиалгын хураангуй">
      <h2 className="font-display text-lg font-extrabold text-navy">Захиалгын хураангуй</h2>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between gap-4"><dt className="text-ink/60">Бүтээгдэхүүн</dt><dd className="text-right font-semibold">EASY HOUSE 6 × 3 м</dd></div>
        <div className="flex justify-between gap-4"><dt className="text-ink/60">Тохиргоо</dt><dd className="text-right">{optLabels.length ? optLabels.join(", ") : "Стандарт"}</dd></div>
        <div className="flex justify-between gap-4 border-t border-line pt-2"><dt className="text-ink/60">Суурь үнэ</dt><dd className="font-semibold">{mnt(q.base)}</dd></div>
        {q.priced.map((p) => <div key={p.label} className="flex justify-between gap-4"><dt className="text-ink/60">{p.label}</dt><dd>+{mnt(p.priceMNT)}</dd></div>)}
        <div className="flex justify-between gap-4"><dt className="text-ink/60">{region === "ub" ? "Хүргэлт · Улаанбаатар" : "Хүргэлт · орон нутаг"}</dt><dd>+{mnt(q.delivery)}</dd></div>
        <div className="flex justify-between gap-4"><dt className="text-ink/60">Угсралт</dt><dd>{!installOn ? "—" : q.installIncluded ? "багцад багтсан" : `+${mnt(q.installation)}`}</dd></div>
      </dl>
      <div className="mt-4 flex items-end justify-between border-t border-line pt-4"><span className="text-sm text-ink/60">Урьдчилсан нийт (-өөс эхлэн)</span><span className="font-display text-2xl font-extrabold text-navy">{mnt(q.total)}</span></div>
      <p className="mt-3 text-xs text-ink/55">Хүргэлт, угсралттай жишиг үнэ — {mnt(q.package)} (жишээ дүн; суурь үнэ биш). Эцсийн үнийг компани захиалгыг баталгаажуулахад мэдэгдэнэ.</p>
      {q.unpriced.length > 0 && <p className="mt-2 text-xs text-ink/55">Үнэ лавлах: {q.unpriced.join(", ")}</p>}
      <p className="mt-2 text-xs text-ink/55">Хүргэлтийн төлбөр суурь үнэнд ороогүй, тусад нь нэмэгдсэн. Угсралт: {q.installIncluded ? "жишиг багцад багтсан." : "тусад нь тооцогдоно."}</p>
      <Link href="/#configurator" className="mt-4 inline-block text-sm font-semibold text-navy underline underline-offset-4">Тохиргоо өөрчлөх</Link>
    </aside>
  );

  if (status === "success") {
    return (
      <div className="mx-auto max-w-2xl border border-line bg-white p-8 text-center sm:p-12" role="status">
        <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-[#e7f7ee] text-3xl text-[#1a8a4a]" aria-hidden>✓</div>
        <h2 className="mt-6 text-3xl font-extrabold text-navy">Захиалгын хүсэлт хүлээн авлаа</h2>
        {ref && <p className="mt-4 text-sm text-ink/55">Лавлах дугаар</p>}
        {ref && <p className="font-mono text-2xl font-bold tracking-wider text-navy">{ref}</p>}
        <p className="mt-5 leading-relaxed text-ink/65">Манай төлөөлөгч таны утсаар холбогдож, үнэ болон нөхцөлийг баталгаажуулна. Энэ нь баталгаажсан захиалга биш, урьдчилсан хүсэлт юм.</p>
        <pre className="mt-6 whitespace-pre-wrap bg-paper p-4 text-left font-sans text-sm text-ink/75">{summaryText}</pre>
        <Link href="/" className="btn btn-primary mt-8">Нүүр хуудас руу</Link>
      </div>
    );
  }
  const Err = ({ k }: { k: string }) => errors[k] ? <p className="mt-1.5 text-sm text-red" role="alert">{errors[k]}</p> : null;
  const ai = (k: string) => ({ "aria-invalid": !!errors[k] });

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.5fr_1fr]">
      <form onSubmit={submit} noValidate className="space-y-6" aria-label="Захиалгын хүсэлтийн форм">
        <input type="text" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} className="hidden" aria-hidden />
        <div className="grid gap-5 sm:grid-cols-2">
          <div><label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold">Нэр *</label><input id="fullName" className="field" autoComplete="name" value={f.fullName} onChange={(e) => set("fullName", e.target.value)} {...ai("fullName")} /><Err k="fullName" /></div>
          <div><label htmlFor="phone" className="mb-1.5 block text-sm font-semibold">Утасны дугаар *</label><input id="phone" inputMode="tel" autoComplete="tel" placeholder="99112233" className="field" value={f.phone} onChange={(e) => set("phone", e.target.value)} {...ai("phone")} /><Err k="phone" /></div>
        </div>
        <div><label htmlFor="email" className="mb-1.5 block text-sm font-semibold">И-мэйл <span className="font-normal text-ink/45">(заавал биш)</span></label><input id="email" type="email" autoComplete="email" className="field" value={f.email} onChange={(e) => set("email", e.target.value)} {...ai("email")} /><Err k="email" /></div>
        <fieldset>
          <legend className="mb-1.5 text-sm font-semibold">Байршил *</legend>
          <div className="grid grid-cols-2 gap-2">
            {([["ub", "Улаанбаатар"], ["rural", "Орон нутаг / аймаг"]] as const).map(([id, label]) => (
              <label key={id} className={`cursor-pointer border p-3 text-center text-sm font-semibold transition ${region === id ? "border-navy bg-navy text-white" : "border-line hover:border-navy/40"}`}>
                <input type="radio" name="region" className="sr-only" checked={region === id} onChange={() => cfg.setRegion(id)} />{label}
              </label>))}
          </div>
          <input id="location" aria-label="Хаяг" className="field mt-3" placeholder="Дүүрэг / аймаг, хаяг" value={f.location} onChange={(e) => set("location", e.target.value)} {...ai("location")} /><Err k="location" />
        </fieldset>
        <div className="border border-line bg-paper p-4">
          <div className="text-sm font-semibold">Захиалах бүтээгдэхүүн</div>
          <div className="mt-1 text-navy">{product.fullName}</div>
        </div>
        <fieldset>
          <legend className="mb-2 text-sm font-semibold">Нэмэлт тохиргоо</legend>
          <div className="flex flex-wrap gap-2">
            {allOptions.map((o) => { const on = selected.includes(o.id); return (
              <label key={o.id} className={`flex cursor-pointer items-center gap-2 border px-3 py-2 text-sm transition ${on ? "border-navy bg-navy text-white" : "border-line hover:border-navy/40"}`}>
                <input type="checkbox" className="sr-only" checked={on} onChange={() => cfg.toggle(o.id)} />{on && "✓"} {o.label}</label>); })}
          </div>
          <p className="mt-2 text-xs text-ink/50">{optionGroups.length} төрлийн боломж. Үнэ лавлах сонголтын үнийг компани мэдэгдэнэ.</p>
        </fieldset>
        <label className="flex cursor-pointer items-center gap-3 text-sm font-semibold"><input type="checkbox" className="h-4 w-4 accent-[#262a6b]" checked={installOn} onChange={(e) => cfg.setInstall(e.target.checked)} />Угсралт шаардлагатай</label>
        <div><label htmlFor="cm" className="mb-1.5 block text-sm font-semibold">Нэмэлт тайлбар</label><textarea id="cm" rows={3} className="field" value={f.comments} onChange={(e) => set("comments", e.target.value)} placeholder="Хаалга, цонхны байршил, тоо гэх мэт" /></div>

        <div className="bg-paper p-4 text-sm leading-relaxed text-ink/70">
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" className="mt-1 h-4 w-4 accent-[#262a6b]" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} {...ai("consent")} />
            <span><b className="text-navy">Нууцлалын мэдэгдэл.</b> Таны нэр, утас, хаяг зөвхөн захиалгын хүсэлтэд хариу өгөх, холбогдох зорилгоор ашиглагдана. Гуравдагч этгээдэд өгөхгүй. *</span>
          </label><Err k="consent" />
        </div>

        {status === "error" && <div role="alert" className="border border-red/30 bg-red/5 p-4 text-sm text-red">{serverMsg} Таны өгөгдөл хадгалагдаагүй.</div>}
        {status === "not_configured" && (
          <div role="alert" className="border border-[#e8c46a] bg-[#fff8e6] p-4 text-sm text-[#7a5200]">
            <b>Хүсэлт илгээгдээгүй.</b> {serverMsg} Доорх хураангуйг хуулж аваад компанитай шууд холбогдоно уу.
            <pre className="mt-3 whitespace-pre-wrap bg-white p-3 font-sans text-ink/80">{summaryText}</pre>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" className="btn btn-ghost !py-2" onClick={() => navigator.clipboard?.writeText(summaryText)}>Хуулах</button>
              {contact.phone && <a className="btn btn-primary !py-2" href={`tel:${contact.phone}`}>Залгах</a>}
              {contact.messenger && <a className="btn btn-primary !py-2" href={contact.messenger} target="_blank" rel="noopener noreferrer">Messenger</a>}
            </div>
          </div>
        )}
        <button type="submit" className="btn btn-red w-full tracking-wide sm:w-auto" disabled={status === "submitting"}>{status === "submitting" ? "Илгээж байна…" : "ЗАХИАЛГА ИЛГЭЭХ"}</button>
      </form>
      <Summary />
    </div>
  );
}
