"use client";
import { useState } from "react";
import type { Pricing } from "@/data/pricing";
import type { Contact } from "@/data/site";

type Order = { id: string; ref: string; created_at: string; status: string; full_name: string; phone: string; region: string; location: string; install_on: boolean; options: string[]; base_price_mnt: number; install_fee_mnt: number; estimated_total_mnt: number; price_confirmed: boolean; delivery_fee_mnt: number | null; comments: string | null };
const labels: Record<string, string> = { new: "Шинэ", contacted: "Холбогдсон", confirmed: "Баталгаажсан", cancelled: "Цуцлагдсан", done: "Дууссан" };
const fmt = (n: number) => n.toLocaleString("en-US") + "₮";

async function put(key: string, value: unknown) {
  const r = await fetch("/api/admin/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ key, value }) });
  const j = await r.json().catch(() => ({}));
  return r.ok ? "Хадгаллаа ✓" : j.code === "not_configured" ? "Supabase тохируулаагүй тул хадгалагдсангүй" : j.message ?? "Хадгалж чадсангүй";
}

export function OrdersTable({ initial }: { initial: Order[] }) {
  const [rows, setRows] = useState(initial);
  const [msg, setMsg] = useState("");
  async function setStatus(id: string, status: string) {
    const r = await fetch("/api/admin/orders", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status }) });
    if (r.ok) { setRows((x) => x.map((o) => (o.id === id ? { ...o, status } : o))); setMsg(""); } else setMsg("Шинэчилж чадсангүй");
  }
  if (!rows.length) return <p className="text-ink/55">Захиалга алга.</p>;
  return (
    <div className="overflow-x-auto"><p role="alert" className="text-sm text-red">{msg}</p>
      <table className="w-full min-w-[900px] text-left text-sm"><thead><tr className="border-b border-line text-ink/50"><th className="p-3">Дугаар</th><th>Хэрэглэгч</th><th>Байршил</th><th>Нэмэлт</th><th>Дүн</th><th>Төлөв</th></tr></thead>
        <tbody>{rows.map((o) => (
          <tr key={o.id} className="border-b border-line align-top">
            <td className="p-3 whitespace-nowrap"><b className="font-mono">{o.ref}</b><br /><span className="text-ink/50">{new Date(o.created_at).toLocaleString("mn-MN")}</span></td>
            <td><b>{o.full_name}</b><br /><a href={`tel:${o.phone}`} className="text-navy">{o.phone}</a></td>
            <td>{o.region === "ub" ? "УБ" : "Орон нутаг"} · {o.location}<br /><span className="text-ink/55">Хүргэлт: {o.delivery_fee_mnt != null ? fmt(o.delivery_fee_mnt) : "—"} · Угсралт: {!o.install_on ? "үгүй" : o.install_fee_mnt ? fmt(o.install_fee_mnt) : "багцад багтсан"}</span><br /><span className="text-ink/55">{o.comments}</span></td>
            <td className="max-w-[200px]">{o.options.length ? o.options.join(", ") : "—"}</td>
            <td className="whitespace-nowrap">{fmt(o.estimated_total_mnt)}</td>
            <td><select aria-label="Төлөв" className="field !py-1.5" value={o.status} onChange={(e) => setStatus(o.id, e.target.value)}>{Object.entries(labels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></td>
          </tr>))}</tbody></table>
    </div>
  );
}

export function PricingForm({ initial }: { initial: Pricing }) {
  type K = "basePriceMNT" | "deliveryUB" | "deliveryRural" | "installFeeMNT" | "packagePriceMNT";
  const [p, setP] = useState({ basePriceMNT: String(initial.basePriceMNT), deliveryUB: String(initial.deliveryUB), deliveryRural: String(initial.deliveryRural), installFeeMNT: String(initial.installFeeMNT), packagePriceMNT: String(initial.packagePriceMNT), installIncluded: initial.installIncluded });
  const [state, setState] = useState("");
  const n = (s: string) => Math.max(0, Math.round(Number(s.replace(/[\s,]/g, "")) || 0));
  const F = ({ id, label, k, hint }: { id: string; label: string; k: K; hint?: string }) => (
    <div><label htmlFor={id} className="mb-1.5 block text-sm font-semibold">{label}</label><input id={id} inputMode="numeric" className="field" value={p[k]} onChange={(e) => setP({ ...p, [k]: e.target.value })} />{hint && <p className="mt-1 text-xs text-ink/50">{hint}</p>}</div>);
  return (
    <div className="border border-line bg-white p-6">
      <h3 className="font-display text-lg font-extrabold text-navy">Үнэ, хүргэлт, угсралт</h3>
      <p className="mt-2 text-sm text-ink/60">Суурь үнэ, хүргэлт, угсралт нь тусдаа мөр. Хадгалсны дараа сайтын бүх хэсэгт шинэчлэгдэнэ.</p>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <F id="a-base" label="Суурь үнэ — “-өөс эхэлнэ” (₮)" k="basePriceMNT" />
        <F id="a-pkg" label="Хүргэлт, угсралттай жишиг үнэ (₮)" k="packagePriceMNT" hint="Зөвхөн жишээ дүн, суурь үнэ биш." />
        <F id="a-ub" label="Улаанбаатар хот доторх хүргэлт (₮)" k="deliveryUB" />
        <F id="a-rural" label="Орон нутгийн хүргэлт (₮)" k="deliveryRural" />
      </div>
      <label className="mt-4 flex cursor-pointer items-center gap-3 text-sm font-semibold"><input type="checkbox" className="h-4 w-4 accent-[#262a6b]" checked={p.installIncluded} onChange={(e) => setP({ ...p, installIncluded: e.target.checked })} />Угсралт жишиг багцын үнэд багтсан (дахин нэмж тооцохгүй)</label>
      {!p.installIncluded && <div className="mt-3 max-w-xs"><F id="a-inst" label="Тусад нь тооцох угсралтын төлбөр (₮)" k="installFeeMNT" /></div>}
      <div className="mt-4 flex items-center gap-3"><button className="btn btn-primary !py-2" onClick={async () => setState(await put("pricing", { basePriceMNT: n(p.basePriceMNT), deliveryUB: n(p.deliveryUB), deliveryRural: n(p.deliveryRural), installIncluded: p.installIncluded, installFeeMNT: n(p.installFeeMNT), packagePriceMNT: n(p.packagePriceMNT) }))}>Хадгалах</button><span role="status" className="text-sm text-ink/60">{state}</span></div>
    </div>
  );
}

export function ContactAdmin({ initial }: { initial: Contact }) {
  const [c, setC] = useState({ ...initial });
  const [state, setState] = useState("");
  const fields: [keyof Contact, string][] = [["phone", "Утас"], ["email", "И-мэйл"], ["facebook", "Facebook URL"], ["messenger", "Messenger URL"], ["address", "Хаяг"], ["hours", "Ажлын цаг"], ["mapsEmbed", "Google Maps embed URL"]];
  return (
    <div className="border border-line bg-white p-6">
      <h3 className="font-display text-lg font-extrabold text-navy">Холбоо барих мэдээлэл</h3>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">{fields.map(([k, l]) => (
        <div key={k}><label htmlFor={`c-${k}`} className="mb-1.5 block text-sm font-semibold">{l}</label><input id={`c-${k}`} className="field" value={c[k] ?? ""} onChange={(e) => setC({ ...c, [k]: e.target.value.trim() || null })} /></div>))}</div>
      <div className="mt-4 flex items-center gap-3"><button className="btn btn-primary !py-2" onClick={async () => setState(await put("contact", c))}>Хадгалах</button><span role="status" className="text-sm text-ink/60">{state}</span></div>
    </div>
  );
}

export function Uploader() {
  const [url, setUrl] = useState(""); const [err, setErr] = useState("");
  async function up(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0]; if (!f) return; const fd = new FormData(); fd.set("file", f);
    const r = await fetch("/api/admin/upload", { method: "POST", body: fd }); const j = await r.json().catch(() => ({}));
    if (j.ok) { setUrl(j.url); setErr(""); } else setErr(j.message ?? (j.code === "not_configured" ? "Supabase тохируулаагүй" : "Алдаа"));
  }
  return (
    <div className="border border-line bg-white p-6"><h3 className="font-display text-lg font-extrabold text-navy">Зураг / 3D (GLB) файл оруулах</h3>
      <input type="file" accept=".jpg,.jpeg,.png,.webp,.glb" onChange={up} className="mt-3 block text-sm" aria-label="Файл сонгох" />
      {url && <p className="mt-3 break-all text-sm">URL: <a className="text-navy underline" href={url}>{url}</a></p>}{err && <p role="alert" className="mt-3 text-sm text-red">{err}</p>}</div>
  );
}
