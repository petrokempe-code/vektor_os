import { NextResponse } from "next/server";
import { prisma } from "../../../src/lib/db";
import { isAuthorizedAdmin } from "../../../src/lib/admin-auth";
import { rankBacklog } from "../../../src/lib/product-manager";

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

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Ungültige Aufgabendaten." }, { status: 400 });
  }
  const input = body as Record<string, unknown>;
  if (
    typeof input.productId !== "string" || !input.productId.trim() ||
    typeof input.title !== "string" || !input.title.trim() ||
    !Number.isInteger(input.impact) || !Number.isInteger(input.confidence) ||
    typeof input.effort !== "number" ||
    !["todo", "doing", "done"].includes(String(input.status ?? "todo"))
  ) {
    return NextResponse.json({ error: "Pflichtfelder oder Datentypen sind ungültig." }, { status: 400 });
  }

  try {
    const ranked = rankBacklog([{
      id: "validation",
      title: input.title,
      impact: input.impact as number,
      confidence: input.confidence as number,
      effort: input.effort,
      status: (input.status ?? "todo") as "todo" | "doing" | "done",
    }])[0];
    const task = await prisma.backlogTask.create({
      data: {
        productId: input.productId,
        title: input.title.trim(),
        description: typeof input.description === "string" ? input.description.trim() : "",
        impact: input.impact as number,
        confidence: input.confidence as number,
        effort: input.effort,
        score: ranked.score,
        status: (input.status ?? "todo") as "todo" | "doing" | "done",
      },
    });
    return NextResponse.json({ data: task }, { status: 201 });
  } catch (error) {
    if (error instanceof RangeError) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }
    return NextResponse.json({ error: "Aufgabe konnte nicht gespeichert werden. Produkt-ID und Datenbank prüfen." }, { status: 400 });
  }
}
