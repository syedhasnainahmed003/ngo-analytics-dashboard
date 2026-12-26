
"use client";

import { useState } from "react";
import { Box, Drawer } from "@mui/material";

import Sidebar from "./Sidebar";
import Header from "./Header";

export default function DashboardLayout({
  children,
  activePage = "Overview",
  onPageChange,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleMenuToggle() {
    setMobileOpen((previous) => !previous);
  }

  function handlePageChange(page) {
    onPageChange?.(page);
    setMobileOpen(false);
  }

  return (
    <Box
      sx={{
        display: "flex",
        minHeight: "100vh",
        backgroundColor: "background.default",
      }}
    >
      {/* Desktop Sidebar */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          flexShrink: 0,
        }}
      >
        <Sidebar
          activePage={activePage}
          onPageChange={handlePageChange}
        />
      </Box>

      {/* Mobile Sidebar */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: 250,
            border: "none",
          },
        }}
      >
        <Sidebar
          activePage={activePage}
          onPageChange={handlePageChange}
        />
      </Drawer>

      {/* Main Content Area */}
      <Box
        sx={{
          flexGrow: 1,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Header
          activePage={activePage}
          onMenuClick={handleMenuToggle}
        />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: { xs: 2, sm: 3 },
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
