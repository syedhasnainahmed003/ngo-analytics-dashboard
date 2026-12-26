
"use client";

import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
} from "@mui/material";

import DonutLargeIcon from "@mui/icons-material/DonutLarge";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const COLORS = [
  "#247B72",
  "#2563EB",
  "#D97706",
  "#9333EA",
  "#0891B2",
  "#DB2777",
];

export default function ProgrammeChart({
  data = [],
  onDrillDown,
}) {
  const chartData = data.filter(
    (item) => Number(item.total_programmes) > 0
  );

  const total = chartData.reduce(
    (sum, item) => sum + Number(item.total_programmes),
    0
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
          <DonutLargeIcon color="primary" />

          <Typography variant="h6" component="h3">
            Programme Distribution
          </Typography>
        </Box>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Education programmes by category
        </Typography>

        {chartData.length === 0 ? (
          <Box
            sx={{
              height: 300,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography color="text.secondary">
              No programme data for the selected period.
            </Typography>
          </Box>
        ) : (
          <>
            <Box sx={{ width: "100%", height: 320 }}>
              <ResponsiveContainer
                width="100%"
                height="100%"
              >
                <PieChart>
                  <Pie
                    data={chartData}
                    dataKey="total_programmes"
                    nameKey="category"
                    cx="50%"
                    cy="45%"
                    innerRadius="40%"
                    outerRadius="65%"
                    paddingAngle={3}
                    cursor={
                      onDrillDown ? "pointer" : "default"
                    }
                    onClick={(entry) => {
                      const category =
                        entry.payload?.category ??
                        entry.category;

                      if (category) {
                        onDrillDown?.(category);
                      }
                    }}
                  >
                    {chartData.map((item, index) => (
                      <Cell
                        key={item.category}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>

                  <Tooltip
                    formatter={(value) => [
                      value,
                      "Programmes",
                    ]}
                  />

                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    wrapperStyle={{ fontSize: 12 }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </Box>

            <Typography
              variant="h6" component="p"
              align="center"
              sx={{ mt: 1 }}
            >
              Total Programmes: {total}
            </Typography>

            {onDrillDown && (
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 1,
                  mt: 2,
                }}
              >
                {chartData.map((item) => (
                  <Button
                    key={item.category}
                    size="small"
                    variant="outlined"
                    onClick={() =>
                      onDrillDown(item.category)
                    }
                  >
                    {item.category}:{" "}
                    {item.total_programmes}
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
