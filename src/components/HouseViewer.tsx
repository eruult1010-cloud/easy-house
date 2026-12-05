"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { buildParams } from "@/lib/houseParams";
import { STAGES, stageOf } from "@/lib/kinematics";
import type { Anim } from "./three/HouseModel";
import type { ViewMode } from "./three/Scene";

const Scene = dynamic(() => import("./three/Scene"), { ssr: false });

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch { return false; }
}

/** Видео дээрх бодит кадруудыг WebGL байхгүй үед нөөц болгон харуулна. */
function Fallback({ note }: { note: string }) {
  return (
    <div className="absolute inset-0">
      <Image src="/media/expanded.jpg" alt="EASY HOUSE бүрэн дэлгэсэн төлөв (үйлдвэрийн бичлэгээс)" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm text-white">{note}</div>
    </div>
  );
}

const Icon = {
  play: <path d="M8 5v14l11-7z" />,
  pause: <path d="M6 5h4v14H6zM14 5h4v14h-4z" />,
  reset: <path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z" />,
};
const Ico = ({ d }: { d: React.ReactNode }) => <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>{d}</svg>;

export default function HouseViewer({
  interiorFinish = false, hero = false, autoplay = false, className = "",
}: { interiorFinish?: boolean; hero?: boolean; autoplay?: boolean; className?: string }) {
  const progId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const anim = useRef<Anim>({ t: autoplay ? 0 : 1, target: 1, playing: false, duration: hero ? 9 : 10 });
  const [p, setP] = useState(autoplay ? 0 : 1);
  const [playing, setPlaying] = useState(false);
  const [view, setView] = useState<ViewMode>("orbit");
  const [spin, setSpin] = useState(false);
  const [dims, setDims] = useState(false);
  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setWebgl(hasWebGL());
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    const el = wrapRef.current; if (!el) return;
    const o = new IntersectionObserver(([e]) => { setVisible(e.isIntersecting); if (e.isIntersecting) setNear(true); }, { rootMargin: "200px" });
    o.observe(el); return () => o.disconnect();
  }, []);

  // hero: кино маягийн эхлэл
  useEffect(() => {
    if (!autoplay || !ready) return;
    if (reduced) { anim.current.t = 1; setP(1); return; }
    const id = setTimeout(() => { anim.current.target = 1; anim.current.playing = true; setPlaying(true); }, 900);
    return () => clearTimeout(id);
  }, [autoplay, ready, reduced]);

  const onProgress = useCallback((v: number) => { setP(v); setPlaying(anim.current.playing); }, []);

  const play = () => {
    const a = anim.current;
    if (a.t >= 0.999) a.t = 0;
    a.target = 1; a.playing = true; setPlaying(true);
  };
  const pause = () => { anim.current.playing = false; setPlaying(false); };
  const reset = () => { anim.current.t = 0; anim.current.playing = false; setP(0); setPlaying(false); };
  const goto = (target: 0 | 1) => { anim.current.target = target; anim.current.playing = true; setPlaying(true); };
  const scrub = (v: number) => { anim.current.t = v; anim.current.playing = false; setP(v); setPlaying(false); };

  const params = useMemo(
    () => buildParams({ interiorFinish, ghost: view === "interior", showDims: dims }),
    [interiorFinish, view, dims],
  );
  const stage = STAGES[stageOf(p)];
  const views: { id: ViewMode; label: string }[] = [
    { id: "orbit", label: "Гадна" }, { id: "interior", label: "Дотор" },
    { id: "front", label: "Урд" }, { id: "side", label: "Хажуу" }, { id: "top", label: "Дээрээс" },
  ];

  if (hero) {
    return (
      <div ref={wrapRef} className={`relative ${className}`}>
        {webgl === false ? <Fallback note="WebGL дэмжигдээгүй тул үйлдвэрийн бичлэгийн кадр харуулж байна." /> : (
          <>
            {!ready && <div className="absolute inset-0 grid place-items-center text-sm text-ink/50" role="status">3D загвар ачаалж байна…</div>}
            {near && webgl && (
              <div className="absolute inset-0 max-lg:pointer-events-none">
                <Scene params={params} anim={anim} view="orbit" spin={false} hero active={visible} onProgress={onProgress} onReady={() => setReady(true)} dprMax={1.75} />
              </div>
            )}
          </>
        )}
      </div>
    );
  }

  return (
    <section className={className} aria-label="Интерактив 3D үзүүлэлт">
      <div ref={wrapRef} className="studio relative aspect-[4/5] overflow-hidden rounded-lg ring-1 ring-black/5 sm:aspect-[16/10]">
        {webgl === false ? <Fallback note="Таны төхөөрөмж WebGL дэмжихгүй байна. Үйлдвэрийн бичлэгээс авсан бодит кадрыг харуулж байна." /> : (
          <>
            {!ready && <div className="absolute inset-0 grid place-items-center text-sm text-ink/50" role="status">3D загвар ачаалж байна…</div>}
            {near && webgl && (
              <Scene params={params} anim={anim} view={view} spin={spin} active={visible} onProgress={onProgress}
                onReady={() => setReady(true)} dprMax={2} />
            )}
          </>
        )}

        <div className="pointer-events-none absolute left-3 top-3 right-3 flex flex-wrap items-start justify-between gap-2">
          <div className="rounded-lg bg-white/90 px-3.5 py-2 shadow-sm backdrop-blur">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-red">Дэлгэх явц · {stage.n}/6</div>
            <AnimatePresence mode="wait">
              <motion.div key={stage.n} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                className="text-sm font-semibold text-navy">{stage.title}</motion.div>
            </AnimatePresence>
          </div>
          <div className="pointer-events-auto flex flex-wrap gap-1 rounded-lg bg-white/90 p-1 shadow-sm backdrop-blur" role="group" aria-label="Харах өнцөг">
            {views.map((v) => (
              <button key={v.id} onClick={() => { setSpin(false); setView(v.id); }} aria-pressed={view === v.id}
                className={`rounded-xl px-2.5 py-1.5 text-xs font-medium transition ${view === v.id ? "bg-navy text-white" : "text-navy hover:bg-navy/5"}`}>{v.label}</button>
            ))}
          </div>
        </div>

        <div className="absolute inset-x-3 bottom-3 rounded-lg bg-white/92 p-3 shadow-lg backdrop-blur">
          <div className="flex items-center gap-2">
            <button onClick={playing ? pause : play} className="btn-icon bg-navy text-white" aria-label={playing ? "Түр зогсоох" : "Тоглуулах"}>
              <Ico d={playing ? Icon.pause : Icon.play} />
            </button>
            <button onClick={reset} className="btn-icon bg-navy/8 text-navy" aria-label="Эхнээс нь тохируулах"><Ico d={Icon.reset} /></button>
            <div className="relative mx-1 flex-1">
              <label htmlFor={progId} className="sr-only">Дэлгэх явц</label>
              <input id={progId} type="range" min={0} max={1} step={0.001} value={p} onChange={(e) => scrub(+e.target.value)}
                className="range w-full" aria-valuetext={`${Math.round(p * 100)}%, ${stage.title}`} />
            </div>
            <span className="w-10 text-right text-xs tabular-nums text-ink/60">{Math.round(p * 100)}%</span>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs">
            <button onClick={() => goto(0)} className="chip">Эвхэгдсэн төлөв</button>
            <button onClick={() => goto(1)} className="chip">Бүрэн дэлгэсэн төлөв</button>
            <button onClick={() => { setView("orbit"); setSpin((s) => !s); }} aria-pressed={spin} className={`chip ${spin ? "chip-on" : ""}`}>360° харах</button>
            <button onClick={() => setDims((d) => !d)} aria-pressed={dims} className={`chip ${dims ? "chip-on" : ""}`}>Хэмжээ</button>
          </div>
        </div>
      </div>

      <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
        {STAGES.map((s, i) => (
          <li key={s.n}>
            <button onClick={() => { const a = anim.current; a.t = Math.min(1, s.from + (i === 5 ? 0.04 : 0.01)); a.playing = false; setP(a.t); setPlaying(false); }}
              className={`h-full w-full rounded-lg border p-3 text-left transition ${stageOf(p) === i ? "border-navy bg-navy text-white" : "border-line bg-white hover:border-navy/40"}`}>
              <div className={`text-[11px] font-semibold ${stageOf(p) === i ? "text-white/70" : "text-red"}`}>Шат {s.n}</div>
              <div className="mt-0.5 text-[13px] font-semibold leading-snug">{s.title}</div>
            </button>
          </li>
        ))}
      </ol>
      <p className="mt-3 text-xs leading-relaxed text-ink/55">
        Энэ харуулалт нь үйлдвэрийн бичлэгт тулгуурласан <b>тоймлосон загвар</b> бөгөөд инженерийн баталгаажсан зураг биш.
        Хэмжээс, харьцаа нь жишээ утгаар зурагдсан.
      </p>
    </section>
  );
}
