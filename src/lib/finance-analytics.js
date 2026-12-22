/** Financial snapshot helper. Inputs are EUR values from recorded transactions. */
export function calculateFinancialSnapshot({ revenue, variableCosts, fixedCosts, cashBalance, monthlyBurn }) {
  const values = { revenue, variableCosts, fixedCosts, cashBalance, monthlyBurn };
  for (const [name, value] of Object.entries(values)) {
    if (!Number.isFinite(value) || value < 0) throw new RangeError(name + " must be non-negative");
  }
  const totalCosts = variableCosts + fixedCosts;
  const netResult = revenue - totalCosts;
  return {
    totalCosts: Number(totalCosts.toFixed(2)),
    netResult: Number(netResult.toFixed(2)),
    grossMargin: revenue ? Number(((revenue - variableCosts) / revenue * 100).toFixed(2)) : null,
    runwayMonths: monthlyBurn > 0 ? Number((cashBalance / monthlyBurn).toFixed(1)) : null,
    breakEvenRevenue: totalCosts
  };
}
