/**
 * ЕРӨНХИЙ ӨГӨГДЛИЙН ЭХ СУРВАЛЖ — ганц бүтээгдэхүүн.
 * `source`: "supplied" = компаниас өгсөн мэдээлэл, "approx" = ойролцоо, "company-stated" = компанийн мэдэгдсэн, "calculated" = тооцоолсон.
 * Мэдэгдэхгүй зүйл `null` → сайт "Дэлгэрэнгүй мэдээлэл авах" гэж харуулна. Таамаглаж бөглөхгүй.
 */
export const UNKNOWN = "Дэлгэрэнгүй мэдээлэл авах";

export const product = {
  name: "EASY HOUSE",
  fullName: "EASY HOUSE — Эвхэгддэг зөөврийн угсардаг сууц",
  dims: { length: 6, width: 3, height: 2.7 }, // м (дэлгэсэн, supplied)
  folded: { thickness: 0.34, length: null as number | null, width: null as number | null }, // thickness м (supplied)
  weightTons: 1.1, // approx (supplied)
  insulation: { thicknessCm: 6.5, material: "Шатдаггүй базальт чулуун ноос (rock wool)" },
  assemblyMinutes: 10, // company-stated, approx
  /** 6×3 гадна хэмжээнээс тооцоолсон; ашиглах дотор талбай БИШ */
  grossArea: 6 * 3,
};

export const nf = (n: number, d = 2) => n.toFixed(d).replace(".", ",");
export const mnt = (n: number) => `${Math.round(n).toLocaleString("en-US")}₮`;
