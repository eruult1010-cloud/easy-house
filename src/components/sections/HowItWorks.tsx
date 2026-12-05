"use client";
import { useEffect, useRef, useState } from "react";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";

const N = "#262a6b", R = "#e8272b", G = "#c9ced6";

/** Хайчин механизмын 2D огтлол — 3D загвартай ижил кинематик (дээвэр = H·cosθ). */
function Scissor() {
  const [t, setT] = useState(0);
  const raf = useRef<number>(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setT(1); return; }
    const t0 = performance.now();
    const loop = (now: number) => { const k = ((now - t0) / 1000) % 6; setT(k < 1 ? 0 : k < 4 ? (k - 1) / 3 : k < 5 ? 1 : 1 - (k - 5)); raf.current = requestAnimationFrame(loop); };
    raf.current = requestAnimationFrame(loop); return () => cancelAnimationFrame(raf.current);
  }, []);
  const e = t * t * (3 - 2 * t);
  const th = (1 - e) * 1.38, W = 120, a = 42, cx = 100, base = 130;
  const lx = cx - W / 2, rx = cx + W / 2;
  const mid = a * Math.sin(th), up = a * Math.cos(th);
  const roofY = base - 2 * up;
  return (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>
      <line x1="10" y1={base + 3} x2="190" y2={base + 3} stroke={G} strokeWidth="2" />
      <rect x={lx - 4} y={base} width={W + 8} height="4" fill={N} />
      <rect x={lx - 4} y={roofY - 4} width={W + 8} height="4" fill={N} />
      <polyline points={`${lx},${base} ${lx + mid},${base - up} ${lx},${roofY}`} fill="none" stroke={R} strokeWidth="3.5" strokeLinejoin="round" />
      <polyline points={`${rx},${base} ${rx - mid},${base - up} ${rx},${roofY}`} fill="none" stroke={R} strokeWidth="3.5" strokeLinejoin="round" />
      {[[lx, base], [lx + mid, base - up], [lx, roofY], [rx, base], [rx - mid, base - up], [rx, roofY]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.4" fill="#fff" stroke={N} strokeWidth="2" />)}
    </svg>
  );
}
const Frame = ({ children }: { children: React.ReactNode }) => <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>{children}</svg>;

const steps = [
  { title: "Тээвэрлэхэд авсаархан хэлбэрт эвхэгдэнэ", text: "Эвхэгдсэн төлөвт зузаан нь 34 см.",
    art: <Frame><line x1="8" y1="128" x2="192" y2="128" stroke={G} strokeWidth="2" /><rect x="20" y="96" width="110" height="10" rx="2" fill={N} /><rect x="30" y="82" width="86" height="14" fill="#fff" stroke={N} strokeWidth="2.5" /><path d="M130 106V80h26l14 18v8z" fill={R} /><circle cx="44" cy="116" r="9" fill="#fff" stroke={N} strokeWidth="3" /><circle cx="72" cy="116" r="9" fill="#fff" stroke={N} strokeWidth="3" /><circle cx="152" cy="116" r="9" fill="#fff" stroke={N} strokeWidth="3" /></Frame> },
  { title: "Байршуулах талбайд хүргэж байрлуулна", text: "Суурийн шаардлагыг компаниас лавлана уу.",
    art: <Frame><line x1="8" y1="130" x2="192" y2="130" stroke={G} strokeWidth="2" /><g fill={G}>{[34, 78, 122, 166].map((x) => <rect key={x} x={x - 7} y="112" width="14" height="18" />)}</g><rect x="22" y="76" width="156" height="14" fill="#fff" stroke={N} strokeWidth="2.5" /><path d="M100 30v30m0 0l-9-9m9 9l9-9" stroke={R} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></Frame> },
  { title: "Эвхэгддэг механизмыг дэлгэнэ", text: "Дээврийн хавтан дээш өргөгдөж, X хэлбэрийн бүтэц шулуун болно.", art: <Scissor /> },
  { title: "Хана болон бүтцийн хэсгүүдийг байрлалд оруулна", text: "Урд, хойд хананууд шалны шарнираар босно.",
    art: <Frame><line x1="8" y1="134" x2="192" y2="134" stroke={G} strokeWidth="2" /><rect x="36" y="44" width="128" height="90" fill="#fff" stroke={N} strokeWidth="3" />{[[36, 44], [164, 44], [36, 134], [164, 134]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="8" fill={R} stroke="#fff" strokeWidth="2.5" />)}<rect x="104" y="80" width="38" height="54" fill="none" stroke={N} strokeWidth="2.5" /><rect x="54" y="62" width="30" height="22" fill="none" stroke={N} strokeWidth="2.5" /></Frame> },
  { title: "Бүрэн дэлгэсэн хэлбэрт оруулж, бэхэлгээ, холболтыг хийнэ", text: "Шаардлагатай бэхэлгээ, холболтыг хийж сууцыг бэлэн болгоно.",
    art: <Frame><line x1="8" y1="134" x2="192" y2="134" stroke={G} strokeWidth="2" /><rect x="40" y="56" width="120" height="78" fill="#fff" stroke={N} strokeWidth="3" /><rect x="104" y="86" width="34" height="48" fill="none" stroke={N} strokeWidth="2.5" /><rect x="56" y="72" width="28" height="20" fill="none" stroke={N} strokeWidth="2.5" /><circle cx="160" cy="48" r="20" fill={R} /><path d="M150 48l7 7 13-14" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" /></Frame> },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-20 bg-paper py-24 lg:py-32">
      <div className="container-x">
        <SectionHead eyebrow="04 · Хэрхэн ажилладаг вэ?" title="Тээвэрлэлтээс бэлэн сууц хүртэл — таван алхам" text="Доорх зураглал нь процессыг ойлгуулах зорилготой." />
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-l-4 border-red bg-white py-4 pl-5 pr-6">
          <div className="font-display text-2xl font-extrabold text-navy sm:text-3xl">Ойролцоогоор 10 минутын угсралт</div>
          <p className="max-w-md text-sm leading-relaxed text-ink/60">Компанийн мэдэгдсэн ойролцоо хугацаа. Бодит хугацаа талбайн нөхцөл болон шаардлагатай угсралтын ажлаас хамаарна.</p>
        </div>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07}>
              <li className="card h-full p-5">
                <div className="aspect-[5/4] rounded-lg bg-paper p-3">{s.art}</div>
                <div className="mt-5 flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-full bg-navy text-xs font-bold text-white">{i + 1}</span></div>
                <h3 className="mt-3 text-lg font-extrabold leading-snug text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{s.text}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
