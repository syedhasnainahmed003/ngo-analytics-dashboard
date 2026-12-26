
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

import GroupsIcon from "@mui/icons-material/Groups";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import HowToRegIcon from "@mui/icons-material/HowToReg";
import PersonOutlineIcon from "@mui/icons-material/Person";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import KPICard from "../dashboard/KPICard";
import RecordsTable from "../tables/RecordsTable";

import useAnalyticsData from "../../hooks/useAnalyticsData";
import { getVolunteers } from "../../services/api";

export default function VolunteersSection({
  dateRange,
}) {
  const { data, loading, error, retry } =
    useAnalyticsData(getVolunteers, dateRange);

  if (loading) {
    return (
      <Box
        role="status"
        aria-label="Loading volunteer data"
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
      title: "Total Volunteers",
      value: data.total_volunteers ?? 0,
      icon: GroupsIcon,
      color: "#247B72",
      backgroundColor: "#E0F2EF",
      description: "Registered by selected end date",
    },
    {
      title: "Active Volunteers",
      value: status.active ?? 0,
      icon: HowToRegIcon,
      color: "#16A34A",
      backgroundColor: "#DCFCE7",
      description: "Currently active volunteers",
    },
    {
      title: "Inactive Volunteers",
      value: status.inactive ?? 0,
      icon: PersonOffIcon,
      color: "#DC2626",
      backgroundColor: "#FEE2E2",
      description: "Currently inactive volunteers",
    },
    {
      title: "New Volunteers",
      value: data.new_volunteers ?? 0,
      icon: PersonAddIcon,
      color: "#2563EB",
      backgroundColor: "#DBEAFE",
      description: "Joined during selected period",
    },
    {
      title: "Assigned Volunteers",
      value: data.assigned_volunteers ?? 0,
      icon: AssignmentIndIcon,
      color: "#9333EA",
      backgroundColor: "#F3E8FF",
      description: "Assigned to overlapping programmes",
    },
    {
      title: "Unassigned Volunteers",
      value: data.unassigned_volunteers ?? 0,
      icon: PersonOutlineIcon,
      color: "#D97706",
      backgroundColor: "#FEF3C7",
      description: "No overlapping programme assignments",
    },
  ];

  const villageData =
    data.village_distribution ?? [];

  const hasVillageData = villageData.some(
    (item) => Number(item.total_volunteers) > 0
  );

  const volunteerRecords = (
    data.volunteers ?? []
  ).map((volunteer) => ({
    id: volunteer.id,
    volunteer_name: volunteer.name,
    village_name: volunteer.village_name,
    district: volunteer.district,
    joining_date: volunteer.joining_date,
    total_programmes: volunteer.total_programmes,
    active_programmes: volunteer.active_programmes,
    status: volunteer.status,
  }));

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Volunteer Analytics
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Monitor volunteer participation, programme
        assignments and village-wise distribution.
      </Typography>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(3, minmax(0, 1fr))",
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
            Village-wise Volunteer Distribution
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            Active and inactive volunteers across
            registered villages.
          </Typography>

          {hasVillageData ? (
            <Box sx={{ width: "100%", height: 450 }}>
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart
                  data={villageData}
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
                    dataKey="village"
                    width={85}
                    tick={{ fontSize: 12 }}
                  />

                  <Tooltip />

                  <Legend />

                  <Bar
                    dataKey="active_volunteers"
                    name="Active Volunteers"
                    stackId="volunteers"
                    fill="#247B72"
                    maxBarSize={25}
                  />

                  <Bar
                    dataKey="inactive_volunteers"
                    name="Inactive Volunteers"
                    stackId="volunteers"
                    fill="#DC2626"
                    maxBarSize={25}
                  />
                </BarChart>
              </ResponsiveContainer>
            </Box>
          ) : (
            <Box sx={{ py: 6, textAlign: "center" }}>
              <Typography color="text.secondary">
                No volunteer data for the selected
                end date.
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Volunteer Records
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2 }}
          >
            Total Volunteers: {volunteerRecords.length}
          </Typography>

          <RecordsTable records={volunteerRecords} />
        </CardContent>
      </Card>
    </Box>
  );
}
