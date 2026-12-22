/**
 * Load persisted portfolio data without presenting preview values as database records.
 * @param {{fallbackProducts: Array<any>, findMany: () => Promise<Array<any>>}} options
 */
export async function loadDashboardProducts({ fallbackProducts, findMany }) {
  try {
    const records = await findMany();
    return {
      source: "database",
      error: "",
      products: records.map((product) => ({
        id: product.id,
        name: product.name,
        description: product.description,
        status: product.status,
        monthlyRevenue: product.monthlyRevenueCents / 100,
        taskCount: product._count?.tasks ?? 0,
        milestoneCount: product._count?.milestones ?? 0
      }))
    };
  } catch {
    return {
      source: "fallback",
      error: "Datenbank nicht verbunden. Es werden lokale Vorschauwerte angezeigt.",
      products: fallbackProducts
    };
  }
}
