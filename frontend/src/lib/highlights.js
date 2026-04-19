const normalizeValue = (value) => String(value || "").toLowerCase();


export const buildCompanyHighlights = (company = {}) => {
  const strengths = [];
  const risks = [];

  if (normalizeValue(company["Brand value"]).includes("high")) {
    strengths.push(`Brand value: ${company["Brand value"]}`);
  }
  if (normalizeValue(company["Profitability Status"]).includes("profit")) {
    strengths.push(`Profitability: ${company["Profitability Status"]}`);
  }
  if (normalizeValue(company["AI/ML Adoption Level"]).includes("high")) {
    strengths.push(`Technology adoption: ${company["AI/ML Adoption Level"]}`);
  }
  if (normalizeValue(company["Learning culture"]).includes("strong")) {
    strengths.push(`Learning culture: ${company["Learning culture"]}`);
  }

  if (normalizeValue(company["Burnout risk"]).includes("high")) {
    risks.push(`Burnout risk: ${company["Burnout risk"]}`);
  }
  if (normalizeValue(company["Profitability Status"]).includes("not profitable")) {
    risks.push(`Profitability risk: ${company["Profitability Status"]}`);
  }
  if (normalizeValue(company["Customer Concentration Risk"]).includes("yes")) {
    risks.push(`Customer concentration risk: ${company["Customer Concentration Risk"]}`);
  }
  if (company["Legal Issues / Controversies"]) {
    risks.push(`Legal issues / controversies: ${company["Legal Issues / Controversies"]}`);
  }

  return {
    strengths: strengths.slice(0, 4),
    weaknesses: risks.slice(0, 2),
    risks: risks.slice(0, 4),
  };
};