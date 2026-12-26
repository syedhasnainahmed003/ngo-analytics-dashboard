
"use client";

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#247B72",
      light: "#4CA89D",
      dark: "#195B54",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#142D3A",
    },

    background: {
      default: "#F1F5F9",
      paper: "#FFFFFF",
    },

    text: {
      primary: "#1E293B",
      secondary: "#64748B",
    },

    success: {
  main: "#15803D",
  contrastText: "#FFFFFF",
},

    error: {
  main: "#B91C1C",
  contrastText: "#FFFFFF",
},

warning: {
  main: "#B45309",
  contrastText: "#FFFFFF",
},

    info: {
      main: "#2563EB",
    },
  },

  typography: {
    fontFamily: "Arial, Helvetica, sans-serif",

    h4: {
      fontWeight: 700,
    },

    h5: {
      fontWeight: 600,
    },

    h6: {
      fontWeight: 600,
    },

    button: {
      textTransform: "none",
      fontWeight: 600,
    },
  },

  shape: {
    borderRadius: 10,
  },

  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
          border: "1px solid #E2E8F0",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "8px 16px",
        },
      },
    },
  },
});

export default theme;
