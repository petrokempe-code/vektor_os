/** Basic unit economics helpers. Monetary inputs are in EUR, not cents. */
export function calculateUnitEconomics({ price, variableCost, fixedCosts }) {
  for (const [name, value] of Object.entries({ price, variableCost, fixedCosts })) {
    if (!Number.isFinite(value) || value < 0) throw new RangeError(name + " must be a non-negative number");
  }
  if (price <= variableCost) throw new RangeError("price must exceed variableCost");
  const contribution = price - variableCost;
  const breakEvenUnits = Math.ceil(fixedCosts / contribution);
  return {
    contribution: Number(contribution.toFixed(2)),
    contributionMargin: Number((contribution / price * 100).toFixed(2)),
    breakEvenUnits,
    breakEvenRevenue: Number((breakEvenUnits * price).toFixed(2))
  };
}

/** A concept passes only when all evidence gates are met; no revenue promise is implied. */
export function evaluateValidation({ interviews, qualifiedLeads, paidPreorders, targetInterviews = 10, targetLeads = 5, targetPreorders = 1 }) {
  const values = { interviews, qualifiedLeads, paidPreorders, targetInterviews, targetLeads, targetPreorders };
  for (const [name, value] of Object.entries(values)) {
    if (!Number.isInteger(value) || value < 0) throw new RangeError(name + " must be a non-negative integer");
  }
  const gates = {
    customerDiscovery: interviews >= targetInterviews,
    demandEvidence: qualifiedLeads >= targetLeads,
    willingnessToPay: paidPreorders >= targetPreorders
  };
  return { gates, passed: Object.values(gates).every(Boolean) };
}
