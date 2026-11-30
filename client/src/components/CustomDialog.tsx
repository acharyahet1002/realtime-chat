import DialogTitle from "@mui/material/DialogTitle";
import Dialog from "@mui/material/Dialog";
import { Box, DialogContent, IconButton, Typography } from "@mui/material";
import { Close } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { closeModal } from "@/app/reducers/modal";

const CustomDialog = () => {
  const { isOpen, maxWidth, content, title, subTitle } = useAppSelector(
    (state) => state.modal
  );
  const dispatch = useAppDispatch();

  return (
    <Dialog
      open={isOpen}
      maxWidth={maxWidth ? maxWidth : "sm"}
      fullWidth={true}
      onClose={() => dispatch(closeModal())}
      scroll="paper"
      slotProps={{
        paper: {
          sx: {
            padding: "0",
            margin: "0",
            borderRadius: "16px"
          }
        },
        root: {
          sx: {
            margin: "0"
          }
        }
      }}
    >
      {typeof title === "string" ? (
        <DialogTitle
          component={"div"}
          sx={{
            padding: "24px",
            width: "100% !important",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          <Box>
            <Typography
              variant={"h6"}
              sx={{ fontWeight: 600 }}
              className="logo-text"
            >
              {title}
            </Typography>
            <Typography
              variant={"body2"}
              className="link-color !mt-0.5"
              sx={{ fontWeight: 400 }}
            >
              {subTitle}
            </Typography>
          </Box>
          <IconButton onClick={() => dispatch(closeModal())}>
            <Close />
          </IconButton>
        </DialogTitle>
      ) : (
        title
      )}
      <DialogContent
        sx={{
          padding: "24px",
          paddingTop: "0px"
        }}
      >
        {content}
      </DialogContent>
    </Dialog>
  );
};

export default CustomDialog;
