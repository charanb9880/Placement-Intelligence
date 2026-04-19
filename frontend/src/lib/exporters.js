const escapeCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;


const downloadCsv = (filename, rows) => {
  const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
};


export const exportFilteredCompaniesCsv = (companies = []) => {
  const headers = [
    "Company Name",
    "Category",
    "Employee Size",
    "Focus Sectors / Industries",
    "Hiring Velocity",
    "Profitability Status",
  ];
  const rows = [headers.map(escapeCell).join(",")];
  companies.forEach((company) => {
    rows.push(headers.map((header) => escapeCell(company[header])).join(","));
  });
  downloadCsv("filtered-company-list.csv", rows);
};


export const exportComparisonCsv = (comparison, sections) => {
  if (!comparison) {
    return;
  }

  const rows = [["Section", "Field", comparison.left_company?.["Company Name"], comparison.right_company?.["Company Name"]].map(escapeCell).join(",")];
  sections.forEach((section) => {
    section.fields.forEach((field) => {
      rows.push([
        escapeCell(section.title),
        escapeCell(field),
        escapeCell(comparison.left_company?.[field]),
        escapeCell(comparison.right_company?.[field]),
      ].join(","));
    });
  });

  downloadCsv("company-comparison.csv", rows);
};