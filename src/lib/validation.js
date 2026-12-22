const own = (value, key) => Object.prototype.hasOwnProperty.call(value, key);

export function validateTaskInput(value) {
  const errors = [];
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { ok: false, errors: ["Body muss ein JSON-Objekt sein."] };
  }
  const input = value;
  if (typeof input.productId !== "string" || input.productId.trim().length === 0 || input.productId.length > 128) {
    errors.push("productId muss eine nicht-leere Zeichenkette mit maximal 128 Zeichen sein.");
  }
  if (typeof input.title !== "string" || input.title.trim().length === 0 || input.title.trim().length > 160) {
    errors.push("title muss 1 bis 160 Zeichen enthalten.");
  }
  if (own(input, "description") && (typeof input.description !== "string" || input.description.length > 4000)) {
    errors.push("description darf höchstens 4000 Zeichen enthalten.");
  }
  for (const key of ["impact", "confidence"]) {
    if (!Number.isInteger(input[key]) || input[key] < 1 || input[key] > 10) errors.push(key + " muss eine ganze Zahl von 1 bis 10 sein.");
  }
  if (typeof input.effort !== "number" || !Number.isFinite(input.effort) || input.effort <= 0 || input.effort > 1000) {
    errors.push("effort muss eine Zahl größer 0 und höchstens 1000 sein.");
  }
  if (own(input, "status") && !["todo", "doing", "done"].includes(input.status)) {
    errors.push("status muss todo, doing oder done sein.");
  }
  const allowed = new Set(["productId", "title", "description", "impact", "confidence", "effort", "status"]);
  for (const key of Object.keys(input)) if (!allowed.has(key)) errors.push("Unbekanntes Feld: " + key);
  return errors.length ? { ok: false, errors } : {
    ok: true,
    data: {
      productId: input.productId.trim(),
      title: input.title.trim(),
      description: input.description?.trim() ?? "",
      impact: input.impact,
      confidence: input.confidence,
      effort: input.effort,
      status: input.status ?? "todo"
    }
  };
}


export function validateMilestoneInput(value) {
  const errors = [];
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return { ok: false, errors: ["Body muss ein JSON-Objekt sein."] };
  }
  const input = value;
  if (typeof input.productId !== "string" || input.productId.trim().length === 0 || input.productId.length > 128) {
    errors.push("productId muss eine nicht-leere Zeichenkette mit maximal 128 Zeichen sein.");
  }
  if (typeof input.title !== "string" || input.title.trim().length === 0 || input.title.trim().length > 160) {
    errors.push("title muss 1 bis 160 Zeichen enthalten.");
  }
  if (Object.prototype.hasOwnProperty.call(input, "description") &&
      (typeof input.description !== "string" || input.description.length > 4000)) {
    errors.push("description darf höchstens 4000 Zeichen enthalten.");
  }
  if (Object.prototype.hasOwnProperty.call(input, "dueDate") && input.dueDate !== null) {
    const parts = typeof input.dueDate === "string" ? input.dueDate.split("-") : [];
    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);
    const validDate = parts.length === 3 &&
      parts[0].length === 4 && parts[1].length === 2 && parts[2].length === 2 &&
      parts.every((part, index) => {
        const expectedLength = index === 0 ? 4 : 2;
        return part.length === expectedLength && [...part].every(char => char >= "0" && char <= "9");
      }) &&
      Number.isInteger(year) && month >= 1 && month <= 12 &&
      day >= 1 && day <= new Date(Date.UTC(year, month, 0)).getUTCDate();
    if (!validDate) errors.push("dueDate muss ein gültiges Datum im Format YYYY-MM-DD oder null sein.");
  }
  const allowed = new Set(["productId", "title", "description", "dueDate"]);
  for (const key of Object.keys(input)) if (!allowed.has(key)) errors.push("Unbekanntes Feld: " + key);
  return errors.length ? { ok: false, errors } : {
    ok: true,
    data: {
      productId: input.productId.trim(),
      title: input.title.trim(),
      description: input.description?.trim() ?? "",
      dueDate: input.dueDate ?? null
    }
  };
}
