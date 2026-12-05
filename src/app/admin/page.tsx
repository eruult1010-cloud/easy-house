import type { Metadata } from "next";
import { serverSupabase } from "@/lib/supabase";
import { getContact, getPricing } from "@/lib/settings";
import { ContactAdmin, OrdersTable, PricingForm, Uploader } from "@/components/AdminClient";

export const metadata: Metadata = { title: "Админ", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Admin() {
  const sb = serverSupabase();
  const [pricing, contact] = await Promise.all([getPricing(), getContact()]);
  const orders = sb ? (await sb.from("orders").select("*").order("created_at", { ascending: false }).limit(200)).data ?? [] : [];
  const msgs = sb ? (await sb.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(50)).data ?? [] : [];
  return (
    <div className="container-x space-y-12 pb-24 pt-28">
      <header><h1 className="text-3xl font-extrabold text-navy">Админ самбар</h1>
        <p className="mt-2 max-w-2xl text-sm text-ink/60">HTTP Basic нэвтрэлтээр хамгаалагдсан. {sb ? "Supabase холбогдсон." : <b className="text-red">Supabase холбогдоогүй — өөрчлөлт, захиалга, зурвас хадгалагдахгүй. .env.example болон supabase/schema.sql-ийг үзнэ үү.</b>}</p></header>
      <section className="grid gap-6 lg:grid-cols-2"><PricingForm initial={pricing} /><ContactAdmin initial={contact} /></section>
      <section><h2 className="mb-4 text-xl font-extrabold text-navy">Захиалгууд</h2><OrdersTable initial={orders} /></section>
      <section><h2 className="mb-4 text-xl font-extrabold text-navy">Холбоо барих зурвасууд</h2>
        {msgs.length ? <ul className="space-y-3">{msgs.map((m) => <li key={m.id} className="border border-line p-4 text-sm"><b>{m.full_name}</b> · {m.phone} · <span className="text-ink/50">{new Date(m.created_at).toLocaleString("mn-MN")}</span><p className="mt-1">{m.message}</p></li>)}</ul> : <p className="text-ink/55">Зурвас алга.</p>}</section>
      <section><Uploader /></section>
    </div>
  );
}
