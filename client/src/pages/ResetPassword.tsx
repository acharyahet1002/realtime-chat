import PasswordInput from "@components/PasswordInput";
import { Box, Button, Card, Typography } from "@mui/material";

const ResetPassword = () => {
  return (
    <Box className="min-h-screen flex items-center justify-center">
      <Card sx={{ maxWidth: "448px", p: 4 }} className="w-full max-w-md">
        <Box className="flex flex-col items-center">
          <div className="w-14 h-14 rounded-2xl bg-[#6366F1] text-white text-2xl flex items-center justify-center shadow-lg shadow-indigo-200"></div>
          <Typography
            variant="h6"
            sx={{ fontWeight: 600, letterSpacing: "-0.025em" }}
            align="center"
            className="!mt-5"
          >
            Set a new password
          </Typography>
          <Typography
            variant="body2"
            align="center"
            className="!mt-1"
            sx={{ color: "#64748B !important", fontWeight: 400 }}
          >
            Choose a strong password you haven't used before
          </Typography>
        </Box>
        <form className="mt-8 space-y-5">
          <PasswordInput label={"New Password"} />
          <PasswordInput label={"Confirm Password"} />
          <Button variant="contained">Reset password</Button>
        </form>
      </Card>
    </Box>
  );
};

export default ResetPassword;
