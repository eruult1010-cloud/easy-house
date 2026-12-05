import { NextResponse } from "next/server";
import { serverSupabase } from "@/lib/supabase";

const STATUSES = ["new", "contacted", "confirmed", "cancelled", "done"];
export async function PATCH(req: Request) {
  const sb = serverSupabase(); if (!sb) return NextResponse.json({ ok: false, code: "not_configured" }, { status: 501 });
  const { id, status, staff_note } = await req.json();
  if (typeof id !== "string" || (status && !STATUSES.includes(status))) return NextResponse.json({ ok: false }, { status: 422 });
  const patch: Record<string, unknown> = {}; if (status) patch.status = status; if (typeof staff_note === "string") patch.staff_note = staff_note.slice(0, 2000);
  const { error } = await sb.from("orders").update(patch).eq("id", id);
  return error ? NextResponse.json({ ok: false }, { status: 502 }) : NextResponse.json({ ok: true });
}
