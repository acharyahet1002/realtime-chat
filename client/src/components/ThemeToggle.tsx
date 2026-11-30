import { IconButton, Tooltip } from "@mui/material";

import { DarkMode, LightMode } from "@mui/icons-material";
import { useAppTheme } from "@/theme/ThemeContext";

const ThemeToggle = () => {
  const { mode, toggleTheme } = useAppTheme();

  return (
    <Tooltip title={`Switch to ${mode === "light" ? "dark" : "light"} mode`}>
      <IconButton onClick={toggleTheme} color="inherit">
        {mode === "light" ? <DarkMode /> : <LightMode />}
      </IconButton>
    </Tooltip>
  );
};

export default ThemeToggle;
