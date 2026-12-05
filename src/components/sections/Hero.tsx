"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import HouseViewer from "@/components/HouseViewer";

const ease = [0.22, 1, 0.36, 1] as const;
const facts = [
  { v: "6 × 3 м", l: "дэлгэсэн хэмжээ" },
  { v: "1,1 тонн", l: "ойролцоо жин" },
  { v: "10 минут орчим", l: "угсралт · компанийн мэдээлэл*" },
];
export default function Hero() {
  return (
    <section id="top" className="studio relative isolate overflow-hidden">
      <div className="absolute inset-x-0 top-[64px] h-[44svh] lg:inset-y-0 lg:left-[38%] lg:top-0 lg:h-auto">
        <HouseViewer hero autoplay className="h-full w-full" />
      </div>
      <div className="container-x relative z-10 flex min-h-[100svh] flex-col justify-end pb-14 pt-[calc(44svh+72px)] lg:justify-center lg:pb-24 lg:pt-24">
        <div className="max-w-xl">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }} className="eyebrow">Эвхэгддэг · Зөөврийн · Угсардаг</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.1, ease }}
            className="mt-4 text-balance text-[2.2rem] font-extrabold uppercase leading-[1.05] text-navy sm:text-5xl lg:text-[3.4rem]">
            ОРЧИН ҮЕИЙН АМЬДРАХ ОРОН ЗАЙ
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }} className="mt-4 font-display text-xl font-bold text-red sm:text-2xl">
            Нэг хөдөлгөөнөөр илүү их орон зай.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.4, ease }} className="mt-4 max-w-md text-pretty leading-relaxed text-ink/70">
            Ухаалаг эвхэгддэг бүтэцтэй, тээвэрлэхэд авсаархан, дэлгэхэд бүрэн хэмжээний орон зайг бий болгох зөөврийн сууц.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.5, ease }} className="mt-7 flex flex-wrap gap-3">
            <Link href="/#viewer" className="btn btn-primary tracking-wide">3D ЗАГВАР ҮЗЭХ</Link>
            <Link href="/order" className="btn btn-ghost tracking-wide">ЗАХИАЛГА ӨГӨХ</Link>
          </motion.div>
          <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 1 }} className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-navy/10 pt-6">
            {facts.map((f) => (<div key={f.l}><dt className="font-display text-lg font-extrabold leading-tight text-navy sm:text-2xl">{f.v}</dt><dd className="mt-1 text-xs leading-snug text-ink/55">{f.l}</dd></div>))}
          </motion.dl>
          <p className="mt-5 font-display text-lg font-extrabold text-navy">3,800,000₮-өөс эхэлнэ <span className="block text-xs font-normal text-ink/50">Суурь үнэ. Хүргэлт тусдаа нэмэгдэнэ — <a href="#price" className="font-semibold underline underline-offset-4">үнийн тооцоо</a>.</span></p>
          <p className="mt-3 max-w-lg text-[11px] leading-relaxed text-ink/45">* Бодит угсралтын хугацаа талбайн нөхцөл, шаардлагатай суурилуулалтаас хамаарна.</p>
        </div>
        <motion.a href="#viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }} aria-label="Доош гүйлгэх"
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[11px] font-semibold uppercase tracking-[.18em] text-ink/45 lg:flex">
          Гүйлгэх
          <span className="relative h-8 w-[1.5px] overflow-hidden bg-ink/15"><motion.span className="absolute inset-x-0 h-4 bg-navy" animate={{ y: [-16, 32] }} transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }} /></span>
        </motion.a>
      </div>
    </section>
  );
}
