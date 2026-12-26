
"use client";

import { useEffect, useState } from "react";

export default function useAnalyticsData(
  fetchFunction,
  dateRange
) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const startDate = dateRange.start_date;
  const endDate = dateRange.end_date;

  useEffect(() => {
    let ignore = false;

    async function fetchData() {
      setLoading(true);
      setError("");
      setData(null);

      try {
        const result = await fetchFunction({
          start_date: startDate,
          end_date: endDate,
        });

        if (!ignore) {
          setData(result);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
            err.message ||
            "Unable to retrieve analytics data."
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
  }, [
    fetchFunction,
    startDate,
    endDate,
    retryCount,
  ]);

  function retry() {
    setRetryCount((previous) => previous + 1);
  }

  return {
    data,
    loading,
    error,
    retry,
  };
}
