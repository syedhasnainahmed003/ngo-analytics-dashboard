
"use client";

import {
  Box,
  Typography,
  Card,
  CardContent,
  CircularProgress,
  Alert,
  Button,
} from "@mui/material";

import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import PercentIcon from "@mui/icons-material/Percent";

import KPICard from "../dashboard/KPICard";
import AttendanceChart from "../charts/AttendanceChart";

import useAnalyticsData from "../../hooks/useAnalyticsData";
import { getAttendance } from "../../services/api";

function formatPercentage(value) {
  return value == null
    ? "N/A"
    : `${Number(value).toFixed(2)}%`;
}

export default function AttendanceSection({
  dateRange,
  onDrillDown,
  onViewRecords,
}) {
  const { data, loading, error, retry } =
    useAnalyticsData(getAttendance, dateRange);

  if (loading) {
    return (
      <Box
        role="status"
        aria-label="Loading attendance data"
        sx={{
          display: "flex",
          justifyContent: "center",
          py: 6,
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" onClick={retry}>
            Retry
          </Button>
        }
      >
        {error}
      </Alert>
    );
  }

  if (!data) return null;

  const current = data.current_summary ?? {};
  const previous = data.previous_summary ?? {};

  const cards = [
    {
      title: "Total Attendance Records",
      value: current.total ?? 0,
      icon: CalendarMonthIcon,
      color: "#247B72",
      backgroundColor: "#E0F2EF",
      description: "Selected date range",
    },
    {
      title: "Present Records",
      value: current.present ?? 0,
      icon: CheckCircleIcon,
      color: "#16A34A",
      backgroundColor: "#DCFCE7",
      description: "Recorded student presence",
    },
    {
      title: "Absent Records",
      value: current.absent ?? 0,
      icon: CancelIcon,
      color: "#DC2626",
      backgroundColor: "#FEE2E2",
      description: "Recorded student absence",
    },
    {
      title: "Attendance Rate",
      value: formatPercentage(
        current.attendance_rate
      ),
      icon: PercentIcon,
      color: "#2563EB",
      backgroundColor: "#DBEAFE",
      description: "Overall attendance percentage",
    },
  ];

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Attendance Analytics
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Monitor student attendance and participation
        across education programmes.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            xl: "repeat(4, minmax(0, 1fr))",
          },
          gap: 3,
          mb: 3,
        }}
      >
        {cards.map((card) => (
          <KPICard key={card.title} {...card} />
        ))}
      </Box>

      <Box sx={{ mb: 3 }}>
        <AttendanceChart
          data={data.current_period ?? []}
          onDrillDown={onDrillDown}
        />
      </Box>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3 }}>
            Attendance Period Comparison
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(2, minmax(0, 1fr))",
                lg: "repeat(4, minmax(0, 1fr))",
              },
              gap: 3,
              mb: 3,
            }}
          >
            <Box>
              <Typography color="text.secondary">
                Current Attendance Rate
              </Typography>

              <Typography variant="h4">
                {formatPercentage(
                  current.attendance_rate
                )}
              </Typography>
            </Box>

            <Box>
              <Typography color="text.secondary">
                Previous Attendance Rate
              </Typography>

              <Typography variant="h4">
                {formatPercentage(
                  previous.attendance_rate
                )}
              </Typography>
            </Box>

            <Box>
              <Typography color="text.secondary">
                Percentage Change
              </Typography>

              <Typography variant="h4">
                {formatPercentage(
                  data.percentage_change
                )}
              </Typography>
            </Box>

            <Box>
              <Typography color="text.secondary">
                Percentage Point Change
              </Typography>

              <Typography variant="h4">
                {data.percentage_point_change == null
                  ? "N/A"
                  : `${Number(
                      data.percentage_point_change
                    ).toFixed(2)} pp`}
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            startIcon={<CalendarMonthIcon />}
            onClick={onViewRecords}
            disabled={!onViewRecords}
          >
            View All Attendance Records
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
