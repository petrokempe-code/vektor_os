export async function checkDatabaseHealth({ databaseUrl, query }) {
  if (!databaseUrl) {
    return { ok: false, status: 503, reason: "DATABASE_URL is not configured." };
  }

  try {
    await query();
    return { ok: true, status: 200, reason: null };
  } catch {
    return { ok: false, status: 503, reason: "Database connection failed." };
  }
}
