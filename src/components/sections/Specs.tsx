import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { product, nf } from "@/data/product";

const specs = [
  { k: "Дэлгэсэн хэмжээ", v: `${nf(product.dims.length)} × ${nf(product.dims.width)} × ${nf(product.dims.height)} м`, note: "Урт × өргөн × өндөр" },
  { k: "Жин", v: "≈ 1,1 тонн", note: "Ойролцоо утга" },
  { k: "Эвхсэн зузаан", v: "34 см", note: "Урт, өргөн: дэлгэрэнгүй мэдээлэл авах" },
  { k: "Дулаалга", v: "6,5 см", note: "Шатдаггүй базальт чулуун ноос" },
];
const options = ["Цахилгааны монтаж — багтсан", "Дотор унтраалга — багтсан", "Хаалга, цонх суурилуулах боломжтой", "Дотор засал хийх боломжтой"];

export default function Specs() {
  return (
    <section id="technical" className="scroll-mt-20 py-24 lg:py-32">
      <div className="container-x">
        <SectionHead eyebrow="05 · Үзүүлэлт" title="Техникийн үзүүлэлт" />
        <div className="mt-12 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {specs.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.05} className="bg-white p-7">
              <div className="text-sm text-ink/50">{s.k}</div>
              <div className="mt-2 whitespace-nowrap font-display text-2xl font-extrabold text-navy xl:text-[1.7rem]">{s.v}</div>
              <div className="mt-2 text-sm text-ink/55">{s.note}</div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h3 className="text-2xl font-extrabold text-navy sm:text-3xl">Базальт чулуун ноосон дулаалга</h3>
            <p className="mt-4 leading-relaxed text-ink/70">Сууцны дулаалга 6,5 см зузаан, шатдаггүй базальт чулуун ноос (rock wool)-оор хийгдсэн. Шатдаггүй материал нь дулаалгын давхаргыг шатамхай бус байлгах зорилготой сонголт юм.</p>
            <p className="mt-3 text-sm leading-relaxed text-ink/55">Дулаан дамжуулалтын үзүүлэлт, галын эсэргүүцлийн зэрэглэл, гэрчилгээний талаар баталгаажсан мэдээлэл одоогоор байхгүй тул энд заахгүй. <a href="#contact" className="font-semibold text-navy underline underline-offset-4">Дэлгэрэнгүй мэдээлэл авах</a>.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <svg viewBox="0 0 360 200" className="w-full border border-line bg-white p-3" role="img" aria-label="Дулаалгын давхаргын зураг: 6,5 см">
              <defs><pattern id="wool" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M0 2h10M0 6h10" stroke="#c3a97a" strokeWidth="1" opacity=".7" /></pattern></defs>
              <rect x="70" y="30" width="14" height="140" fill="#cfd4dc" />
              <rect x="84" y="30" width="130" height="140" fill="#efe3c8" /><rect x="84" y="30" width="130" height="140" fill="url(#wool)" />
              <rect x="214" y="30" width="14" height="140" fill="#cfd4dc" />
              <g stroke={"#262a6b"} strokeWidth="1.2" fill="none"><line x1="84" y1="186" x2="214" y2="186" /><line x1="84" y1="181" x2="84" y2="191" /><line x1="214" y1="181" x2="214" y2="191" /></g>
              <text x="149" y="199" textAnchor="middle" fontSize="12" fontWeight="700" fill="#262a6b">6,5 см</text>
              <text x="149" y="104" textAnchor="middle" fontSize="12" fontWeight="700" fill="#5a4a22">Базальт чулуун ноос</text>
              <text x="149" y="20" textAnchor="middle" fontSize="10" fill="#667">Схем · хананы бусад давхарга баталгаажаагүй</text>
            </svg>
          </Reveal>
        </div>

        <div className="mt-16">
          <h3 className="text-xl font-extrabold text-navy">Цахилгаан ба суурилуулах боломжууд</h3>
          <p className="mt-2 max-w-2xl text-ink/65">Цахилгааны монтажтай, дотор унтраалга болон цахилгааны холболтын шийдэлтэй. Гадаад цахилгаан хангамжид холбоход зориулагдсан.</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {options.map((o) => <li key={o} className="flex items-start gap-3 border border-line p-5 text-[15px] font-medium text-navy"><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-red" aria-hidden />{o}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
