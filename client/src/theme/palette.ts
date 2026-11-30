import type { PaletteMode } from "@mui/material";

export const getDesignTokens = (mode: PaletteMode) => ({
  palette: {
    mode,

    primary: {
      main: "#6366F1",
      light: "#818CF8",
      dark: "#4F46E5",
      contrastText: "#FFFFFF"
    },

    secondary: {
      main: "#64748B"
    },

    background: {
      default: mode === "light" ? "#F8FAFC" : "#0F172A",
      paper: mode === "light" ? "#FFFFFF" : "#1E293B"
    },

    text: {
      primary: mode === "light" ? "#111827" : "#0F172A",
      secondary: mode === "light" ? "#64748B" : "#94A3B8"
    },

    divider: mode === "light" ? "#E2E8F0" : "#334155",

    error: {
      main: "#EF4444"
    },

    success: {
      main: "#22C55E"
    },

    sent: mode === "light" ? "#EEF2FF" : "#EEF2FF",
    navy: "#111827"
  }
});
