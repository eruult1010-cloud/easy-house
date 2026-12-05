"use client";
import { useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";

const N = "#262a6b";
type Item = { x: number; y: number; w: number; h: number; label: string; fill?: string };
const S = 56; // px/м (6 м = 336)
const m = (x: number, y: number, w: number, h: number, label: string, fill = "#e9edf3"): Item => ({ x: x * S, y: y * S, w: w * S, h: h * S, label, fill });

/** Төсөөллийн (conceptual) зохион байгуулалт — стандарт бүрдэлд ОРООГҮЙ тавилга. */
const layouts: { id: string; title: string; text: string; items: Item[]; lights: [number, number][] }[] = [
  { id: "living", title: "Өдөр тутмын орон зай", text: "Суух хэсэг, жижиг гал тогоо, унтлагын булан.",
    items: [m(0.1, 0.1, 1.8, 0.8, "Гал тогоо"), m(0.1, 2.1, 2.0, 0.8, "Буйдан"), m(2.5, 1.1, 1.0, 0.8, "Ширээ"), m(3.9, 0.1, 2.0, 1.6, "Ор"), m(4.2, 2.3, 1.0, 0.6, "Шүүгээ")],
    lights: [[1.2, 1.5], [3.2, 2.5], [4.9, 2.0]] },
  { id: "sleep", title: "Унтлагын төлөвлөлт", text: "Хоёр хүний ор, хувцасны шүүгээ, ажлын булан.",
    items: [m(0.1, 0.1, 2.0, 1.6, "Хос ор"), m(2.3, 0.1, 0.7, 0.7, "Тумб"), m(0.1, 2.2, 1.4, 0.7, "Шүүгээ"), m(3.6, 0.1, 1.6, 0.8, "Ажлын ширээ"), m(3.6, 2.2, 1.8, 0.7, "Хадгалалт")],
    lights: [[1.1, 0.9], [4.4, 0.5]] },
  { id: "work", title: "Ажлын орон зай", text: "Хоёр ажлын байр, хурлын ширээ, хадгалалт.",
    items: [m(0.1, 0.1, 1.6, 0.8, "Ширээ 1"), m(2.0, 0.1, 1.6, 0.8, "Ширээ 2"), m(3.9, 1.0, 1.2, 1.0, "Хурлын ширээ", "#dde4ee"), m(0.1, 2.2, 2.4, 0.7, "Тавиур")],
    lights: [[0.9, 0.5], [2.8, 0.5], [4.5, 1.5]] },
];

export default function Interior() {
  const [i, setI] = useState(0);
  const l = layouts[i];
  return (
    <section id="interior" className="scroll-mt-20 bg-paper py-24 lg:py-32">
      <div className="container-x">
        <SectionHead eyebrow="06 · Дотор орон зай" title="18 м² орон зайг хэрхэн ашиглах вэ" text="6 × 3 м гадна хэмжээнээс тооцсон 18 м² нь ашиглах дотор талбай биш. Доорх нь зөвхөн төсөөллийн зохион байгуулалт." />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <div className="border border-line bg-white p-4 sm:p-6">
              <svg viewBox="-10 -10 356 188" className="w-full" role="img" aria-label={`Төсөөллийн зохион байгуулалт: ${l.title}`}>
                <rect x="0" y="0" width={6 * S} height={3 * S} fill="#fafbfc" stroke={N} strokeWidth="3" />
                {l.items.map((it) => (
                  <g key={it.label}><rect x={it.x} y={it.y} width={it.w} height={it.h} fill={it.fill} stroke="#8a94a6" strokeDasharray="4 3" />
                    <text x={it.x + it.w / 2} y={it.y + it.h / 2} fontSize="9" textAnchor="middle" dominantBaseline="middle" fill="#445">{it.label}</text></g>
                ))}
                {l.lights.map(([x, y], k) => <circle key={k} cx={x * S} cy={y * S} r="4" fill="#ffd36b" stroke="#c99a1e" />)}
                <rect x={6 * S - 3} y={1.55 * S} width="6" height={0.92 * S} fill="#fff" stroke={N} strokeWidth="1.5" />
                <text x={6 * S - 8} y={2.0 * S} fontSize="8" textAnchor="end" fill={N}>Хаалга</text>
                <rect x={6 * S - 3} y={0.55 * S} width="6" height={0.9 * S} fill="#9bb7cf" stroke={N} />
                <text x={6 * S - 8} y={1.0 * S} fontSize="8" textAnchor="end" fill={N}>Цонх</text>
                <rect x={-3} y={0.6 * S} width="6" height={0.7 * S} fill="#9bb7cf" stroke={N} />
                
              </svg>
              <div className="mt-2 flex flex-wrap gap-4 text-xs text-ink/55"><span><i className="mr-1 inline-block h-2.5 w-2.5 rounded-full bg-[#ffd36b] align-middle" />Гэрэлтүүлгийн санаа</span><span>Тасархай хүрээ = стандарт бүрдэлд ороогүй, төсөөллийн тавилга</span></div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div role="tablist" aria-label="Зохион байгуулалтын сонголт" className="flex flex-col gap-2">
              {layouts.map((x, k) => (
                <button key={x.id} role="tab" aria-selected={i === k} onClick={() => setI(k)} className={`border p-5 text-left transition ${i === k ? "border-navy bg-navy text-white" : "border-line bg-white hover:border-navy/40"}`}>
                  <div className="font-display text-lg font-extrabold">{x.title}</div><div className={`mt-1 text-sm ${i === k ? "text-white/75" : "text-ink/55"}`}>{x.text}</div>
                </button>
              ))}
            </div>
            <div className="mt-6 border-l-4 border-red bg-white p-5 text-sm leading-relaxed text-ink/65">
              <b className="text-navy">Стандарт ба нэмэлт.</b> Цахилгааны монтаж, дотор унтраалга стандарт бүрдэлд багтсан. Дотор засал, хаалга, цонх суурилуулах боломжтой. Тавилга, гэрэлтүүлэг нь стандарт бүрдэлд ороогүй — зөвхөн төсөөлөл.
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
