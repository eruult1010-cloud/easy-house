export default function SectionHead({ eyebrow, title, text, center = false }: { eyebrow?: string; title: string; text?: string; center?: boolean }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] text-navy sm:text-4xl lg:text-[2.75rem]">{title}</h2>
      {text && <p className="mt-4 text-pretty text-base leading-relaxed text-ink/65 sm:text-lg">{text}</p>}
    </div>
  );
}
