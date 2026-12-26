
"use client";

import { useState } from "react";

import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";

import DownloadIcon from "@mui/icons-material/Download";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import AssessmentIcon from "@mui/icons-material/Assessment";

import RecordsTable from "../tables/RecordsTable";

import useAnalyticsData from "../../hooks/useAnalyticsData";
import { getRecords } from "../../services/api";

import exportCSV from "../../utils/exportCSV";
import exportPDF from "../../utils/exportPDF";

const reportTypes = [
  {
    value: "enrollments",
    label: "Enrollment Report",
  },
  {
    value: "attendance",
    label: "Attendance Report",
  },
  {
    value: "programmes",
    label: "Programme Report",
  },
  {
    value: "students",
    label: "Student Report",
  },
  {
    value: "volunteers",
    label: "New Volunteer Report",
  },
];

const reportFetchers = Object.fromEntries(
  reportTypes.map((report) => [
    report.value,
    (dateRange) =>
      getRecords({
        ...dateRange,
        type: report.value,
      }),
  ])
);

export default function ReportsSection({
  dateRange,
}) {
  const [reportType, setReportType] =
    useState("enrollments");

  const [exportError, setExportError] =
    useState("");

  const {
    data,
    loading,
    error,
    retry,
  } = useAnalyticsData(
    reportFetchers[reportType],
    dateRange
  );

  const records = data?.records ?? [];

  const reportTitle =
    reportTypes.find(
      (report) => report.value === reportType
    )?.label ?? "Analytics Report";

  const filename =
    `${reportType}-report-` +
    `${dateRange.start_date}-to-` +
    `${dateRange.end_date}`;

  const canExport =
    !loading && !error && records.length > 0;

  function handleCSVExport() {
    setExportError("");

    try {
      exportCSV(records, filename);
    } catch (err) {
      setExportError(
        err.message || "CSV export failed."
      );
    }
  }

  function handlePDFExport() {
    setExportError("");

    try {
      exportPDF(
        records,
        reportTitle,
        filename,
        dateRange
      );
    } catch (err) {
      setExportError(
        err.message || "PDF export failed."
      );
    }
  }

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Reports and Exports
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Generate and download education analytics
        reports for the selected date range.
      </Typography>

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              mb: 3,
            }}
          >
            <AssessmentIcon color="primary" />

            <Typography variant="h6">
              Report Configuration
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(2, minmax(0, 1fr))",
              },
              gap: 3,
              mb: 3,
            }}
          >
            <TextField
              select
              label="Report Type"
              value={reportType}
              onChange={(event) => {
                setReportType(event.target.value);
                setExportError("");
              }}
              disabled={loading}
              fullWidth
            >
              {reportTypes.map((report) => (
                <MenuItem
                  key={report.value}
                  value={report.value}
                >
                  {report.label}
                </MenuItem>
              ))}
            </TextField>

            <Box>
              <Typography
                variant="body2"
                color="text.secondary"
              >
                Selected Period
              </Typography>

              <Typography sx={{ fontWeight: 600 }}>
                {dateRange.start_date}
                {" to "}
                {dateRange.end_date}
              </Typography>
            </Box>
          </Box>

          <Typography
            variant="body2"
            color="text.secondary"
          >
            Available Records
          </Typography>

          <Typography
            variant="h4"
            sx={{ mb: 3 }}
          >
            {loading
              ? "Loading..."
              : error
              ? "N/A"
              : records.length.toLocaleString()}
          </Typography>

          <Box
            sx={{
              display: "flex",
              flexDirection: {
                xs: "column",
                sm: "row",
              },
              gap: 2,
            }}
          >
            <Button
              variant="contained"
              color="success"
              startIcon={<DownloadIcon />}
              onClick={handleCSVExport}
              disabled={!canExport}
            >
              Export CSV
            </Button>

            <Button
              variant="contained"
              color="error"
              startIcon={<PictureAsPdfIcon />}
              onClick={handlePDFExport}
              disabled={!canExport}
            >
              Export PDF
            </Button>
          </Box>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 2 }}
          >
            Exports include all matching records,
            not just the current table page.
          </Typography>

          {reportType === "attendance" &&
            records.length > 1000 && (
              <Alert severity="info" sx={{ mt: 2 }}>
                This report contains many records.
                PDF generation may take a few seconds.
                CSV is recommended for large datasets.
              </Alert>
            )}

          {exportError && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {exportError}
            </Alert>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Report Preview
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            {reportTitle}
          </Typography>

          {loading && (
            <Box
              role="status"
              aria-label="Loading report records"
              sx={{
                display: "flex",
                justifyContent: "center",
                py: 6,
              }}
            >
              <CircularProgress />
            </Box>
          )}

          {error && (
            <Alert
              severity="error"
              action={
                <Button
                  color="inherit"
                  onClick={retry}
                >
                  Retry
                </Button>
              }
            >
              {error}
            </Alert>
          )}

          {!loading && !error && (
            <RecordsTable
              key={reportType}
              records={records}
            />
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
