import { NextResponse } from "next/server";
import { z } from "zod";
import { serverSupabase } from "@/lib/supabase";
import { contactSchema, normalizePhone } from "@/lib/validation";

const payload = contactSchema.extend({ website: z.string().max(0).optional() });

export async function POST(req: Request) {
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, code: "bad_json" }, { status: 400 }); }
  const parsed = payload.safeParse(body);
  if (!parsed.success) return NextResponse.json({ ok: false, code: "validation", errors: parsed.error.flatten().fieldErrors }, { status: 422 });
  const sb = serverSupabase();
  if (!sb) return NextResponse.json({ ok: false, code: "not_configured", message: "Зурвасын сан одоогоор холбогдоогүй тул илгээгдсэнгүй." }, { status: 501 });
  const m = parsed.data;
  const { error } = await sb.from("contact_messages").insert({ full_name: m.fullName, phone: normalizePhone(m.phone), message: m.message });
  if (error) return NextResponse.json({ ok: false, code: "db_error", message: "Хадгалж чадсангүй." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
