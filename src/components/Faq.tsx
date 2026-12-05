"use client";
import Link from "next/link";
import { useState } from "react";
import { buildFaq } from "@/data/faq";
import type { Pricing } from "@/data/pricing";

export default function Faq({ pricing }: { pricing: Pricing }) {
  const [open, setOpen] = useState<number | null>(0);
  const items = buildFaq(pricing);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q}>
            <h3>
              <button className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-lg font-bold text-navy" aria-expanded={isOpen} aria-controls={`faq-${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                {f.q}
                <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${isOpen ? "rotate-45 bg-navy text-white" : "bg-navy/8"}`} aria-hidden>+</span>
              </button>
            </h3>
            <div id={`faq-${i}`} role="region" hidden={!isOpen} className="pb-6 pr-10 text-ink/70">
              {f.a ? <p className="max-w-3xl leading-relaxed">{f.a}</p> : (
                <p className="max-w-3xl leading-relaxed">Дэлгэрэнгүй мэдээлэл авах — баталгаажсан хариулт одоогоор байхгүй. <Link href="/#contact" className="font-semibold text-navy underline underline-offset-4">Компанитай холбогдоно уу</Link>.</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
