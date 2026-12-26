
"use client";

import { Box } from "@mui/material";

import SchoolIcon from "@mui/icons-material/School";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import GroupsIcon from "@mui/icons-material/Groups";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";

import KPICard from "./KPICard";

export default function KPICards({ summary }) {
  if (!summary) return null;

  const totals = summary.totals;
  const attendanceRate = summary.current_period.attendance_rate;

  const cards = [
    {
      title: "Total Students",
      value: totals.students,
      icon: SchoolIcon,
      color: "#247B72",
      backgroundColor: "#E0F2EF",
      description: "All registered students",
    },
    {
      title: "Total Villages",
      value: totals.villages,
      icon: LocationOnIcon,
      color: "#2563EB",
      backgroundColor: "#DBEAFE",
      description: "All registered villages",
    },
    {
      title: "Active Volunteers",
      value: totals.active_volunteers,
      icon: GroupsIcon,
      color: "#D97706",
      backgroundColor: "#FEF3C7",
      description: "Currently active volunteers",
    },
    {
      title: "Total Programmes",
      value: totals.programmes,
      icon: MenuBookIcon,
      color: "#9333EA",
      backgroundColor: "#F3E8FF",
      description: "All education programmes",
    },
    {
      title: "Total Enrollments",
      value: totals.enrollments,
      icon: AssignmentIcon,
      color: "#0891B2",
      backgroundColor: "#CFFAFE",
      description: "All programme enrollments",
    },
    {
      title: "Attendance Rate",
      value:
        attendanceRate !== null &&
        attendanceRate !== undefined
          ? `${Number(attendanceRate).toFixed(2)}%`
          : "N/A",
      icon: CalendarMonthIcon,
      color: "#16A34A",
      backgroundColor: "#DCFCE7",
      description: "Selected date range",
    },
  ];

  return (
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
        <KPICard
          key={card.title}
          title={card.title}
          value={card.value}
          icon={card.icon}
          color={card.color}
          backgroundColor={card.backgroundColor}
          description={card.description}
        />
      ))}
    </Box>
  );
}
