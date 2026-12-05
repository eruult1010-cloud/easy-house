import { NextResponse } from "next/server";
import { serverSupabase } from "@/lib/supabase";

const OK = ["image/jpeg", "image/png", "image/webp", "model/gltf-binary", "application/octet-stream"];
export async function POST(req: Request) {
  const sb = serverSupabase(); if (!sb) return NextResponse.json({ ok: false, code: "not_configured" }, { status: 501 });
  const form = await req.formData(); const file = form.get("file");
  if (!(file instanceof File) || file.size > 50 * 1024 * 1024 || !OK.includes(file.type)) return NextResponse.json({ ok: false, message: "Файл буруу (jpg/png/webp/glb, ≤50MB)" }, { status: 422 });
  const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const { error } = await sb.storage.from("product-assets").upload(path, file, { contentType: file.type });
  if (error) return NextResponse.json({ ok: false }, { status: 502 });
  const { data } = sb.storage.from("product-assets").getPublicUrl(path);
  return NextResponse.json({ ok: true, url: data.publicUrl });
}
