import Link from "next/link";
export default function NotFound() {
  return <div className="container-x grid min-h-[70vh] place-content-center text-center"><h1 className="text-5xl font-extrabold text-navy">404</h1><p className="mt-3 text-ink/65">Хуудас олдсонгүй.</p><Link href="/" className="btn btn-primary mx-auto mt-6">Нүүр хуудас</Link></div>;
}
