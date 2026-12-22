import { NextResponse } from "next/server";
import { prisma } from "../../../src/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const tasks = await prisma.backlogTask.findMany({
      orderBy: [{ score: "desc" }, { createdAt: "asc" }],
      include: { product: { select: { id: true, name: true } } },
    });

    return NextResponse.json({ data: tasks });
  } catch {
    return NextResponse.json(
      { error: "Datenbank nicht erreichbar. DATABASE_URL und Schema prüfen." },
      { status: 503 },
    );
  }
}
