import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { siteUrl } from "@/data/site";
import { getContact } from "@/lib/settings";

export const revalidate = 60;
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "EASY HOUSE — Эвхэгддэг зөөврийн угсардаг сууц", template: "%s · EASY HOUSE" },
  description: "Нэг хөдөлгөөнөөр илүү их орон зай. 6 × 3 м дэлгэгддэг, ойролцоогоор 1,1 тонн жинтэй зөөврийн сууц. 3D загвараар дэлгэгдэх явцыг үзэж, урьдчилсан үнээ тооцоолон захиалгын хүсэлт илгээнэ үү.",
  openGraph: { title: "EASY HOUSE", description: "Орчин үеийн амьдрах орон зай", images: ["/media/expanded.jpg"], locale: "mn_MN", type: "website" },
};
export const viewport: Viewport = { themeColor: "#262a6b", width: "device-width", initialScale: 1 };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const contact = await getContact();
  return (
    <html lang="mn">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">Үндсэн агуулга руу очих</a>
        <Header />
        <main id="main">{children}</main>
        <Footer contact={contact} />
      </body>
    </html>
  );
}
