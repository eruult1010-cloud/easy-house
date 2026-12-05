import Hero from "@/components/sections/Hero";
import Dimensions from "@/components/sections/Dimensions";
import HowItWorks from "@/components/sections/HowItWorks";
import FactoryVideo from "@/components/sections/FactoryVideo";
import Specs from "@/components/sections/Specs";
import Interior from "@/components/sections/Interior";
import { Configurator, PriceCalculator } from "@/components/sections/ConfigPrice";
import Delivery from "@/components/sections/Delivery";
import Why from "@/components/sections/Why";
import Contact from "@/components/sections/Contact";
import HouseViewer from "@/components/HouseViewer";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import { getContact, getPricing } from "@/lib/settings";

export const revalidate = 60;
export default async function Home() {
  const [pricing, contact] = await Promise.all([getPricing(), getContact()]);
  return (
    <>
      <Hero />
      <section id="viewer" className="scroll-mt-20 py-24 lg:py-32">
        <div className="container-x">
          <SectionHead eyebrow="02 · 3D загвар" title="Дэлгэгдэх явцыг өөрөө удирдаарай" text="Эргүүлж, ойртуулж, дотор талыг нь үзнэ. Хавтан бүр өөрийн шарниртайгаар хөдөлнө." />
          <Reveal className="mt-10"><HouseViewer /></Reveal>
        </div>
      </section>
      <Dimensions />
      <HowItWorks />
      <FactoryVideo />
      <Specs />
      <Interior />
      <Configurator />
      <PriceCalculator pricing={pricing} />
      <Delivery pricing={pricing} />
      <Why />
      <section id="faq" className="scroll-mt-20 py-24 lg:py-32">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.7fr]"><SectionHead eyebrow="12 · Асуулт" title="Түгээмэл асуулт" text="Зөвхөн баталгаатай хариулт. Мэдээлэл байхгүй асуултад холбоо барих сонголтыг санал болгоно." /><Faq pricing={pricing} /></div>
      </section>
      <Contact contact={contact} />
    </>
  );
}
