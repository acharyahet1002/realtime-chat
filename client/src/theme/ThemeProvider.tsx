import { useMemo, useState, type ReactNode } from "react";

import {
  CssBaseline,
  ThemeProvider as MuiThemeProvider,
  type PaletteMode
} from "@mui/material";

import { createAppTheme } from "./theme";
import { ThemeContext } from "./ThemeContext";

interface Props {
  children: ReactNode;
}

const ThemeProvider = ({ children }: Props) => {
  const [mode, setMode] = useState<PaletteMode>(() => {
    const savedTheme = localStorage.getItem("theme");

    return savedTheme === "dark" ? "dark" : "light";
  });

  const toggleTheme = () => {
    setMode((previousMode) => {
      const newMode = previousMode === "light" ? "dark" : "light";

      localStorage.setItem("theme", newMode);

      return newMode;
    });
  };

  const handleSetMode = (newMode: PaletteMode) => {
    localStorage.setItem("theme", newMode);
    setMode(newMode);
  };

  const theme = useMemo(() => createAppTheme(mode), [mode]);

  const contextValue = useMemo(
    () => ({
      mode,
      toggleTheme,
      setMode: handleSetMode
    }),
    [mode]
  );

  return (
    <ThemeContext.Provider value={contextValue}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
