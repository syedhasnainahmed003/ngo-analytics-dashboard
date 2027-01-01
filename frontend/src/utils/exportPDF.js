function formatHeader(header) {
  return header
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) =>
      char.toUpperCase()
    );
}

export default async function exportPDF(
  records,
  title = "Analytics Report",
  filename = "analytics-report",
  dateRange = {}
) {
  if (!Array.isArray(records) || records.length === 0) {
    throw new Error("No records available to export.");
  }

  // Load PDF libraries only when required
  const [{ jsPDF }, { autoTable }] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);

  const doc = new jsPDF({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
  });

  const pageWidth =
    doc.internal.pageSize.getWidth();

  const columns = Object.keys(records[0]);

  const headers = columns.map(
    (column) => formatHeader(column)
  );

  const rows = records.map((record) =>
    columns.map((column) =>
      record[column] == null
        ? "N/A"
        : String(record[column])
    )
  );

  // Dashboard heading
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(36, 123, 114);

  doc.text(
    "NGO Analytics Dashboard",
    14,
    16
  );

  // Report title
  doc.setFontSize(15);
  doc.setTextColor(30, 41, 59);

  doc.text(title, 14, 26);

  // Report information
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(100, 116, 139);

  const startDate =
    dateRange.start_date ?? "N/A";

  const endDate =
    dateRange.end_date ?? "N/A";

  doc.text(
    `Selected Period: ${startDate} to ${endDate}`,
    14,
    34
  );

  doc.text(
    `Generated On: ${new Date().toLocaleString("en-GB")}`,
    14,
    40
  );

  doc.text(
    `Total Records: ${records.length}`,
    14,
    46
  );

  // Generate report table
  autoTable(doc, {
    head: [headers],
    body: rows,
    startY: 52,

    theme: "grid",

    margin: {
      top: 15,
      right: 14,
      bottom: 18,
      left: 14,
    },

    styles: {
      font: "helvetica",
      fontSize: 8,
      cellPadding: 3,
      overflow: "linebreak",
      textColor: [30, 41, 59],
      valign: "middle",
    },

    headStyles: {
      fillColor: [36, 123, 114],
      textColor: [255, 255, 255],
      fontStyle: "bold",
    },

    alternateRowStyles: {
      fillColor: [241, 245, 249],
    },

    showHead: "everyPage",
    rowPageBreak: "avoid",
  });

  // Add page numbers
  const totalPages =
    doc.getNumberOfPages();

  for (
    let page = 1;
    page <= totalPages;
    page++
  ) {
    doc.setPage(page);

    const pageHeight =
      doc.internal.pageSize.getHeight();

    doc.setFontSize(9);
    doc.setTextColor(100, 116, 139);

    doc.text(
      "NGO Analytics | Rural Education Dashboard",
      14,
      pageHeight - 8
    );

    doc.text(
      `Page ${page} of ${totalPages}`,
      pageWidth - 14,
      pageHeight - 8,
      {
        align: "right",
      }
    );
  }

  // Download PDF
  doc.save(`${filename}.pdf`);
}