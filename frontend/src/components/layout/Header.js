
"use client";

import {
  Box,
  Typography,
  IconButton,
  Avatar,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import AssessmentIcon from "@mui/icons-material/Assessment";

export default function Header({
  activePage = "Overview",
  onMenuClick,
}) {
  return (
    <Box
      component="header"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backgroundColor: "#FFFFFF",
        borderBottom: "1px solid #E2E8F0",
        px: { xs: 2, md: 3 },
        py: 2,
        minHeight: 80,
        gap: 2,
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 2,
        }}
      >
        <IconButton
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          sx={{
            display: { xs: "flex", md: "none" },
          }}
        >
          <MenuIcon />
        </IconButton>

        <Box>
          <Typography
            component="h1"
            variant="h5"
            sx={{
              fontSize: { xs: 18, md: 24 },
              fontWeight: 700,
            }}
          >
            {activePage === "Overview"
              ? "Dashboard Overview"
              : activePage}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{
              display: { xs: "none", sm: "block" },
            }}
          >
            Monitor rural education initiatives
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <Avatar
          sx={{
            bgcolor: "primary.main",
            width: 40,
            height: 40,
          }}
        >
          <AssessmentIcon />
        </Avatar>

        <Box
          sx={{
            display: { xs: "none", sm: "block" },
          }}
        >
          <Typography variant="body2" fontWeight={600}>
            NGO Analytics
          </Typography>

          <Typography
            variant="caption"
            color="text.secondary"
          >
            Education Insights
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
