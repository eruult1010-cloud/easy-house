import { defaultContact, type Contact } from "@/data/site";
import { defaultPricing, type Pricing } from "@/data/pricing";
import { serverSupabase } from "./supabase";

async function read<T>(key: string, fallback: T): Promise<T> {
  const sb = serverSupabase();
  if (!sb) return fallback;
  try {
    const { data } = await sb.from("site_settings").select("value").eq("key", key).maybeSingle();
    return data?.value ? { ...fallback, ...(data.value as object) } : fallback;
  } catch { return fallback; }
}
export const getPricing = (): Promise<Pricing> => read("pricing", defaultPricing);
export const getContact = (): Promise<Contact> => read("contact", defaultContact);
