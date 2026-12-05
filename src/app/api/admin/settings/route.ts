import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";
import { serverSupabase } from "@/lib/supabase";

const money = z.number().int().min(0).max(1e10);
const schemas = {
  pricing: z.object({ basePriceMNT: money, deliveryUB: money, deliveryRural: money, installIncluded: z.boolean(), installFeeMNT: money, packagePriceMNT: money }),
  contact: z.object({
    phone: z.string().max(40).nullable(), email: z.string().max(120).nullable(),
    facebook: z.string().url().max(300).nullable(), messenger: z.string().url().max(300).nullable(),
    address: z.string().max(300).nullable(), hours: z.string().max(200).nullable(), mapsEmbed: z.string().url().max(1000).nullable(),
  }),
} as const;

export async function PUT(req: Request) {
  const sb = serverSupabase();
  if (!sb) return NextResponse.json({ ok: false, code: "not_configured" }, { status: 501 });
  const { key, value } = await req.json().catch(() => ({}));
  const schema = schemas[key as keyof typeof schemas];
  if (!schema) return NextResponse.json({ ok: false, message: "Тодорхойгүй тохиргоо" }, { status: 422 });
  const parsed = schema.safeParse(value);
  if (!parsed.success) return NextResponse.json({ ok: false, message: "Утга буруу байна" }, { status: 422 });
  const { error } = await sb.from("site_settings").upsert({ key, value: parsed.data, updated_at: new Date().toISOString() });
  if (error) return NextResponse.json({ ok: false }, { status: 502 });
  revalidatePath("/", "layout");
  return NextResponse.json({ ok: true });
}
