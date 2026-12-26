
"use client";

import { useEffect, useState } from "react";

import {
  Box,
  Typography,
  CircularProgress,
  Alert,
} from "@mui/material";

import DashboardLayout from "../components/layout/DashboardLayout";

import KPICards from "../components/dashboard/KPICards";
import DateRangeFilter from "../components/dashboard/DateRangeFilter";
import PeriodComparison from "../components/dashboard/PeriodComparison";
import DrillDownDialog from "../components/dashboard/DrillDownDialog";

import EnrollmentChart from "../components/charts/EnrollmentChart";
import AttendanceChart from "../components/charts/AttendanceChart";
import ProgrammeChart from "../components/charts/ProgrammeChart";

import EnrollmentsSection from "../components/sections/EnrollmentsSection";
import AttendanceSection from "../components/sections/AttendanceSection";
import ProgrammesSection from "../components/sections/ProgrammesSection";
import VillagesSection from "../components/sections/VillagesSection";
import StudentsSection from "../components/sections/StudentsSection";
import VolunteersSection from "../components/sections/VolunteersSection";
import ReportsSection from "../components/sections/ReportsSection";

import useDrillDown from "../hooks/useDrillDown";

import {
  getSummary,
  getEnrollments,
  getAttendance,
  getProgrammes,
} from "../services/api";

export default function Home() {
  const [activePage, setActivePage] =
    useState("Overview");

  const [dateRange, setDateRange] = useState({
    start_date: "2026-07-01",
    end_date: "2026-12-23",
  });

  const [data, setData] = useState(null);
  const [enrollmentData, setEnrollmentData] =
    useState([]);
  const [attendanceData, setAttendanceData] =
    useState([]);
  const [programmeData, setProgrammeData] =
    useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const drillDown = useDrillDown();

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      setLoading(true);
      setError("");
      setData(null);

      try {
        const [
          summaryResult,
          enrollmentResult,
          attendanceResult,
          programmeResult,
        ] = await Promise.all([
          getSummary(dateRange),
          getEnrollments(dateRange),
          getAttendance(dateRange),
          getProgrammes(dateRange),
        ]);

        if (!ignore) {
          setData(summaryResult);

          setEnrollmentData(
            enrollmentResult.current_period ?? []
          );

          setAttendanceData(
            attendanceResult.current_period ?? []
          );

          setProgrammeData(
            programmeResult.category_distribution ?? []
          );
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
            err.message ||
            "Unable to retrieve dashboard data."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      ignore = true;
    };
  }, [dateRange]);

  function formatMonth(month) {
    return new Date(
      `${month}-01T00:00:00`
    ).toLocaleDateString("en-GB", {
      month: "long",
      year: "numeric",
    });
  }

  function handleEnrollmentDrillDown(month) {
    if (!month) return;

    drillDown.openDrillDown(
      `${formatMonth(month)} - Enrollment Records`,
      {
        ...dateRange,
        type: "enrollments",
        month: month,
      }
    );
  }

  function handleAttendanceDrillDown(month) {
    if (!month) return;

    drillDown.openDrillDown(
      `${formatMonth(month)} - Attendance Records`,
      {
        ...dateRange,
        type: "attendance",
        month: month,
      }
    );
  }

  function handleProgrammeDrillDown(category) {
    if (!category) return;

    drillDown.openDrillDown(
      `${category} - Programme Records`,
      {
        ...dateRange,
        type: "programmes",
        category: category,
      }
    );
  }

  function handleVillageDrillDown(
    villageId,
    villageName
  ) {
    if (!villageId) return;

    drillDown.openDrillDown(
      `${villageName} - Enrollment Records`,
      {
        ...dateRange,
        type: "enrollments",
        village_id: villageId,
      }
    );
  }

  function handleAllEnrollmentRecords() {
    drillDown.openDrillDown(
      "All Enrollment Records",
      {
        ...dateRange,
        type: "enrollments",
      }
    );
  }

  function handleAllAttendanceRecords() {
    drillDown.openDrillDown(
      "All Attendance Records",
      {
        ...dateRange,
        type: "attendance",
      }
    );
  }

  function renderOverview() {
    return (
      <Box>
        <Typography variant="h5" component="h2" sx={{ mb: 1 }}>
          Education Analytics Overview
        </Typography>

        <Typography
          color="text.secondary"
          sx={{ mb: 3 }}
        >
          Track student participation, education
          programmes, volunteers and attendance.
        </Typography>

        {loading && (
          <Box
            role="status"
            aria-label="Loading dashboard data"
            sx={{
              display: "flex",
              justifyContent: "center",
              py: 5,
            }}
          >
            <CircularProgress />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {!loading && !error && data && (
          <>
            <KPICards summary={data} />

            <Typography
              variant="h5" component="h2"
              sx={{ mb: 1 }}
            >
              Education Analytics
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 2 }}
            >
              Select a chart data point or a button
              to view detailed records.
            </Typography>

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
              <EnrollmentChart
                data={enrollmentData}
                onDrillDown={
                  handleEnrollmentDrillDown
                }
              />

              <AttendanceChart
                data={attendanceData}
                onDrillDown={
                  handleAttendanceDrillDown
                }
              />

              <Box
                sx={{
                  gridColumn: {
                    xs: "auto",
                    lg: "1 / -1",
                  },
                }}
              >
                <ProgrammeChart
                  data={programmeData}
                  onDrillDown={
                    handleProgrammeDrillDown
                  }
                />
              </Box>
            </Box>

            <PeriodComparison summary={data} />
          </>
        )}
      </Box>
    );
  }

  function renderSection() {
    switch (activePage) {
      case "Overview":
        return renderOverview();

      case "Enrollments":
        return (
          <EnrollmentsSection
            dateRange={dateRange}
            onDrillDown={
              handleEnrollmentDrillDown
            }
            onViewRecords={
              handleAllEnrollmentRecords
            }
          />
        );

      case "Attendance":
        return (
          <AttendanceSection
            dateRange={dateRange}
            onDrillDown={
              handleAttendanceDrillDown
            }
            onViewRecords={
              handleAllAttendanceRecords
            }
          />
        );

      case "Programmes":
        return (
          <ProgrammesSection
            dateRange={dateRange}
            onDrillDown={
              handleProgrammeDrillDown
            }
          />
        );

      case "Villages":
        return (
          <VillagesSection
            dateRange={dateRange}
            onDrillDown={
              handleVillageDrillDown
            }
          />
        );

      case "Students":
        return (
          <StudentsSection
            dateRange={dateRange}
          />
        );

      case "Volunteers":
        return (
          <VolunteersSection
            dateRange={dateRange}
          />
        );

      case "Reports":
  return (
    <ReportsSection
      dateRange={dateRange}
    />
  );

      default:
        return renderOverview();
    }
  }

  return (
    <DashboardLayout
      activePage={activePage}
      onPageChange={setActivePage}
    >
      <DateRangeFilter
        onApply={setDateRange}
        loading={
          activePage === "Overview" && loading
        }
      />

      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        Selected Period: {dateRange.start_date}
        {" to "}
        {dateRange.end_date}
      </Typography>

      {renderSection()}

  <DrillDownDialog
  open={drillDown.open}
  onClose={drillDown.closeDrillDown}
  title={drillDown.title}
  records={drillDown.records}
  loading={drillDown.loading}
  error={drillDown.error}
  dateRange={dateRange}
/> 
    </DashboardLayout>
  );
}
