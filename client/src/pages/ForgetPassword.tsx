import CustomInput from "@components/CustomInput";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { Box, Button, Card, InputAdornment, Typography } from "@mui/material";

const ForgetPassword = () => {
  return (
    <Box className="min-h-screen flex items-center justify-center">
      <Card sx={{ maxWidth: "448px", p: 4 }} className="w-full max-w-md">
        <Box className="flex flex-col  items-center">
          <div className="w-14 h-14 rounded-2xl bg-[#6366F1] text-white text-2xl flex items-center justify-center shadow-lg shadow-indigo-200"></div>
          <Typography
            variant="h6"
            sx={{ fontWeight: 600, letterSpacing: "-0.025em" }}
            align="center"
            className="!mt-5"
          >
            Forgot your password?
          </Typography>
          <Typography
            variant="body2"
            align="center"
            className="!mt-1"
            sx={{ color: "#64748B !important", fontWeight: 400 }}
          >
            Enter the email linked to your account and we'll send you a link to
            reset it
          </Typography>
        </Box>
        <form className="mt-8 space-y-5">
          <CustomInput
            label={"Email"}
            placeholder="test@yopmail.com"
            startAdornment={
              <InputAdornment position="start">
                <EmailOutlinedIcon
                  sx={{
                    fontSize: "14px"
                  }}
                  className="link-color"
                />
              </InputAdornment>
            }
          />
          <Button variant="contained">Send reset link</Button>
          <Box className="!mt-6 flex items-center justify-center">
            <Typography
              variant="caption"
              component={"a"}
              href="/"
              align="center"
              sx={{ color: "#64748B", fontWeight: 400 }}
            >
              Back to login{" "}
            </Typography>
          </Box>
        </form>
      </Card>
    </Box>
  );
};

export default ForgetPassword;
