import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { allOptions } from "@/data/options";
import { quote } from "@/lib/calc";
import { getPricing } from "@/lib/settings";
import { serverSupabase } from "@/lib/supabase";
import { normalizePhone, orderSchema } from "@/lib/validation";

const payload = orderSchema.extend({ website: z.string().max(0).optional() });

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, code: "bad_json", message: "Буруу хүсэлт" }, { status: 400 }); }
  const parsed = payload.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, code: "validation", errors: parsed.error.flatten().fieldErrors }, { status: 422 });
  const o = parsed.data;
  const known = o.options.filter((id) => allOptions.some((x) => x.id === id));
  // Үнийг сервер дээр дахин тооцно (клиентийн дүнд найдахгүй)
  const pricing = await getPricing();
  const q = quote(pricing, known, o.region, o.installOn);

  const sb = serverSupabase();
  if (!sb) return NextResponse.json({ ok: false, code: "not_configured", message: "Захиалгын сан одоогоор холбогдоогүй тул хүсэлт хадгалагдсангүй." }, { status: 501 });

  const refCode = "EH-" + randomBytes(4).toString("hex").toUpperCase();
  const { error } = await sb.from("orders").insert({
    ref: refCode, full_name: o.fullName, phone: normalizePhone(o.phone), email: o.email || null,
    region: o.region, location: o.location, install_on: o.installOn, options: known,
    base_price_mnt: q.base, install_fee_mnt: q.installation, delivery_fee_mnt: q.delivery, estimated_total_mnt: q.total, price_confirmed: true,
    comments: o.comments || null, status: "new",
  });
  if (error) return NextResponse.json({ ok: false, code: "db_error", message: "Хадгалж чадсангүй. Дахин оролдоно уу." }, { status: 502 });
  return NextResponse.json({ ok: true, ref: refCode });
}
