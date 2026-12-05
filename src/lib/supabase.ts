import { createClient } from "@supabase/supabase-js";

/** Серверийн тал дээр л ашиглана (service role). Тохируулаагүй бол null буцаана. */
export function serverSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}
