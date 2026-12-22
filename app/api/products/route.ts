import { NextResponse } from "next/server";
import { prisma } from "../../../src/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      orderBy: { createdAt: "asc" },
      include: {
        _count: { select: { tasks: true, milestones: true } },
      },
    });

    return NextResponse.json({ data: products });
  } catch {
    return NextResponse.json(
      { error: "Datenbank nicht erreichbar. DATABASE_URL und Schema prüfen." },
      { status: 503 },
    );
  }
}
