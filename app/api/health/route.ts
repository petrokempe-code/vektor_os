import { NextResponse } from "next/server";
import { prisma } from "../../../src/lib/db";
import { checkDatabaseHealth } from "../../../src/lib/database-health.js";

export const dynamic = "force-dynamic";

export async function GET() {
  const health = await checkDatabaseHealth({
    databaseUrl: process.env.DATABASE_URL,
    query: () => prisma.$queryRaw`SELECT 1`,
  });

  if (!health.ok) {
    return NextResponse.json(
      { status: "unavailable", reason: health.reason },
      { status: health.status },
    );
  }

  return NextResponse.json({ status: "ok", database: "connected" });
}
