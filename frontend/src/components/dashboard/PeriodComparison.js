
"use client";

import {
  Card,
  CardContent,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

import CompareArrowsIcon from "@mui/icons-material/CompareArrows";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import RemoveIcon from "@mui/icons-material/Remove";

function formatValue(value, isPercentage = false) {
  if (value === null || value === undefined) {
    return "N/A";
  }

  return isPercentage
    ? `${Number(value).toFixed(2)}%`
    : value;
}

function ChangeIndicator({ value }) {
  if (value === null || value === undefined) {
    return (
      <Chip
        label="N/A"
        size="small"
        variant="outlined"
      />
    );
  }

  const positive = value > 0;
  const negative = value < 0;

  return (
    <Chip
      icon={
        positive ? (
          <TrendingUpIcon />
        ) : negative ? (
          <TrendingDownIcon />
        ) : (
          <RemoveIcon />
        )
      }
      label={`${positive ? "+" : ""}${Number(value).toFixed(2)}%`}
      color={
        positive
          ? "success"
          : negative
            ? "error"
            : "default"
      }
      size="small"
      variant="outlined"
    />
  );
}

export default function PeriodComparison({ summary }) {
  if (!summary) return null;

  const current = summary.current_period;
  const previous = summary.previous_period;
  const changes = summary.percentage_changes;
  const filters = summary.filters;

  const metrics = [
    {
      label: "New Students",
      key: "students",
    },
    {
      label: "Student Villages Reached",
      key: "villages",
    },
    {
      label: "New Currently Active Volunteers",
      key: "volunteers",
    },
    {
      label: "Programmes Started",
      key: "programmes",
    },
    {
      label: "New Enrollments",
      key: "enrollments",
    },
    {
      label: "Attendance Rate",
      key: "attendance_rate",
      isPercentage: true,
    },
  ];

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
          <CompareArrowsIcon color="primary" />

          <Typography variant="h6" component="h2">
            Period Comparison
          </Typography>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 1 }}
        >
          Current Period: {filters.start_date} to{" "}
          {filters.end_date}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Previous Period: {filters.previous_start_date} to{" "}
          {filters.previous_end_date}
        </Typography>

        <TableContainer>
          <Table
            aria-label="Period comparison statistics"
            sx={{ minWidth: 600 }}
          >
            <TableHead>
              <TableRow
                sx={{ backgroundColor: "#F1F5F9" }}
              >
                <TableCell>
                  <strong>Metric</strong>
                </TableCell>

                <TableCell align="right">
                  <strong>Current Period</strong>
                </TableCell>

                <TableCell align="right">
                  <strong>Previous Period</strong>
                </TableCell>

                <TableCell align="center">
                  <strong>Change</strong>
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {metrics.map((metric) => (
                <TableRow key={metric.key} hover>
                  <TableCell component="th" scope="row">
                    {metric.label}
                  </TableCell>

                  <TableCell align="right">
                    {formatValue(
                      current[metric.key],
                      metric.isPercentage
                    )}
                  </TableCell>

                  <TableCell align="right">
                    {formatValue(
                      previous[metric.key],
                      metric.isPercentage
                    )}
                  </TableCell>

                  <TableCell align="center">
                    <ChangeIndicator
                      value={changes[metric.key]}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 2 }}
        >
          N/A indicates unavailable data or a percentage
          change that cannot be calculated from a zero
          baseline. Colours indicate direction of change,
          not necessarily improvement or decline in impact.
        </Typography>
      </CardContent>
    </Card>
  );
}
