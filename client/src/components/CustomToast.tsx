import {
  Alert,
  Box,
  IconButton,
  LinearProgress,
  Snackbar,
  Typography,
  type SnackbarCloseReason
} from "@mui/material";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import CancelOutlinedIcon from "@mui/icons-material/CancelOutlined";
import WarningAmberOutlinedIcon from "@mui/icons-material/WarningAmberOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import Close from "@mui/icons-material/Close";
import React from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { closeToast } from "@/app/reducers/toast";

const TOAST_DURATION = 6000;

const CustomToast = () => {
  const { isOpen, title, subTitle, severity } = useAppSelector(
    (state) => state.toast
  );
  const dispatch = useAppDispatch();

  const colorObj: Record<
    string,
    { icon: React.ReactNode; bgColor: string; accentColor: string }
  > = {
    success: {
      icon: (
        <TaskAltOutlinedIcon
          sx={{ fontSize: "16px" }}
          className="text-success"
        />
      ),
      bgColor: "#ecfdf5",
      accentColor: "#10b981"
    },
    error: {
      accentColor: "#f43f5e",
      bgColor: "#fff1f2",
      icon: (
        <CancelOutlinedIcon sx={{ fontSize: "16px" }} className="text-error" />
      )
    },
    warning: {
      accentColor: "#f59e0b",
      bgColor: "#fffbeb",
      icon: (
        <WarningAmberOutlinedIcon sx={{ fontSize: "16px", color: "#fe9a00" }} />
      )
    },
    info: {
      accentColor: "#3b82f6",
      bgColor: "#eff6ff",
      icon: <InfoOutlinedIcon sx={{ fontSize: "16px", color: "#2b7fff" }} />
    }
  };

  const handleClose = (
    event: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason
  ) => {
    if (reason === "clickaway") {
      return;
    }

    dispatch(closeToast());
  };
  return (
    <Snackbar
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      open={isOpen}
      autoHideDuration={TOAST_DURATION}
      onClose={handleClose}
    >
      <Alert
        onClose={handleClose}
        severity={severity}
        variant="filled"
        slotProps={{
          root: {
            sx: {
              width: "100%",
              backgroundColor: "#fff",
              padding: "0px",
              border: "1px solid #E2E8F0",
              maxWidth: "384px",
              borderRadius: "16px"
            }
          },
          message: {
            sx: {
              padding: "0px",
              div: {
                p: {
                  color: "#0F172A"
                },
                span: {
                  color: "#64748B"
                }
              }
            }
          },
          icon: {
            sx: {
              height: 0,
              width: 0,
              margin: 0,
              padding: 0
            }
          },
          action: {
            sx: {
              height: 0,
              width: 0,
              margin: 0,
              padding: 0
            }
          }
        }}
      >
        <Box>
          <Box
            className={`flex items-start gap-3 px-4 pt-4 pb-3`}
            sx={{
              borderRadius: "16px",
              borderTop: "3px solid",
              borderTopColor: colorObj[severity].accentColor
            }}
          >
            <Box
              sx={{
                height: 32,
                width: 32,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                backgroundColor: colorObj[severity].bgColor,
                padding: "0",
                margin: "0"
              }}
            >
              {colorObj[severity].icon}
            </Box>

            <Box className="flex-1 min-w-0 pt-0.5">
              <Typography
                variant="body2"
                className="!logo-text"
                sx={{ fontWeight: 600 }}
              >
                {title}
              </Typography>
              <Typography
                variant="caption"
                className="!link-color"
                sx={{ fontWeight: 600 }}
              >
                {subTitle}
              </Typography>
            </Box>
            <IconButton
              sx={{
                height: 24,
                width: 24,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "50%",
                padding: "0",
                margin: "0",
                color: "#000"
              }}
              onClick={handleClose}
            >
              <Close sx={{ fontSize: "16px" }} />
            </IconButton>
          </Box>
          <Box className="px-4 pb-3">
            <LinearProgress
              variant="determinate"
              value={100}
              sx={{
                width: "100%",
                height: 3,
                backgroundColor: `#F1F5F9 !important`,
                "& .MuiLinearProgress-bar1": {
                  backgroundColor: `${colorObj[severity].accentColor} !important`
                },
                borderRadius: "16px",

                "& .MuiLinearProgress-bar": {
                  borderRadius: "16px",
                  animation: `snackbar-progress ${TOAST_DURATION}ms linear forwards`
                },
                "@keyframes snackbar-progress": {
                  from: {
                    transform: "translateX(0%)"
                  },
                  to: {
                    transform: "translateX(-100%)"
                  }
                }
              }}
            />
          </Box>
        </Box>
      </Alert>
    </Snackbar>
  );
};

export default CustomToast;
