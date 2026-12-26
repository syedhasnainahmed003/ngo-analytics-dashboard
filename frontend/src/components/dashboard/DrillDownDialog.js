
"use client";

import { useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  CircularProgress,
  Alert,
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import DownloadIcon from "@mui/icons-material/Download";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";

import RecordsTable from "../tables/RecordsTable";

import exportCSV from "../../utils/exportCSV";
import exportPDF from "../../utils/exportPDF";

export default function DrillDownDialog({
  open = false,
  onClose,
  title = "Detailed Records",
  records = [],
  loading = false,
  error = "",
  dateRange = {},
}) {
  const theme = useTheme();

  const fullScreen = useMediaQuery(
    theme.breakpoints.down("sm")
  );

  const [exportError, setExportError] =
    useState("");

  const canExport =
    !loading &&
    !error &&
    records.length > 0;

  const filename = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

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
        title,
        filename,
        dateRange
      );
    } catch (err) {
      setExportError(
        err.message || "PDF export failed."
      );
    }
  }

  function handleClose() {
    setExportError("");
    onClose?.();
  }

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="lg"
      fullScreen={fullScreen}
      aria-labelledby="drilldown-title"
    >
      <DialogTitle
        id="drilldown-title"
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 2,
        }}
      >
        {title}

        <IconButton
          onClick={handleClose}
          aria-label="Close detailed records"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        {loading && (
          <Box
            role="status"
            aria-label="Loading detailed records"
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
          <Alert severity="error">
            {error}
          </Alert>
        )}

        {exportError && (
          <Alert
            severity="error"
            sx={{ mb: 2 }}
          >
            {exportError}
          </Alert>
        )}

        {!loading && !error && (
          <>
            <Typography
              variant="body1"
              sx={{
                mb: 2,
                fontWeight: 600,
              }}
            >
              Total Records:{" "}
              {records.length.toLocaleString()}
            </Typography>

            <RecordsTable
              key={title}
              records={records}
            />
          </>
        )}
      </DialogContent>

      <DialogActions
        sx={{
          p: 2,
          gap: 1,
          flexWrap: "wrap",
        }}
      >
        <Button
          variant="outlined"
          color="success"
          startIcon={<DownloadIcon />}
          onClick={handleCSVExport}
          disabled={!canExport}
        >
          Export CSV
        </Button>

        <Button
          variant="outlined"
          color="error"
          startIcon={<PictureAsPdfIcon />}
          onClick={handlePDFExport}
          disabled={!canExport}
        >
          Export PDF
        </Button>

        <Button
          variant="contained"
          onClick={handleClose}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
