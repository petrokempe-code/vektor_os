import { NextResponse } from "next/server";
import { prisma } from "../../../src/lib/db";
import { isAuthorizedAdminRequest } from "../../../src/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isAuthorizedAdminRequest(request)) {
    return NextResponse.json({ error: "Nicht autorisiert." }, { status: 401 });
  }
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "asc" },
      include: { _count: { select: { tasks: true, milestones: true } } },
    });
    return NextResponse.json({ data: products });
  } catch {
    return NextResponse.json(
      { error: "Datenbank nicht erreichbar. DATABASE_URL und Schema prüfen." },
      { status: 503 },
    );
  }
}
