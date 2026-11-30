import { Box, Button, Card, Typography } from "@mui/material";

const VerificationFailed = () => {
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
            This link has expired
          </Typography>
          <Typography
            variant="body2"
            align="center"
            className="!mt-2"
            sx={{ color: "#64748B !important", fontWeight: 400 }}
          >
            Reset links are valid for 30 minutes and can only be used once.
            Request a new one to continue.
          </Typography>
        </Box>
        <Box className="mt-8">
          <Button variant="contained">Request a new link</Button>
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
        </Box>
      </Card>
    </Box>
  );
};

export default VerificationFailed;
