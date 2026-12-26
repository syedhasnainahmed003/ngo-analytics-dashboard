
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

import LocationOnIcon from "@mui/icons-material/LocationOn";
import PublicIcon from "@mui/icons-material/Public";
import SchoolIcon from "@mui/icons-material/School";
import AssignmentIcon from "@mui/icons-material/Assignment";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import KPICard from "../dashboard/KPICard";
import RecordsTable from "../tables/RecordsTable";

import useAnalyticsData from "../../hooks/useAnalyticsData";
import { getVillages } from "../../services/api";

export default function VillagesSection({
  dateRange,
  onDrillDown,
}) {
  const { data, loading, error, retry } =
    useAnalyticsData(getVillages, dateRange);

  if (loading) {
    return (
      <Box
        role="status"
        aria-label="Loading village data"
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

  const villages = data.villages ?? [];

  const totalStudents = villages.reduce(
    (sum, village) =>
      sum + Number(village.total_students ?? 0),
    0
  );

  const totalEnrollments = villages.reduce(
    (sum, village) =>
      sum + Number(village.total_enrollments ?? 0),
    0
  );

  const cards = [
    {
      title: "Total Villages",
      value: data.total_villages ?? 0,
      icon: LocationOnIcon,
      color: "#247B72",
      backgroundColor: "#E0F2EF",
      description: "All registered villages",
    },
    {
      title: "Villages Reached",
      value: data.villages_reached ?? 0,
      icon: PublicIcon,
      color: "#2563EB",
      backgroundColor: "#DBEAFE",
      description: "Selected date range",
    },
    {
      title: "Student Registrations",
      value: totalStudents,
      icon: SchoolIcon,
      color: "#9333EA",
      backgroundColor: "#F3E8FF",
      description: "Across registered villages",
    },
    {
      title: "Total Enrollments",
      value: totalEnrollments,
      icon: AssignmentIcon,
      color: "#D97706",
      backgroundColor: "#FEF3C7",
      description: "Across programme locations",
    },
  ];

  const villageRecords = villages.map((village) => ({
    id: village.id,
    village_name: village.name,
    district: village.district,
    state: village.state,
    total_students: village.total_students,
    active_volunteers: village.active_volunteers,
    total_programmes: village.total_programmes,
    total_enrollments: village.total_enrollments,
    total_attendance: village.total_attendance,
    attendance_rate:
      village.attendance_rate == null
        ? "N/A"
        : `${Number(
            village.attendance_rate
          ).toFixed(2)}%`,
  }));

  const hasEnrollmentData = villages.some(
    (village) =>
      Number(village.total_enrollments) > 0
  );

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Village Analytics
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Monitor rural education coverage and
        village-wise programme participation.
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

      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Village-wise Enrollments
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            Select a village to view its enrollment records.
          </Typography>

          {!hasEnrollmentData ? (
            <Box sx={{ py: 6, textAlign: "center" }}>
              <Typography color="text.secondary">
                No village enrollment data for the
                selected period.
              </Typography>
            </Box>
          ) : (
            <>
              <Box sx={{ width: "100%", height: 450 }}>
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <BarChart
                    data={villages}
                    layout="vertical"
                    margin={{
                      top: 10,
                      right: 20,
                      left: 10,
                      bottom: 10,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      horizontal={false}
                      stroke="#E2E8F0"
                    />

                    <XAxis
                      type="number"
                      allowDecimals={false}
                    />

                    <YAxis
                      type="category"
                      dataKey="name"
                      width={85}
                      tick={{ fontSize: 12 }}
                    />

                    <Tooltip
                      formatter={(value) => [
                        value,
                        "Enrollments",
                      ]}
                    />

                    <Bar
                      dataKey="total_enrollments"
                      fill="#247B72"
                      radius={[0, 5, 5, 0]}
                      maxBarSize={25}
                      cursor={
                        onDrillDown
                          ? "pointer"
                          : "default"
                      }
                      onClick={(entry) => {
                        const village =
                          entry.payload ?? entry;

                        onDrillDown?.(
                          village.id,
                          village.name
                        );
                      }}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </Box>

              {onDrillDown && (
                <Box
                  sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 1,
                    mt: 2,
                  }}
                >
                  {villages.map((village) => (
                    <Button
                      key={village.id}
                      size="small"
                      variant="outlined"
                      onClick={() =>
                        onDrillDown(
                          village.id,
                          village.name
                        )
                      }
                    >
                      {village.name}:{" "}
                      {village.total_enrollments}
                    </Button>
                  ))}
                </Box>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Village Records
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2 }}
          >
            Total Villages: {villages.length}
          </Typography>

          <RecordsTable records={villageRecords} />
        </CardContent>
      </Card>
    </Box>
  );
}
