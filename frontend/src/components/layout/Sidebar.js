
"use client";

import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AssignmentIcon from "@mui/icons-material/Assignment";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import SchoolIcon from "@mui/icons-material/School";
import GroupsIcon from "@mui/icons-material/Groups";
import AssessmentIcon from "@mui/icons-material/Assessment";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";

const menuItems = [
  { name: "Overview", icon: DashboardIcon },
  { name: "Enrollments", icon: AssignmentIcon },
  { name: "Attendance", icon: CalendarMonthIcon },
  { name: "Programmes", icon: MenuBookIcon },
  { name: "Villages", icon: LocationOnIcon },
  { name: "Students", icon: SchoolIcon },
  { name: "Volunteers", icon: GroupsIcon },
  { name: "Reports", icon: AssessmentIcon },
];

export default function Sidebar({
  activePage = "Overview",
  onPageChange,
}) {
  return (
    <Box
      component="nav"
      aria-label="Dashboard navigation"
      sx={{
        width: 250,
        minHeight: "100vh",
        backgroundColor: "#142D3A",
        color: "#FFFFFF",
        flexShrink: 0,
      }}
    >
      <Box sx={{ p: 3 }}>
        <VolunteerActivismIcon
          sx={{ fontSize: 38, color: "#4CA89D" }}
        />

        <Typography variant="h6" sx={{ mt: 1 }}>
          NGO Analytics
        </Typography>

        <Typography
          variant="body2"
          sx={{ color: "#A3B9C3" }}
        >
          Rural Education Dashboard
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "#35505E" }} />

      <List component="div" sx={{ px: 2 }}>
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <ListItemButton
              key={item.name}
              selected={activePage === item.name}
              aria-current={
                activePage === item.name ? "page" : undefined
              }
              onClick={() => onPageChange?.(item.name)}
              sx={{
                borderRadius: 2,
                mb: 1,
                color: "#FFFFFF",

                "&.Mui-selected": {
                  backgroundColor: "#247B72",
                },

                "&.Mui-selected:hover": {
                  backgroundColor: "#195B54",
                },

                "&:hover": {
                  backgroundColor: "#244552",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: "#FFFFFF",
                  minWidth: 40,
                }}
              >
                <Icon />
              </ListItemIcon>

              <ListItemText primary={item.name} />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
}
