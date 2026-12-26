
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

import MenuBookIcon from "@mui/icons-material/MenuBook";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import EventUpcomingIcon from "@mui/icons-material/Event";

import KPICard from "../dashboard/KPICard";
import ProgrammeChart from "../charts/ProgrammeChart";
import RecordsTable from "../tables/RecordsTable";

import useAnalyticsData from "../../hooks/useAnalyticsData";
import { getProgrammes } from "../../services/api";

export default function ProgrammesSection({
  dateRange,
  onDrillDown,
}) {
  const { data, loading, error, retry } =
    useAnalyticsData(getProgrammes, dateRange);

  if (loading) {
    return (
      <Box
        role="status"
        aria-label="Loading programme data"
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
      title: "Total Programmes",
      value: data.total_programmes ?? 0,
      icon: MenuBookIcon,
      color: "#247B72",
      backgroundColor: "#E0F2EF",
      description: "Overlapping selected period",
    },
    {
      title: "Active Programmes",
      value: status.active ?? 0,
      icon: PlayCircleIcon,
      color: "#2563EB",
      backgroundColor: "#DBEAFE",
      description: "Currently active",
    },
    {
      title: "Completed Programmes",
      value: status.completed ?? 0,
      icon: CheckCircleIcon,
      color: "#16A34A",
      backgroundColor: "#DCFCE7",
      description: "Successfully completed",
    },
    {
      title: "Upcoming Programmes",
      value: status.upcoming ?? 0,
      icon: EventUpcomingIcon,
      color: "#D97706",
      backgroundColor: "#FEF3C7",
      description: "Scheduled programmes",
    },
  ];

  const programmeRecords = (
    data.programmes ?? []
  ).map((programme) => ({
    id: programme.id,
    programme_name: programme.name,
    village_name: programme.village_name,
    volunteer_name: programme.volunteer_name,
    start_date: programme.start_date,
    end_date: programme.end_date,
    total_enrollments: programme.total_enrollments,
    status: programme.status,
  }));

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Programme Analytics
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Monitor education programmes, categories,
        participation and assigned volunteers.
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
        <ProgrammeChart
          data={data.category_distribution ?? []}
          onDrillDown={onDrillDown}
        />
      </Box>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Programme Records
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2 }}
          >
            Total Programmes: {programmeRecords.length}
            {" | "}
            Total Enrollments: {data.total_enrollments ?? 0}
          </Typography>

          <RecordsTable
            records={programmeRecords}
          />
        </CardContent>
      </Card>
    </Box>
  );
}
