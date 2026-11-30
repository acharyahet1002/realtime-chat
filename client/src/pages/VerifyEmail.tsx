import CustomInput from "@/components/CustomInput";
import { Box, Button, Card, Typography } from "@mui/material";

const VerifyEmail = () => {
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
            Verify your email
          </Typography>
          <Typography
            variant="body2"
            align="center"
            className="!mt-1"
            sx={{ color: "#64748B !important", fontWeight: 400 }}
          >
            Enter the 6-digit code we sent to
          </Typography>
          <Typography
            variant="body2"
            align="center"
            className="!mt-1"
            sx={{ fontWeight: 400 }}
          >
            priya@northwind.io
          </Typography>
        </Box>
        <form className="mt-7">
          <Box className="flex items-center justify-between">
            <CustomInput
              sx={{
                width: 48,
                fontSize: "18px",
                fontWeight: 600,
                "& .MuiInputBase-input": {
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center"
                },
                textAlign: "center"
              }}
              inputProps={{
                maxLength: 1
              }}
            />
            <CustomInput
              sx={{
                width: 48,
                fontSize: "18px",
                fontWeight: 600,
                "& .MuiInputBase-input": {
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center"
                },
                textAlign: "center"
              }}
              inputProps={{
                maxLength: 1
              }}
            />
            <CustomInput
              sx={{
                width: 48,
                fontSize: "18px",
                fontWeight: 600,
                "& .MuiInputBase-input": {
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center"
                },
                textAlign: "center"
              }}
              inputProps={{
                maxLength: 1
              }}
            />
            <CustomInput
              sx={{
                width: 48,
                fontSize: "18px",
                fontWeight: 600,
                "& .MuiInputBase-input": {
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center"
                },
                textAlign: "center"
              }}
              inputProps={{
                maxLength: 1
              }}
            />
            <CustomInput
              sx={{
                width: 48,
                fontSize: "18px",
                fontWeight: 600,
                "& .MuiInputBase-input": {
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center"
                },
                textAlign: "center"
              }}
              inputProps={{
                maxLength: 1
              }}
            />
            <CustomInput
              sx={{
                width: 48,
                fontSize: "18px",
                fontWeight: 600,
                "& .MuiInputBase-input": {
                  padding: "16px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center"
                },
                textAlign: "center"
              }}
              inputProps={{
                maxLength: 1
              }}
            />
          </Box>
          <Button className="!mt-7" variant="contained">
            Verify and continue
          </Button>
          <Box className="!mt-5 flex gap-1 items-center flex-col justify-center">
            <Typography
              variant="caption"
              component={"a"}
              href="/"
              align="center"
              sx={{ color: "#64748B", fontWeight: 400 }}
            >
              Didn't receive a code?{" "}
              <Typography
                variant="caption"
                component={"a"}
                href="/"
                align="center"
                sx={{ color: "#94a3b8", fontWeight: 400 }}
              >
                Resend in 0:30
              </Typography>
            </Typography>
            <Typography
              variant="caption"
              component={"a"}
              href="/"
              align="center"
              color="primary"
              sx={{ fontWeight: 400 }}
            >
              Change email
            </Typography>
          </Box>
        </form>
      </Card>
    </Box>
  );
};

export default VerifyEmail;
