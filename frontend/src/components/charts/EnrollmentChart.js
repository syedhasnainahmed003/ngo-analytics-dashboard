
"use client";

import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
} from "@mui/material";

import BarChartIcon from "@mui/icons-material/BarChart";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function EnrollmentChart({
  data = [],
  onDrillDown,
}) {
  const hasData = data.some(
    (item) => Number(item.total) > 0
  );

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 1,
          }}
        >
          <BarChartIcon color="primary" />

          <Typography variant="h6" component="h3">
            Monthly Enrollments
          </Typography>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Number of programme enrollments per month
        </Typography>

        {!hasData ? (
          <Box
            sx={{
              height: 300,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography color="text.secondary">
              No enrollment data for the selected period.
            </Typography>
          </Box>
        ) : (
          <>
            <Box sx={{ width: "100%", height: 300 }}>
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <BarChart
                  data={data}
                  margin={{
                    top: 10,
                    right: 10,
                    left: 0,
                    bottom: 10,
                  }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    vertical={false}
                    stroke="#E2E8F0"
                  />

                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                  />

                  <YAxis
                    allowDecimals={false}
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                  />

                  <Tooltip
                    formatter={(value) => [
                      value,
                      "Enrollments",
                    ]}
                  />

                  <Bar
                    dataKey="total"
                    fill="#247B72"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={55}
                    cursor={onDrillDown ? "pointer" : "default"}
                    onClick={(entry) =>
                      onDrillDown?.(
                        entry.payload?.month ?? entry.month
                      )
                    }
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
                {data.map((item) => (
                  <Button
                    key={item.month}
                    size="small"
                    variant="outlined"
                    onClick={() =>
                      onDrillDown(item.month)
                    }
                  >
                    {item.label}: {item.total}
                  </Button>
                ))}
              </Box>
            )}
          </>
        )}
      </CardContent>
    </Card>
  );
}
