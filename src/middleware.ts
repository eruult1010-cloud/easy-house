import { NextResponse, type NextRequest } from "next/server";

/** /admin болон /api/admin: HTTP Basic (ADMIN_USER / ADMIN_PASSWORD). Тохируулаагүй бол 404. */
export function middleware(req: NextRequest) {
  const user = process.env.ADMIN_USER, pass = process.env.ADMIN_PASSWORD;
  if (!user || !pass) return new NextResponse("Not found", { status: 404 });
  const h = req.headers.get("authorization");
  if (h?.startsWith("Basic ")) {
    const [u, ...rest] = atob(h.slice(6)).split(":");
    const p = rest.join(":");
    if (u === user && p === pass) return NextResponse.next();
  }
  return new NextResponse("Нэвтрэх шаардлагатай", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="EASY HOUSE admin", charset="UTF-8"' } });
}
export const config = { matcher: ["/admin/:path*", "/api/admin/:path*"] };
