import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { mnt } from "@/data/product";
import type { Pricing } from "@/data/pricing";

const steps = [
  ["Тээвэрлэлт", "Эвхэгдсэн сууцыг (34 см зузаантай) байршуулах талбайд хүргэнэ. Хүргэлтийн төлбөр байршлаас хамаарна (Улаанбаатар / орон нутаг)."],
  ["Талбайн бэлтгэл", "Суурь, талбайн шаардлагыг компаниас лавлана уу."],
  ["Байрлуулах", "Сууцыг бэлтгэсэн талбайд байрлуулна."],
  ["Дэлгэх", "Эвхэгддэг механизмыг дэлгэж, хана болон бүтцийн хэсгүүдийг байрлалд оруулна."],
  ["Угсралт", "Шаардлагатай бэхэлгээ, холболтыг хийнэ. Компанийн мэдэгдсэнээр ойролцоогоор 10 минут; талбайн нөхцөлөөс хамаарна."],
  ["Хүлээлгэн өгөх", "Бэлэн болсон сууцыг хүлээлгэн өгнө."],
];
export default function Delivery({ pricing }: { pricing: Pricing }) {
  return (
    <section id="delivery" className="scroll-mt-20 py-24 lg:py-32">
      <div className="container-x">
        <SectionHead eyebrow="10 · Хүргэлт, угсралт" title="Сууц танд хүрэх зам" />
        <ol className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
          {steps.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 0.05} className="bg-white p-7"><li><div className="font-display text-sm font-bold text-red">0{i + 1}</div><h3 className="mt-2 text-xl font-extrabold text-navy">{t}</h3><p className="mt-2 leading-relaxed text-ink/65">{d}</p></li></Reveal>
          ))}
        </ol>
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          <div className="border border-line p-6"><div className="text-sm text-ink/50">Улаанбаатар хот доторх хүргэлт</div><div className="mt-1 font-display text-3xl font-extrabold text-navy">{mnt(pricing.deliveryUB)}</div></div>
          <div className="border border-line p-6"><div className="text-sm text-ink/50">Орон нутгийн хүргэлт</div><div className="mt-1 font-display text-3xl font-extrabold text-navy">{mnt(pricing.deliveryRural)}</div></div>
          <div className="border border-navy bg-paper p-6"><div className="text-sm text-ink/50">Хүргэлт, угсралттай жишиг үнэ</div><div className="mt-1 font-display text-3xl font-extrabold text-navy">{mnt(pricing.packagePriceMNT)}</div><div className="mt-1 text-xs text-ink/55">Жишээ дүн, суурь үнэ биш</div></div>
        </div>
        <p className="mt-4 max-w-2xl text-sm text-ink/55">Хүргэлт нь суурь үнэ ({mnt(pricing.basePriceMNT)}-өөс эхэлнэ)-д ороогүй, нэмэгдэж тооцогдоно.{pricing.installIncluded ? " Угсралт жишиг багцад багтсан тул дахин нэмж тооцохгүй." : ""}</p>
        <a href="#price" className="btn btn-primary mt-8">Хүргэлт, зардал тооцоолох</a>
      </div>
    </section>
  );
}
