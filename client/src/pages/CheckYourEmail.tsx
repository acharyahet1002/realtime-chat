import { Box, Button, Card, Typography } from "@mui/material";

const CheckYourEmail = () => {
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
            Check your email
          </Typography>
          <Typography
            variant="body2"
            align="center"
            className="!mt-1"
            sx={{ color: "#64748B !important", fontWeight: 400 }}
          >
            We sent a password reset link to
          </Typography>
          <Typography
            variant="body2"
            align="center"
            className="!mt-1"
            sx={{ fontWeight: 400 }}
          >
            priya@northwind.io
          </Typography>
          <Typography
            variant="subtitle2"
            align="center"
            className="!mt-1"
            sx={{ color: "#64748B !important", fontWeight: 400 }}
          >
            This link expires in 30 minutes
          </Typography>
        </Box>
        <form className="mt-7 space-y-5">
          <Button variant="contained">Open email app</Button>
          <Box className="!mt-5 flex gap-1 items-center flex-col justify-center">
            <Typography
              variant="caption"
              component={"a"}
              href="/"
              align="center"
              sx={{ color: "#64748B", fontWeight: 400 }}
            >
              Didn't get it?{" "}
              <Typography
                variant="caption"
                component={"a"}
                href="/"
                align="center"
                sx={{ color: "#94a3b8", fontWeight: 400 }}
              >
                Resend in 0:42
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
              Use a different email{" "}
            </Typography>
          </Box>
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

export default CheckYourEmail;
