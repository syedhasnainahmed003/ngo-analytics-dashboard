
function escapeCSV(value) {
  let text = value == null ? "" : String(value);

  // Prevent spreadsheet formula injection
  if (/^\s*[=+\-@\t\r\n]/.test(text)) {
    text = "'" + text;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

function formatHeader(header) {
  return header
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) =>
      char.toUpperCase()
    );
}

export default function exportCSV(
  records,
  filename = "analytics-report"
) {
  if (!Array.isArray(records) || records.length === 0) {
    throw new Error("No records available to export.");
  }

  const columns = Object.keys(records[0]);

  const headers = columns
    .map((column) =>
      escapeCSV(formatHeader(column))
    )
    .join(",");

  const rows = records.map((record) =>
    columns
      .map((column) =>
        escapeCSV(record[column])
      )
      .join(",")
  );

  const csvContent = [
    headers,
    ...rows,
  ].join("\r\n");

  const blob = new Blob(
    ["\uFEFF", csvContent],
    {
      type: "text/csv;charset=utf-8;",
    }
  );

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;
  link.download = `${filename}.csv`;

  document.body.appendChild(link);

  link.click();

  document.body.removeChild(link);

  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}
