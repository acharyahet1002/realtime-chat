import { createTheme, PaletteMode } from "@mui/material";
import { getDesignTokens } from "./palette";

export const createAppTheme = (mode: PaletteMode) => {
  return createTheme({
    ...getDesignTokens(mode),

    typography: {
      fontFamily: '"Inter", "Roboto", sans-serif !important',
      h1: {
        fontWeight: 700
      },

      h2: {
        fontWeight: 600
      },

      h5: {
        fontWeight: 500
      },

      h6: {
        fontSize: "1.5rem",
        lineHeight: "2rem"
      },

      body2: {
        fontWeight: 300
      },

      caption: {
        fontSize: "0.875rem",
        lineHeight: "1.25rem"
      },

      subtitle2: {
        fontSize: "0.75rem",
        lineHeight: "1rem"
      },

      button: {
        textTransform: "none",
        fontWeight: 600
      }
    },

    shape: {
      borderRadius: 10
    },

    components: {
      MuiButton: {
        styleOverrides: {
          root: {
            width: "100%",
            borderRadius: 8,
            padding: "9px 18px"
          }
        }
      },

      MuiCard: {
        styleOverrides: {
          root: {
            boxShadow:
              mode === "light" ? "0 2px 12px rgba(15, 23, 42, 0.05)" : "none"
            // border: `1px solid ${mode === "light" ? "#E2E8F0" : "#334155"}`
          }
        }
      },

      MuiOutlinedInput: {
        defaultProps: {
          fullWidth: true
        },
        styleOverrides: {
          root: {
            fontSize: "14px",
            height: 48,
            borderRadius: "12px",
            color: "#1e293b",
            //   padding: 0,

            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "#E2E8F0"
            },

            "&.Mui-focused": {
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "#CBD5E1"
              }
            },

            "&.MuiInputBase-adornedStart": {
              "& .MuiInputBase-input": {
                padding: "0 16px 0 0"
              }
            }
          },
          input: {
            fontFamily:
              '"Inter", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            "::placeholder": {
              fontSize: "14px",
              fontWeight: 400,
              color: "#1e293b"
            }
          }
        }
      }
    }
  });
};
