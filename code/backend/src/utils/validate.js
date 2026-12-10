const FORBIDDEN_OPERATORS = new Set(["$where", "$function", "$accumulator"]);

export function hasForbiddenOperators(value) {
  if (Array.isArray(value)) {
    return value.some((item) => hasForbiddenOperators(item));
  }

  if (value && typeof value === "object") {
    return Object.entries(value).some(([key, nestedValue]) => {
      if (FORBIDDEN_OPERATORS.has(key)) {
        return true;
      }
      return hasForbiddenOperators(nestedValue);
    });
  }

  return false;
}

export function normalizeQueryText(text) {
  return String(text || "")
    .replace(/\s+/g, "")
    .replace(/["']/g, "")
    .toLowerCase();
}
