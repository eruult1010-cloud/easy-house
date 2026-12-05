import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";

export default function FactoryVideo() {
  return (
    <section className="bg-navy-deep py-24 text-white lg:py-32">
      <div className="container-x grid items-center gap-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <div className="eyebrow !text-[#ff7a7d]">Бодит бичлэг</div>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">Үйлдвэрийн бичлэг дээрх дэлгэлт</h2>
          <p className="mt-4 leading-relaxed text-white/70">Бидний 3D загвар энэ бичлэгт харагдаж буй механизмд тулгуурласан: дээвэр босох үед хажуугийн хана X хэлбэрээр шулуун болж, төгсгөлийн хана шалны шарниртай босно. 3D харуулалт нь тоймлосон загвар болохыг анхаарна уу.</p>
        </div>
        <Reveal>
          <video className="aspect-video w-full rounded-lg bg-black shadow-2xl" controls playsInline preload="none" poster="/media/scissor.jpg" aria-label="EASY HOUSE дэлгэгдэх үйлдвэрийн бичлэг">
            <source src="/media/factory.mp4" type="video/mp4" />
            Таны хөтөч видео тоглуулахгүй байна.
          </video>
        </Reveal>
      </div>
    </section>
  );
}
