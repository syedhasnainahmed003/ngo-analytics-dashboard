
"use client";

import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
} from "@mui/material";

import ShowChartIcon from "@mui/icons-material/ShowChart";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function AttendanceChart({
  data = [],
  onDrillDown,
}) {
  const hasData = data.some(
    (item) =>
      item.attendance_rate !== null &&
      item.attendance_rate !== undefined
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
          <ShowChartIcon color="primary" />

          <Typography variant="h6" component="h3">
            Monthly Attendance Trend
          </Typography>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Monthly student attendance percentage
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
              No attendance data for the selected period.
            </Typography>
          </Box>
        ) : (
          <>
            <Box sx={{ width: "100%", height: 300 }}>
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <LineChart
                  data={data}
                  margin={{
                    top: 10,
                    right: 20,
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
                    domain={[0, 100]}
                    tickFormatter={(value) => `${value}%`}
                    tick={{ fontSize: 12 }}
                    tickLine={false}
                    axisLine={false}
                  />

                  <Tooltip
                    formatter={(value) => [
                      `${Number(value).toFixed(2)}%`,
                      "Attendance Rate",
                    ]}
                  />

                  <Line
                    type="monotone"
                    dataKey="attendance_rate"
                    stroke="#247B72"
                    strokeWidth={3}
                    connectNulls={false}
                    dot={{
                      r: 4,
                      fill: "#247B72",
                    }}
                    activeDot={{
                      r: 7,
                      cursor: onDrillDown
                        ? "pointer"
                        : "default",
                      onClick: (_, entry) => {
                        const month = entry?.payload?.month;

                        if (month) {
                          onDrillDown?.(month);
                        }
                      },
                    }}
                  />
                </LineChart>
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
                {data
                  .filter(
                    (item) =>
                      item.attendance_rate !== null &&
                      item.attendance_rate !== undefined
                  )
                  .map((item) => (
                    <Button
                      key={item.month}
                      size="small"
                      variant="outlined"
                      onClick={() =>
                        onDrillDown(item.month)
                      }
                    >
                      {item.label}:{" "}
                      {Number(item.attendance_rate).toFixed(2)}%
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
