/**
 * @typedef {{id:string, name:string, status:"active"|"planned"|"paused", monthlyRevenue:number}} Product
 */

/**
 * @param {Product[]} products
 */
export function summarizePortfolio(products) {
  const safeProducts = Array.isArray(products) ? products : [];
  return {
    totalProducts: safeProducts.length,
    activeProducts: safeProducts.filter((product) => product.status === "active").length,
    plannedProducts: safeProducts.filter((product) => product.status === "planned").length,
    monthlyRevenue: safeProducts.reduce((total, product) => total + (Number(product.monthlyRevenue) || 0), 0)
  };
}
