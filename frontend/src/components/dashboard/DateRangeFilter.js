
"use client";

import { useState } from "react";

import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Alert,
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import RestartAltIcon from "@mui/icons-material/RestartAlt";

const DEFAULT_START_DATE = "2026-07-01";
const DEFAULT_END_DATE = "2026-12-23";

export default function DateRangeFilter({
  onApply,
  loading = false,
}) {
  const [startDate, setStartDate] = useState(
    DEFAULT_START_DATE
  );

  const [endDate, setEndDate] = useState(
    DEFAULT_END_DATE
  );

  const [error, setError] = useState("");

  function handleApply() {
    if (!startDate || !endDate) {
      setError("Please select both dates.");
      return;
    }

    if (startDate > endDate) {
      setError("Start date cannot be after end date.");
      return;
    }

    setError("");

    onApply({
      start_date: startDate,
      end_date: endDate,
    });
  }

  function handleReset() {
    setStartDate(DEFAULT_START_DATE);
    setEndDate(DEFAULT_END_DATE);
    setError("");

    onApply({
      start_date: DEFAULT_START_DATE,
      end_date: DEFAULT_END_DATE,
    });
  }

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 2,
          }}
        >
          <CalendarMonthIcon color="primary" />

          <Typography variant="h6" component="h2">
            Date Range Filter
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              sm: "row",
            },
            flexWrap: "wrap",
            alignItems: {
              xs: "stretch",
              sm: "center",
            },
            gap: 2,
          }}
        >
          <TextField
            label="Start Date"
            type="date"
            size="small"
            value={startDate}
            onChange={(event) =>
              setStartDate(event.target.value)
            }
            slotProps={{
              inputLabel: { shrink: true },
            }}
          />

          <TextField
            label="End Date"
            type="date"
            size="small"
            value={endDate}
            onChange={(event) =>
              setEndDate(event.target.value)
            }
            slotProps={{
              inputLabel: { shrink: true },
            }}
          />

          <Button
            variant="contained"
            startIcon={<FilterAltIcon />}
            onClick={handleApply}
            disabled={loading}
          >
            Apply Filter
          </Button>

          <Button
            variant="outlined"
            startIcon={<RestartAltIcon />}
            onClick={handleReset}
            disabled={loading}
          >
            Reset
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 2 }}
        >
          Compare selected-period statistics with the
          preceding period of equal duration.
        </Typography>
      </CardContent>
    </Card>
  );
}
