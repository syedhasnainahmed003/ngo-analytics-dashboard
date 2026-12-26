
"use client";

import { useState } from "react";

import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  Paper,
} from "@mui/material";

function formatColumnName(column) {
  return column
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getStatusColor(status) {
  switch (String(status).toLowerCase()) {
    case "active":
    case "present":
    case "completed":
      return "success";

    case "absent":
    case "withdrawn":
      return "error";

    case "inactive":
    case "upcoming":
      return "warning";

    default:
      return "default";
  }
}

export default function RecordsTable({
  records = [],
}) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  if (records.length === 0) {
    return (
      <Box sx={{ py: 5, textAlign: "center" }}>
        <Typography color="text.secondary">
          No records found for the selected filters.
        </Typography>
      </Box>
    );
  }

  const columns = Object.keys(records[0]);

  const currentPage = Math.min(
    page,
    Math.max(
      0,
      Math.ceil(records.length / rowsPerPage) - 1
    )
  );

  const visibleRecords = records.slice(
    currentPage * rowsPerPage,
    currentPage * rowsPerPage + rowsPerPage
  );

  return (
    <Paper variant="outlined">
      <TableContainer sx={{ maxHeight: 500 }}>
        <Table
          stickyHeader
          size="small"
          aria-label="Detailed analytics records"
        >
          <TableHead>
            <TableRow>
              {columns.map((column) => (
                <TableCell
                  key={column}
                  scope="col"
                  sx={{
                    fontWeight: 700,
                    backgroundColor: "#F1F5F9",
                    whiteSpace: "nowrap",
                  }}
                >
                  {formatColumnName(column)}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {visibleRecords.map((record, index) => (
              <TableRow
                key={record.id ?? index}
                hover
              >
                {columns.map((column) => (
                  <TableCell
                    key={column}
                    sx={{ whiteSpace: "nowrap" }}
                  >
                    {column === "status" ? (
                      <Chip
                        label={formatColumnName(
                          String(record[column] ?? "N/A")
                        )}
                        color={getStatusColor(
                          record[column]
                        )}
                        size="small"
                        variant="outlined"
                      />
                    ) : (
                      record[column] ?? "N/A"
                    )}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={records.length}
        page={currentPage}
        rowsPerPage={rowsPerPage}
        rowsPerPageOptions={[10, 25, 50, 100]}
        onPageChange={(_, newPage) =>
          setPage(newPage)
        }
        onRowsPerPageChange={(event) => {
          setRowsPerPage(
            Number(event.target.value)
          );
          setPage(0);
        }}
      />
    </Paper>
  );
}
