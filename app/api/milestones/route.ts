import { NextResponse } from "next/server";
import { prisma } from "../../../src/lib/db";
import { isAuthorizedAdmin } from "../../../src/lib/admin-auth";
import { validateMilestoneInput } from "../../../src/lib/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const milestones = await prisma.roadmapMilestone.findMany({
      orderBy: [{ dueDate: "asc" }, { createdAt: "asc" }],
      include: { product: { select: { id: true, name: true } } },
    });
    return NextResponse.json({ data: milestones });
  } catch {
    return NextResponse.json(
      { error: "Datenbank nicht erreichbar. DATABASE_URL und Schema prüfen." },
      { status: 503 },
    );
  }
}

export async function POST(request: Request) {
  if (!isAuthorizedAdmin(request.headers.get("authorization") ?? undefined)) {
    return NextResponse.json({ error: "Nicht autorisiert." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Ungültiges JSON." }, { status: 400 });
  }

  const validation = validateMilestoneInput(body);
  if (!validation.ok || !validation.data) {
    return NextResponse.json(
      { error: "Ungültige Meilensteindaten.", details: validation.errors ?? ["Validierung fehlgeschlagen."] },
      { status: 400 },
    );
  }
  const input = validation.data;

  try {
    const milestone = await prisma.roadmapMilestone.create({
      data: {
        productId: input.productId,
        title: input.title,
        description: input.description,
        dueDate: input.dueDate ? new Date(input.dueDate + "T00:00:00.000Z") : null,
      },
    });
    return NextResponse.json({ data: milestone }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Meilenstein konnte nicht gespeichert werden. Produkt-ID und Datenbank prüfen." },
      { status: 400 },
    );
  }
}
