
"use client";

import {
  Card,
  CardContent,
  Box,
  Typography,
} from "@mui/material";

export default function KPICard({
  title,
  value,
  icon: Icon,
  color = "#247B72",
  backgroundColor = "#E0F2EF",
  description,
}) {
  return (
    <Card
      sx={{
        height: "100%",
        transition: "transform 0.2s, box-shadow 0.2s",

        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 6px 18px rgba(0,0,0,0.08)",
        },
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
          }}
        >
          <Typography
            variant="body2"
            color="text.secondary"
            fontWeight={600}
          >
            {title}
          </Typography>

          {Icon && (
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2,
                backgroundColor: backgroundColor,
                color: color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <Icon sx={{ fontSize: 26 }} />
            </Box>
          )}
        </Box>

        <Typography
          variant="h4" component="p"
          sx={{
            mt: 2,
            mb: 1,
            fontWeight: 700,
          }}
        >
          {value ?? "N/A"}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
        >
          {description}
        </Typography>
      </CardContent>
    </Card>
  );
}
