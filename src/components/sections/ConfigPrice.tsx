"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import HouseViewer from "@/components/HouseViewer";
import SectionHead from "@/components/SectionHead";
import { optionGroups } from "@/data/options";
import type { Pricing } from "@/data/pricing";
import { mnt } from "@/data/product";
import { quote } from "@/lib/calc";
import { useConfig } from "@/lib/store";

function useHydrated() { const [h, set] = useState(false); useEffect(() => set(true), []); return h; }

export function Configurator() {
  const hydrated = useHydrated();
  const { selected, toggle, reset } = useConfig();
  const sel = hydrated ? selected : [];
  return (
    <section id="configurator" className="scroll-mt-20 py-24 lg:py-32">
      <div className="container-x">
        <SectionHead eyebrow="07 · Тохиргоо" title="Өөрийн сууцыг тохируулах" text="Цахилгааны монтаж, дотор унтраалга стандарт бүрдэлд багтсан. Доорх нэмэлт сонголтын үнийг баталгаажуулаагүй тул “Үнэ лавлах” гэж тэмдэглэв." />
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="lg:sticky lg:top-24"><HouseViewer interiorFinish={sel.includes("in-finish")} /></div>
          <div className="space-y-7">
            <div className="border border-navy/20 bg-paper p-5"><div className="text-xs font-bold uppercase tracking-wider text-red">Стандарт бүрдэлд багтсан</div><p className="mt-2 text-sm leading-relaxed text-navy">Цахилгааны монтажтай, дотор унтраалга болон цахилгааны холболтын шийдэлтэй.</p></div>
            {optionGroups.map((g) => (
              <fieldset key={g.id}>
                <legend className="font-display text-lg font-extrabold text-navy">{g.label}</legend>
                <p className="mt-1 text-sm text-ink/55">{g.intro}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((it) => {
                    const on = sel.includes(it.id);
                    return (
                      <label key={it.id} className={`flex cursor-pointer items-center gap-3 border px-4 py-3 text-sm font-medium transition ${on ? "border-navy bg-navy text-white" : "border-line bg-white hover:border-navy/40"}`}>
                        <input type="checkbox" className="sr-only" checked={on} onChange={() => toggle(it.id)} />
                        <span className={`grid h-4 w-4 place-items-center border text-[10px] ${on ? "border-white bg-white text-navy" : "border-ink/30"}`} aria-hidden>{on && "✓"}</span>
                        {it.label}
                        <span className={`text-xs ${on ? "text-white/70" : "text-ink/45"}`}>{it.priceMNT === null ? "Үнэ лавлах" : `+${mnt(it.priceMNT)}`}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
            <div className="flex items-center gap-3 border-t border-line pt-5">
              <a href="#price" className="btn btn-primary">Үнийн тооцоо руу</a>
              <button onClick={reset} className="btn btn-ghost">Цэвэрлэх</button>
            </div>
            <p className="text-xs text-ink/50">Дотор засал сонгоход 3D загварын дотор өнгө цайвар болж харагдана (төсөөлөл).</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PriceCalculator({ pricing }: { pricing: Pricing }) {
  const hydrated = useHydrated();
  const st = useConfig();
  const selected = hydrated ? st.selected : [];
  const region = hydrated ? st.region : "ub";
  const installOn = hydrated ? st.installOn : true;
  const q = quote(pricing, selected, region, installOn);
  const Row = ({ k, v, sub }: { k: string; v: string; sub?: string }) => (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-3"><dt className="text-ink/70">{k}{sub && <span className="block text-xs text-ink/45">{sub}</span>}</dt><dd className="whitespace-nowrap font-semibold text-navy">{v}</dd></div>
  );
  return (
    <section id="price" className="scroll-mt-20 bg-paper py-24 lg:py-32">
      <div className="container-x">
        <SectionHead eyebrow="08 · Үнэ" title="Үнэ ба зардлын тооцоолуур" text="Суурь үнэ нь хүргэлт, угсралтаас тусдаа. Суурь үнэ (-өөс эхэлнэ) + хүргэлт + шаардлагатай бол тусад нь тооцогдох угсралт = урьдчилсан нийт." />
        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="border border-line bg-white p-6 sm:p-8">
            <h3 className="font-display text-xl font-extrabold text-navy">Таны байршил</h3>
            <div className="mt-4 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Байршил">
              {([["ub", "Улаанбаатар"], ["rural", "Орон нутаг / аймаг"]] as const).map(([id, label]) => (
                <label key={id} className={`cursor-pointer border p-4 text-center text-sm font-semibold transition ${region === id ? "border-navy bg-navy text-white" : "border-line hover:border-navy/40"}`}>
                  <input type="radio" name="region" className="sr-only" checked={region === id} onChange={() => st.setRegion(id)} />{label}
                </label>
              ))}
            </div>
            <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm font-medium"><input type="checkbox" className="h-4 w-4 accent-[#262a6b]" checked={installOn} onChange={(e) => st.setInstall(e.target.checked)} />Угсралт шаардлагатай</label>
          </div>
          <div className="border border-navy bg-white p-6 shadow-[0_30px_60px_-30px_rgba(38,42,107,.35)] sm:p-8" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="font-display text-xl font-extrabold text-navy">Урьдчилсан тооцоо</h3>
              <span className="badge-sample">Урьдчилсан</span></div>
            <dl className="mt-3">
              <Row k="Сууцны суурь үнэ" v={`${mnt(q.base)}-өөс эхэлнэ`} sub="Тохиргоо бүрт тогтмол үнэ биш" />
              {q.priced.map((p) => <Row key={p.label} k={p.label} v={`+${mnt(p.priceMNT)}`} />)}
              <Row k={region === "ub" ? "Улаанбаатар хот доторх хүргэлт" : "Орон нутгийн хүргэлт"} v={`+${mnt(q.delivery)}`} />
              <Row k="Угсралт" v={!q.installOn ? "—" : q.installIncluded ? "Багцад багтсан" : `+${mnt(q.installation)}`} sub={q.installOn && q.installIncluded ? "Дахин нэмж тооцоогүй" : undefined} />
            </dl>
            <div className="mt-4 flex items-end justify-between gap-4"><span className="text-sm font-medium text-ink/60">Урьдчилсан нийт (-өөс эхлэн)</span><span className="font-display text-3xl font-extrabold text-navy sm:text-4xl">{mnt(q.total)}</span></div>
            {q.unpriced.length > 0 && <p className="mt-4 bg-[#fff8e6] p-3 text-xs leading-relaxed text-[#7a5200]"><b>Үнэ лавлах:</b> {q.unpriced.join(", ")}. Эдгээрийн үнэ дээрх дүнд ороогүй.</p>}
            <div className="mt-5 border border-dashed border-navy/30 p-4"><div className="text-sm font-semibold text-navy">Хүргэлт, угсралттай жишиг үнэ — {mnt(q.package)}</div><p className="mt-1 text-xs leading-relaxed text-ink/55">Жишээ дүн бөгөөд суурь үнэ биш. Бодит дүн тохиргоо, байршлаас хамаарна.</p></div>
            <p className="mt-3 text-xs leading-relaxed text-ink/50">Эцсийн үнийг компани захиалгыг баталгаажуулахад мэдэгдэнэ.</p>
            <Link href="/order" className="btn btn-red mt-6 w-full tracking-wide">ЗАХИАЛГА ӨГӨХ</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
