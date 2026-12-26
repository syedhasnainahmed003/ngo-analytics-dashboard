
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

import SchoolIcon from "@mui/icons-material/School";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import CakeIcon from "@mui/icons-material/Cake";

import {
  PieChart,
  Pie,
  Cell,
  Legend,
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
import { getStudents } from "../../services/api";

const COLORS = [
  "#2563EB",
  "#DB2777",
  "#D97706",
];

export default function StudentsSection({
  dateRange,
}) {
  const { data, loading, error, retry } =
    useAnalyticsData(getStudents, dateRange);

  if (loading) {
    return (
      <Box
        role="status"
        aria-label="Loading student data"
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
      title: "Total Students",
      value: data.total_students ?? 0,
      icon: SchoolIcon,
      color: "#247B72",
      backgroundColor: "#E0F2EF",
      description: "Registered in selected period",
    },
    {
      title: "Active Students",
      value: status.active ?? 0,
      icon: CheckCircleIcon,
      color: "#16A34A",
      backgroundColor: "#DCFCE7",
      description: "Currently active students",
    },
    {
      title: "Inactive Students",
      value: status.inactive ?? 0,
      icon: PersonOffIcon,
      color: "#DC2626",
      backgroundColor: "#FEE2E2",
      description: "Currently inactive students",
    },
    {
      title: "Average Age",
      value:
        data.average_age == null
          ? "N/A"
          : `${Number(data.average_age).toFixed(1)} yrs`,
      icon: CakeIcon,
      color: "#9333EA",
      backgroundColor: "#F3E8FF",
      description: "Average registered student age",
    },
  ];

  const genderData = Object.entries(
    data.gender_distribution ?? {}
  ).map(([name, total], index) => ({
    name:
      name.charAt(0).toUpperCase() +
      name.slice(1),
    total: Number(total),
    color: COLORS[index % COLORS.length],
  }));

  const ageData = Object.entries(
    data.age_distribution ?? {}
  ).map(([age, total]) => ({
    age: age === "other" ? "Other" : age,
    total: Number(total),
  }));

  const hasGenderData = genderData.some(
    (item) => item.total > 0
  );

  const hasAgeData = ageData.some(
    (item) => item.total > 0
  );

  const studentRecords = (
    data.students ?? []
  ).map((student) => ({
    id: student.id,
    age: student.age,
    gender: student.gender,
    village_name: student.village_name,
    district: student.district,
    registration_date: student.registration_date,
    total_enrollments: student.total_enrollments,
    status: student.status,
  }));

  return (
    <Box>
      <Typography variant="h5" sx={{ mb: 1 }}>
        Student Analytics
      </Typography>

      <Typography
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Monitor student registrations, demographics
        and education participation.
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

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            lg: "repeat(2, minmax(0, 1fr))",
          },
          gap: 3,
          mb: 3,
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Gender Distribution
            </Typography>

            {hasGenderData ? (
              <Box sx={{ width: "100%", height: 300 }}>
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <PieChart>
                    <Pie
                      data={genderData.filter(
                        (item) => item.total > 0
                      )}
                      dataKey="total"
                      nameKey="name"
                      innerRadius="40%"
                      outerRadius="70%"
                      paddingAngle={3}
                    >
                      {genderData
                        .filter((item) => item.total > 0)
                        .map((item) => (
                          <Cell
                            key={item.name}
                            fill={item.color}
                          />
                        ))}
                    </Pie>

                    <Tooltip
                      formatter={(value) => [
                        value,
                        "Students",
                      ]}
                    />

                    <Legend iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </Box>
            ) : (
              <Box sx={{ py: 6, textAlign: "center" }}>
                <Typography color="text.secondary">
                  No gender data for the selected period.
                </Typography>
              </Box>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Age Distribution
            </Typography>

            {hasAgeData ? (
              <Box sx={{ width: "100%", height: 300 }}>
                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >
                  <BarChart data={ageData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      vertical={false}
                      stroke="#E2E8F0"
                    />

                    <XAxis
                      dataKey="age"
                      tick={{ fontSize: 12 }}
                    />

                    <YAxis allowDecimals={false} />

                    <Tooltip
                      formatter={(value) => [
                        value,
                        "Students",
                      ]}
                    />

                    <Bar
                      dataKey="total"
                      fill="#247B72"
                      radius={[5, 5, 0, 0]}
                      maxBarSize={50}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </Box>
            ) : (
              <Box sx={{ py: 6, textAlign: "center" }}>
                <Typography color="text.secondary">
                  No age data for the selected period.
                </Typography>
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>

      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Student Records
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 2 }}
          >
            Total Students: {studentRecords.length}
          </Typography>

          <RecordsTable records={studentRecords} />
        </CardContent>
      </Card>
    </Box>
  );
}
