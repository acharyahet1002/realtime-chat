import { createContext, useContext } from "react";
import type { PaletteMode } from "@mui/material";

export interface ThemeContextType {
  mode: PaletteMode;
  toggleTheme: () => void;
  setMode: (mode: PaletteMode) => void;
}

export const ThemeContext = createContext<ThemeContextType | undefined>(
  undefined
);

export const useAppTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useAppTheme must be used inside ThemeProvider");
  }

  return context;
};
