import type { Metadata } from "next";
import { Suspense } from "react";
import OrderForm from "@/components/OrderForm";
import SectionHead from "@/components/SectionHead";
import { getContact, getPricing } from "@/lib/settings";

export const metadata: Metadata = { title: "Захиалга өгөх", description: "EASY HOUSE захиалгын хүсэлт илгээх." };
export const revalidate = 60;
export default async function Page() {
  const [pricing, contact] = await Promise.all([getPricing(), getContact()]);
  return (
    <div className="container-x pb-24 pt-28 lg:pt-36">
      <SectionHead eyebrow="09 · Захиалга" title="Захиалгын хүсэлт илгээх" text="Хүсэлтийг хүлээн авсны дараа компани тантай холбогдож үнэ, нөхцөлийг баталгаажуулна." />
      <div className="mt-12"><Suspense fallback={<div aria-busy="true" className="h-96" />}><OrderForm pricing={pricing} contact={contact} /></Suspense></div>
    </div>
  );
}
