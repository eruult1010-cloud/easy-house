import SectionHead from "@/components/SectionHead";
import ContactForm from "@/components/ContactForm";
import Logo from "@/components/Logo";
import type { Contact as C } from "@/data/site";

export default function Contact({ contact: c }: { contact: C }) {
  const Row = ({ k, children }: { k: string; children: React.ReactNode }) => <div className="flex flex-col gap-0.5 py-4 sm:flex-row sm:gap-6"><dt className="w-32 shrink-0 text-sm text-ink/50">{k}</dt><dd className="font-semibold">{children}</dd></div>;
  const soon = <span className="font-normal text-ink/45">Мэдээлэл удахгүй нэмэгдэнэ</span>;
  const link = "text-navy underline underline-offset-4";
  return (
    <section id="contact" className="scroll-mt-20 py-24 lg:py-32">
      <div className="container-x">
        <SectionHead eyebrow="13 · Холбоо барих" title="Бидэнтэй холбогдоорой" />
        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-4"><Logo size={72} /><div className="font-display text-2xl font-extrabold text-navy">EASY HOUSE</div></div>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              <Row k="Утас">{c.phone ? <a className={link} href={`tel:${c.phone}`}>{c.phone}</a> : soon}</Row>
              <Row k="Messenger">{c.messenger ? <a className={link} href={c.messenger} target="_blank" rel="noopener noreferrer">Messenger-ээр бичих</a> : soon}</Row>
              <Row k="Facebook">{c.facebook ? <a className={link} href={c.facebook} target="_blank" rel="noopener noreferrer">EASY HOUSE хуудас</a> : soon}</Row>
              <Row k="Хаяг">{c.address ?? soon}</Row>
              <Row k="Ажлын цаг">{c.hours ?? soon}</Row>
            </dl>
            {c.mapsEmbed && <iframe title="Google Maps байршил" src={c.mapsEmbed} className="mt-6 h-64 w-full border border-line" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />}
          </div>
          <div className="border border-line bg-white p-6 sm:p-8"><h3 className="mb-6 font-display text-xl font-extrabold text-navy">Зурвас илгээх</h3><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}
