export const formatValue = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Not available";
  }

  if (typeof value === "string" && value.startsWith("http")) {
    return value;
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value);
};


export const isUrl = (value) => typeof value === "string" && /^https?:\/\//i.test(value);


export const extractPrimaryUrl = (value) => {
  if (!value) {
    return null;
  }

  const parts = String(value)
    .split(/[;,]/)
    .map((part) => part.trim())
    .filter((part) => /^https?:\/\//i.test(part));

  return parts[0] || null;
};


export const truncate = (value, maxLength = 140) => {
  const text = formatValue(value);
  if (text.length <= maxLength) {
    return text;
  }
  return `${text.slice(0, maxLength)}…`;
};


export const getCompanyIdentifier = (company) => company?.company_id ?? company?.["Company Name"];


export const getCompanyHeadline = (company) => company?.["Company Name"] || company?.["Short Name"] || "Company";


export const toOptions = (values = []) => values.map((value) => ({ label: value, value }));


export const buildChartPalette = () => ["#0055ff", "#1f2937", "#71717a", "#d4d4d8", "#cbd5e1", "#10b981"];