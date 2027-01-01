import { NextResponse } from "next/server";
import { isAuthorizedAdmin } from "../../../../src/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültiges JSON." }, { status: 400 });
  }

  const token = body && typeof body === "object" && "token" in body && typeof body.token === "string"
    ? body.token
    : "";
  if (!isAuthorizedAdmin(`Bearer ${token}`)) {
    return NextResponse.json({ error: "Anmeldung fehlgeschlagen." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set("vektor_admin_session", encodeURIComponent(token), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 60 * 60 * 8,
  });
  return response;
}
