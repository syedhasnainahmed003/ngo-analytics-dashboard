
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

import AssignmentIcon from "@mui/icons-material/Assignment";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PendingActionsIcon from "@mui/icons-material/PendingActions";
import CancelIcon from "@mui/icons-material/Cancel";

import KPICard from "../dashboard/KPICard";
import EnrollmentChart from "../charts/EnrollmentChart";

import useAnalyticsData from "../../hooks/useAnalyticsData";
import { getEnrollments } from "../../services/api";

export default function EnrollmentsSection({
  dateRange,
  onDrillDown,
  onViewRecords,
}) {
  const { data, loading, error, retry } =
    useAnalyticsData(getEnrollments, dateRange);

  if (loading) {
    return (
      <Box
        role="status"
        aria-label="Loading enrollment data"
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

  const status = data.status_distribution ?? {};

  const cards = [
    {
      title: "Total Enrollments",
      value: data.current_total,
      icon: AssignmentIcon,
      color: "#247B72",
      backgroundColor: "#E0F2EF",
      description: "Selected date range",
    },
    {
      title: "Active Enrollments",
      value: status.active ?? 0,
      icon: PendingActionsIcon,
      color: "#2563EB",
      backgroundColor: "#DBEAFE",
      description: "Currently active",
    },
    {
      title: "Completed Enrollments",
      value: status.completed ?? 0,
      icon: CheckCircleIcon,
      color: "#16A34A",
      backgroundColor: "#DCFCE7",
      description: "Successfully completed",
    },
    {
      title: "Withdrawn Enrollments",
      value: status.withdrawn ?? 0,
      icon: CancelIcon,
      color: "#DC2626",
      backgroundColor: "#FEE2E2",
      description: "Withdrawn from programmes",
    },
  ];

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Enrollment Analytics
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Monitor student enrollments and programme
        participation.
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
        <EnrollmentChart
          data={data.current_period ?? []}
          onDrillDown={onDrillDown}
        />
      </Box>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 2 }}>
            Enrollment Period Comparison
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                sm: "repeat(3, 1fr)",
              },
              gap: 3,
              mb: 3,
            }}
          >
            <Box>
              <Typography color="text.secondary">
                Current Period
              </Typography>

              <Typography variant="h4">
                {data.current_total}
              </Typography>
            </Box>

            <Box>
              <Typography color="text.secondary">
                Previous Period
              </Typography>

              <Typography variant="h4">
                {data.previous_total}
              </Typography>
            </Box>

            <Box>
              <Typography color="text.secondary">
                Percentage Change
              </Typography>

              <Typography variant="h4">
                {data.percentage_change == null
                  ? "N/A"
                  : `${Number(
                      data.percentage_change
                    ).toFixed(2)}%`}
              </Typography>
            </Box>
          </Box>

          <Button
            variant="contained"
            startIcon={<AssignmentIcon />}
            onClick={onViewRecords}
            disabled={!onViewRecords}
          >
            View All Enrollment Records
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
