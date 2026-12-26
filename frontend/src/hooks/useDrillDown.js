
"use client";

import { useState, useRef } from "react";
import { getRecords } from "../services/api";

export default function useDrillDown() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const requestId = useRef(0);

  async function openDrillDown(dialogTitle, filters) {
    const currentRequest = ++requestId.current;

    setTitle(dialogTitle);
    setRecords([]);
    setError("");
    setLoading(true);
    setOpen(true);

    try {
      const result = await getRecords(filters);

      if (currentRequest === requestId.current) {
        setRecords(result.records ?? []);
      }
    } catch (err) {
      if (currentRequest === requestId.current) {
        setError(
          err.response?.data?.message ||
          err.message ||
          "Unable to retrieve detailed records."
        );
      }
    } finally {
      if (currentRequest === requestId.current) {
        setLoading(false);
      }
    }
  }

  function closeDrillDown() {
    requestId.current++;

    setOpen(false);
    setLoading(false);
    setRecords([]);
    setError("");
  }

  return {
    open,
    title,
    records,
    loading,
    error,
    openDrillDown,
    closeDrillDown,
  };
}
