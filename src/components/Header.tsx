"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { nav } from "@/data/site";
import Logo from "./Logo";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();
  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition ${scrolled || open ? "bg-white/85 shadow-[0_1px_0_rgba(15,18,51,.06)] backdrop-blur-xl" : "bg-transparent"}`}>
      <div className="container-x flex h-16 items-center justify-between lg:h-[72px]">
        <Link href="/" className="flex items-center gap-3" aria-label="EASY HOUSE нүүр хуудас">
          <Logo size={40} />
          <span className="font-display text-[15px] font-extrabold tracking-tight text-navy">EASY HOUSE</span>
        </Link>
        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Үндсэн цэс">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="rounded-full px-3 py-2 text-[13px] font-semibold tracking-wide text-ink/70 transition hover:bg-navy/5 hover:text-navy">{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/order" className="btn btn-red !py-2.5 text-sm tracking-wide">ЗАХИАЛАХ</Link>
          <button className="grid h-10 w-10 place-items-center rounded-full xl:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mnav" aria-label={open ? "Цэс хаах" : "Цэс нээх"}>
            <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-navy" fill="none" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mnav" className="container-x flex h-[calc(100svh-4rem)] flex-col gap-1 overflow-auto pb-10 pt-4 xl:hidden" aria-label="Гар утасны цэс">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded-2xl px-3 py-3.5 font-display text-2xl font-bold text-navy active:bg-navy/5">{n.label}</Link>
          ))}
          <Link href="/order" className="btn btn-red mt-4">ЗАХИАЛАХ</Link>
        </nav>
      )}
    </header>
  );
}
