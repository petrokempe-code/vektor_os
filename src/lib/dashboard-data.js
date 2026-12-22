export async function loadDashboardProducts({ fallbackProducts }) {
  return { products: fallbackProducts, source: "fallback", error: "Datenbank nicht verbunden." };
}
