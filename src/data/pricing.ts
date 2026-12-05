/**
 * Үнийн анхдагч тохиргоо (компанийн эцсийн мэдээлэл). Админ самбараас (Supabase `site_settings.pricing`) засна.
 * - basePriceMNT: сууцны суурь үнэ — "-өөс эхэлнэ" (тохиргоо бүрт тогтмол үнэ биш).
 * - deliveryUB / deliveryRural: хүргэлт (суурь үнэнд ордоггүй, нэмэгдэнэ).
 * - installIncluded: угсралт жишиг багцын үнэд орсон эсэх. true үед угсралтыг дахин НЭМЖ тооцохгүй.
 * - installFeeMNT: угсралт тусад нь тооцогдох бол л хэрэглэгдэнэ (өгөгдсөн мэдээлэлд тусдаа дүн байхгүй → 0).
 * - packagePriceMNT: "Хүргэлт, угсралттай жишиг үнэ" — зөвхөн жишээ дүн, суурь үнэ биш.
 */
export type Pricing = {
  basePriceMNT: number;
  deliveryUB: number;
  deliveryRural: number;
  installIncluded: boolean;
  installFeeMNT: number;
  packagePriceMNT: number;
};
export const defaultPricing: Pricing = {
  basePriceMNT: 3_800_000,
  deliveryUB: 500_000,
  deliveryRural: 700_000,
  installIncluded: true,
  installFeeMNT: 0,
  packagePriceMNT: 4_500_000,
};
