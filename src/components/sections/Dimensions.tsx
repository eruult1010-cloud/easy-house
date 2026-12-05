import Reveal from "@/components/Reveal";
import SectionHead from "@/components/SectionHead";
import { nf, product, UNKNOWN } from "@/data/product";

const N = "#262a6b", G = "#9aa3b0";
const { length: L, width: W, height: H } = product.dims;

function Dim({ x1, y1, x2, y2, text, v = false, off = 12 }: { x1: number; y1: number; x2: number; y2: number; text: string; v?: boolean; off?: number }) {
  const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  return (
    <g stroke={N} strokeWidth="1" fill="none">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {v ? <><line x1={x1 - 4} y1={y1} x2={x1 + 4} y2={y1} /><line x1={x2 - 4} y1={y2} x2={x2 + 4} y2={y2} /></>
         : <><line x1={x1} y1={y1 - 4} x2={x1} y2={y1 + 4} /><line x1={x2} y1={y2 - 4} x2={x2} y2={y2 + 4} /></>}
      <text x={v ? cx - off : cx} y={v ? cy : cy + off} fill={N} stroke="none" fontSize="11" fontWeight="700" textAnchor="middle" dominantBaseline="middle"
        transform={v ? `rotate(-90 ${cx - off} ${cy})` : undefined}>{text}</text>
    </g>
  );
}
const Card = ({ title, sub, children, wide = false }: { title: string; sub?: string; children: React.ReactNode; wide?: boolean }) => (
  <Reveal className={wide ? "lg:col-span-2" : ""}>
    <figure className="h-full border border-line bg-white p-5">
      <figcaption className="mb-3 flex items-baseline justify-between gap-3"><span className="text-[11px] font-bold uppercase tracking-[.16em] text-red">{title}</span>{sub && <span className="text-xs text-ink/45">{sub}</span>}</figcaption>
      {children}
    </figure>
  </Reveal>
);

const k = 44; // px / м
export default function Dimensions() {
  const w = W * k, h = H * k, l = L * k;
  const doorW = 0.92 * k, doorH = 2.0 * k, winW = 0.9 * k, winH = 0.7 * k;
  // izometr
  const c = Math.cos(Math.PI / 6), s = Math.sin(Math.PI / 6), ki = 30;
  const P = (x: number, y: number, z: number): [number, number] => [(x - z) * c * ki + 190, (x + z) * s * ki - y * ki + 120];
  const poly = (pts: [number, number][]) => pts.map((p) => p.join(",")).join(" ");
  return (
    <section id="specs" className="scroll-mt-20 bg-paper py-24 lg:py-32">
      <div className="container-x">
        <SectionHead eyebrow="03 · Хэмжээ" title="Хэмжээ ба техникийн зураг" text="Дэлгэсэн хэмжээ нь өгөгдсөн утга. Эвхэгдсэн төлөвийн зөвхөн зузааныг баталгаажуулсан; урт, өргөнийг одоогоор нэмж зохиогоогүй." />
        <dl className="mt-10 grid grid-cols-2 gap-px bg-line sm:grid-cols-4">
          {[["Урт", `${nf(L)} м`], ["Өргөн", `${nf(W)} м`], ["Өндөр", `${nf(H)} м`], ["Эвхсэн зузаан", "34 см"]].map(([a, b]) => (
            <div key={a} className="bg-white p-6"><dt className="text-sm text-ink/50">{a}</dt><dd className="mt-1 font-display text-3xl font-extrabold text-navy">{b}</dd></div>
          ))}
        </dl>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <Card title="Урд талын харагдац" sub="Дэлгэсэн">
            <svg viewBox="0 0 300 190" className="w-full" role="img" aria-label="Урд талын харагдац: өргөн 3 м, өндөр 2,7 м">
              <g transform="translate(60,20)">
                <rect x="0" y="0" width={w} height={h} fill="#f5f6f8" stroke={N} strokeWidth="2" />
                <rect x={w / 2 - 0.6 * k - winW / 2} y={h - 0.6 * H * k - winH / 2 + 0.0} width={winW} height={winH} fill="#dde8f1" stroke={N} />
                <rect x={w / 2 + 0.81 * k - doorW / 2} y={h - doorH} width={doorW} height={doorH} fill="none" stroke={N} strokeWidth="1.5" />
                <circle cx={w / 2 + 0.81 * k - doorW / 2 + 8} cy={h - doorH / 2} r="2" fill={N} />
                <line x1="-10" y1={h} x2={w + 10} y2={h} stroke={G} />
                <Dim x1={0} y1={h + 18} x2={w} y2={h + 18} text={`${nf(W)} м`} />
                <Dim x1={-18} y1={0} x2={-18} y2={h} text={`${nf(H)} м`} v />
              </g>
            </svg>
          </Card>
          <Card title="Хажуугийн харагдац" sub="Дэлгэсэн">
            <svg viewBox="0 0 340 190" className="w-full" role="img" aria-label="Хажуугийн харагдац: урт 6 м, өндөр 2,7 м">
              <g transform="translate(36,20)">
                <rect x="0" y="0" width={l} height={h} fill="#f5f6f8" stroke={N} strokeWidth="2" />
                <line x1="0" y1={h / 2} x2={l} y2={h / 2} stroke={G} strokeDasharray="4 4" />
                <line x1="-8" y1={h} x2={l + 8} y2={h} stroke={G} />
                <Dim x1={0} y1={h + 18} x2={l} y2={h + 18} text={`${nf(L)} м`} />
                <Dim x1={-14} y1={0} x2={-14} y2={h} text={`${nf(H)} м`} v />
              </g>
            </svg>
          </Card>
          <Card title="Дээрээс харахад" sub="Дэлгэсэн">
            <svg viewBox="0 0 340 190" className="w-full" role="img" aria-label="Дээрээс харагдац: 6 м × 3 м">
              <g transform="translate(36,20)">
                <rect x="0" y="0" width={l} height={w} fill="#f5f6f8" stroke={N} strokeWidth="2" />
                <rect x={l - 4} y={w / 2 + 0.81 * k - doorW / 2} width="4" height={doorW} fill={N} />
                <rect x={l - 4} y={w / 2 - 0.6 * k - winW / 2} width="4" height={winW} fill="#9bb7cf" />
                <text x={l / 2} y={w / 2} textAnchor="middle" fontSize="12" fontWeight="700" fill={N}>18 м²</text>
                <text x={l / 2} y={w / 2 + 14} textAnchor="middle" fontSize="9" fill="#667">гадна хэмжээгээр (6 × 3)</text>
                <Dim x1={0} y1={w + 18} x2={l} y2={w + 18} text={`${nf(L)} м`} />
                <Dim x1={-14} y1={0} x2={-14} y2={w} text={`${nf(W)} м`} v />
              </g>
            </svg>
          </Card>
          <Card title="Изометр" sub="Дэлгэсэн">
            <svg viewBox="0 0 380 190" className="w-full" role="img" aria-label="Изометр харагдац">
              <polygon points={poly([P(0, H, 0), P(W, H, 0), P(W, H, L), P(0, H, L)])} fill="#ffffff" stroke={N} strokeWidth="1.8" strokeLinejoin="round" />
              <polygon points={poly([P(0, 0, L), P(W, 0, L), P(W, H, L), P(0, H, L)])} fill="#eceff3" stroke={N} strokeWidth="1.8" strokeLinejoin="round" />
              <polygon points={poly([P(W, 0, 0), P(W, 0, L), P(W, H, L), P(W, H, 0)])} fill="#dfe3ea" stroke={N} strokeWidth="1.8" strokeLinejoin="round" />
              <polygon points={poly([P(0.5, 0, L), P(1.4, 0, L), P(1.4, 2, L), P(0.5, 2, L)])} fill="none" stroke={N} />
              <polygon points={poly([P(1.7, 1.2, L), P(2.6, 1.2, L), P(2.6, 1.9, L), P(1.7, 1.9, L)])} fill="#dde8f1" stroke={N} />
            </svg>
          </Card>
          <Card title="Эвхэгдсэн төлөв" sub="Хажуугаас · масштабтай зузаан" wide>
            <svg viewBox="0 0 700 120" className="w-full" role="img" aria-label="Эвхэгдсэн төлөв: зузаан 34 см">
              <g transform="translate(60,30)">
                <rect x="0" y="0" width="420" height={0.34 * 120} fill="#f5f6f8" stroke={N} strokeWidth="2" />
                <line x1="420" y1="-6" x2="420" y2={0.34 * 120 + 6} stroke={N} strokeDasharray="4 3" />
                <Dim x1={-16} y1={0} x2={-16} y2={0.34 * 120} text="34 см" v off={10} />
                <text x="440" y="14" fontSize="12" fontWeight="700" fill={N}>Урт, өргөн:</text>
                <text x="440" y="32" fontSize="12" fill="#445">{UNKNOWN}</text>
                <text x="0" y="74" fontSize="11" fill="#667">Эвхэгдсэн төлөвийн урт, өргөн баталгаажаагүй тул зурагт заагаагүй.</text>
              </g>
            </svg>
          </Card>
        </div>
        <p className="mt-4 text-xs text-ink/50">Зураглал нь ойлголт өгөх зорилготой; цонх, хаалганы байрлал, хэмжээ нь 3D загвартай ижил, баталгаажаагүй дүрслэл.</p>
      </div>
    </section>
  );
}
