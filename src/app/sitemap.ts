import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
export default function sitemap(): MetadataRoute.Sitemap { return ["", "/order"].map((p) => ({ url: `${siteUrl}${p}` })); }
