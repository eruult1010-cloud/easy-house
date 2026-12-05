import { z } from "zod";

/** Монгол утасны дугаар: 8 орон, 6/7/8/9-өөр эхэлнэ; +976 / 976 / 00976 угтвар зөвшөөрнө. */
export const normalizePhone = (raw: string) => raw.replace(/[\s\-()]/g, "").replace(/^(\+?976|00976)/, "");
export const isMnPhone = (raw: string) => /^[6-9]\d{7}$/.test(normalizePhone(raw));

const consent = z.literal(true, { message: "Нууцлалын мэдэгдэлтэй танилцаж зөвшөөрнө үү" });
export const orderSchema = z.object({
  fullName: z.string().trim().min(2, "Нэрээ бичнэ үү").max(120),
  phone: z.string().refine(isMnPhone, "Утасны дугаар 8 оронтой байх ёстой (жишээ: 99112233)"),
  email: z.string().trim().email("И-мэйл буруу байна").optional().or(z.literal("")),
  region: z.enum(["ub", "rural"], { message: "Байршлын төрлөө сонгоно уу" }),
  location: z.string().trim().min(2, "Байршлаа (дүүрэг/аймаг, хаяг) бичнэ үү").max(300),
  installOn: z.boolean(),
  options: z.array(z.string()).max(30),
  comments: z.string().max(2000).optional().default(""),
  consent,
});
export type OrderInput = z.infer<typeof orderSchema>;

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Нэрээ бичнэ үү").max(120),
  phone: z.string().refine(isMnPhone, "Утасны дугаар 8 оронтой байх ёстой"),
  message: z.string().trim().min(5, "Зурвасаа бичнэ үү").max(3000),
  consent,
});
export type ContactInput = z.infer<typeof contactSchema>;
