import { allOptions } from "@/data/options";
import type { Pricing } from "@/data/pricing";

export type Region = "ub" | "rural";
export type Quote = {
  base: number; delivery: number; installation: number; installOn: boolean; installIncluded: boolean; region: Region;
  priced: { label: string; priceMNT: number }[]; unpriced: string[];
  total: number; package: number;
};

/** Суурь үнэ (-өөс) + үнэтэй нэмэлт + хүргэлт + (угсралт тусад нь тооцогдох бол) = урьдчилсан нийт. */
export function quote(p: Pricing, selected: string[], region: Region, installOn: boolean): Quote {
  const opts = selected.map((id) => allOptions.find((o) => o.id === id)).filter(Boolean) as typeof allOptions;
  const priced = opts.filter((o) => o.priceMNT !== null).map((o) => ({ label: o.label, priceMNT: o.priceMNT as number }));
  const unpriced = opts.filter((o) => o.priceMNT === null).map((o) => o.label);
  const delivery = region === "ub" ? p.deliveryUB : p.deliveryRural;
  const installation = installOn && !p.installIncluded ? p.installFeeMNT : 0;
  const total = p.basePriceMNT + priced.reduce((s, x) => s + x.priceMNT, 0) + delivery + installation;
  return { base: p.basePriceMNT, delivery, installation, installOn, installIncluded: p.installIncluded, region, priced, unpriced, total, package: p.packagePriceMNT };
}
