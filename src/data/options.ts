/**
 * Тохируулагчийн сонголтууд. Зөвхөн компанийн баталгаажуулсан боломжуудыг оруулсан
 * (хаалга/цонх, дотор засал, тавилга). Цахилгаан нь стандарт бүрдэлд багтсан тул сонголт биш. Үнэ нь баталгаажаагүй тул `priceMNT: null` → "Үнэ лавлах".
 * Үнэ тогтоогдмогц `priceMNT`-д тоо бичнэ — тооцоолуур автоматаар оруулна.
 */
export type Option = { id: string; label: string; note?: string; priceMNT: number | null };
export type OptionGroup = { id: string; label: string; intro: string; multiple?: boolean; items: Option[] };

export const optionGroups: OptionGroup[] = [
  { id: "door-window", label: "Хаалга, цонх", intro: "Хаалга, цонх суурилуулах боломжтой. Байршил, тоог тайлбар хэсэгт бичнэ үү.", multiple: true,
    items: [{ id: "dw-door", label: "Хаалга суурилуулах", priceMNT: null }, { id: "dw-window", label: "Цонх суурилуулах", priceMNT: null }] },
  { id: "interior", label: "Дотор засал", intro: "Дотор өнгөлгөө хийх боломжтой. Материал, өнгө нь тусад нь тохиролцоно.", multiple: true,
    items: [{ id: "in-finish", label: "Дотор засал хийлгэх", priceMNT: null }] },
  { id: "furnishing", label: "Нэмэлт тавилга", intro: "Тавилга нь стандарт бүрдэлд ороогүй. Хүсвэл тайлбарт бичнэ үү.", multiple: true,
    items: [{ id: "fu-furn", label: "Тавилгын санал авах", priceMNT: null }] },
];
export const allOptions = optionGroups.flatMap((g) => g.items);
