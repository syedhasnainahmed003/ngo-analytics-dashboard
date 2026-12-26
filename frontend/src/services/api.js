
import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  timeout: 15000,
  headers: {
    Accept: "application/json",
  },
});

// Common function for GET requests
async function getData(endpoint, params = {}) {
  const response = await api.get(endpoint, { params });

  if (!response.data.success) {
    throw new Error(
      response.data.message || "Unable to retrieve data"
    );
  }

  return response.data.data;
}

// 1. Dashboard Summary
export function getSummary(params = {}) {
  return getData("/summary.php", params);
}

// 2. Enrollment Analytics
export function getEnrollments(params = {}) {
  return getData("/enrollments.php", params);
}

// 3. Attendance Analytics
export function getAttendance(params = {}) {
  return getData("/attendance.php", params);
}

// 4. Programme Analytics
export function getProgrammes(params = {}) {
  return getData("/programmes.php", params);
}

// 5. Village Analytics
export function getVillages(params = {}) {
  return getData("/villages.php", params);
}

// 6. Student Analytics
export function getStudents(params = {}) {
  return getData("/students.php", params);
}

// 7. Volunteer Analytics
export function getVolunteers(params = {}) {
  return getData("/volunteers.php", params);
}

// 8. Records and Drill-down
export function getRecords(params = {}) {
  return getData("/records.php", params);
}

export default api;
