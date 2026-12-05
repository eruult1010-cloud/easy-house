import Image from "next/image";
import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";

const items = [
  ["Авсаархан эвхэгдэнэ", "Эвхэгдсэн төлөвт зузаан нь 34 см."],
  ["Дэлгэгддэг орон зай", "6 × 3 м дэлгэсэн хэмжээ, 2,70 м өндөр."],
  ["Ойролцоогоор 1,1 тонн", "Тээвэрлэх, байрлуулахад тооцох жин."],
  ["6,5 см дулаалга", "Шатдаггүй базальт чулуун ноос."],
  ["Суурилуулах боломж", "Цахилгаан, дотор унтраалгатай. Хаалга, цонх, дотор засал нэмэх боломжтой."],
  ["Харьцангуй хурдан угсралт", "Компанийн мэдэгдсэнээр ойролцоогоор 10 минут."],
];
const frames = [["/media/folded.jpg", "Эвхэгдсэн"], ["/media/opening.jpg", "Дээвэр өргөгдөнө"], ["/media/scissor.jpg", "Механизм сунана"], ["/media/expanded.jpg", "Дэлгэгдсэн"]];
export default function Why() {
  return (
    <section id="why" className="scroll-mt-20 bg-paper py-24 lg:py-32">
      <div className="container-x">
        <SectionHead eyebrow="11 · Яагаад EASY HOUSE?" title="Бүтээгдэхүүний онцлог" />
        <div className="mt-12 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {frames.map(([s, a], i) => (
            <Reveal key={s} delay={i * 0.06}><figure className="relative aspect-[4/3] overflow-hidden"><Image src={s} alt={`${a} (бодит бичлэгээс)`} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover" /><figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/80 to-transparent p-3 text-sm font-semibold text-white">{a}</figcaption></figure></Reveal>
          ))}
        </div>
        <p className="mt-2 text-xs text-ink/45">Зургууд нь бодит бүтээгдэхүүний бичлэгээс авсан кадрууд.</p>
        <dl className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([t, d]) => <div key={t} className="bg-white p-7"><dt className="font-display text-xl font-extrabold text-navy">{t}</dt><dd className="mt-2 text-ink/65">{d}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
