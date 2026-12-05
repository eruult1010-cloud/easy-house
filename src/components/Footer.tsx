import Link from "next/link";
import type { Contact } from "@/data/site";
import Logo from "./Logo";

export default function Footer({ contact: c }: { contact: Contact }) {
  const L = ({ href, children }: { href: string; children: React.ReactNode }) => <li><Link className="text-white/80 hover:text-white" href={href}>{children}</Link></li>;
  return (
    <footer className="bg-navy-deep text-white">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3"><Logo size={48} /><span className="font-display text-lg font-extrabold">EASY HOUSE</span></div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/65">Эвхэгддэг зөөврийн угсардаг сууц. Нэг хөдөлгөөнөөр илүү их орон зай.</p>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.16em] text-white/45">Бүтээгдэхүүн</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <L href="/#viewer">3D загвар</L><L href="/#specs">Хэмжээ ба үзүүлэлт</L><L href="/#how">Хэрхэн ажилладаг вэ?</L><L href="/#price">Үнэ ба тооцоолуур</L><L href="/order">Захиалах</L>
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-bold uppercase tracking-[.16em] text-white/45">Холбоо барих</h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>{c.phone ? <a href={`tel:${c.phone}`}>{c.phone}</a> : "Утас: мэдээлэл удахгүй"}</li>
            {c.facebook && <li><a href={c.facebook} target="_blank" rel="noopener noreferrer">Facebook</a></li>}
            <li><Link href="/#contact" className="underline underline-offset-4">Зурвас илгээх</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-white/45">© {new Date().getFullYear()} EASY HOUSE. Бүх эрх хуулиар хамгаалагдсан.</div>
    </footer>
  );
}
