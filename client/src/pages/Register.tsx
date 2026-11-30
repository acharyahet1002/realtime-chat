import PasswordInput from "@components/PasswordInput";
import CustomInput from "@components/CustomInput";
import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { Box, Button, Card, InputAdornment, Typography } from "@mui/material";
import { RegisterFormData, registerSchema } from "@/schemas/authSchema";
import { useAppDispatch } from "@/app/hooks";
import { registerThunk } from "@/app/thunks/authThunks";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

const Register = () => {
  const dispatch = useAppDispatch();

  const {
    handleSubmit,
    register,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    mode: "onSubmit",
    reValidateMode: "onBlur"
  });

  const onSubmit = async (data: RegisterFormData) => {
    // Dispatch your Redux async thunk here
    dispatch(registerThunk(data));
  };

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
            Create your account
          </Typography>
          <Typography
            variant="body2"
            align="center"
            className="!mt-1"
            sx={{ color: "#64748B !important", fontWeight: 400 }}
          >
            Start chatting with your team in minutes
          </Typography>
        </Box>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <CustomInput
            label={"Full Name"}
            {...register("fullName")}
            name="fullName"
            value={watch("fullName")}
            error={Boolean(errors.fullName)}
            errorMessage={errors.fullName?.message}
            placeholder="Full Name"
            startAdornment={
              <InputAdornment position="start">
                <PersonOutlinedIcon
                  sx={{
                    fontSize: "14px"
                  }}
                  className="link-color"
                />
              </InputAdornment>
            }
          />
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
            {...register("email")}
            name="email"
            value={watch("email")}
            error={Boolean(errors.email)}
            errorMessage={errors.email?.message}
          />
          <PasswordInput
            label={"Password"}
            {...register("password")}
            name="password"
            value={watch("password")}
            error={Boolean(errors.password)}
            errorMessage={errors.password?.message}
          />
          <PasswordInput
            label={"Confirm Password"}
            {...register("confirmPassword")}
            name="confirmPassword"
            value={watch("confirmPassword")}
            error={Boolean(errors.confirmPassword)}
            errorMessage={errors.confirmPassword?.message}
          />
          <Button variant="contained" disabled={isSubmitting} type="submit">
            Create Account
          </Button>
          <Typography
            className="!mt-6"
            component={"p"}
            variant="caption"
            align="center"
            sx={{ color: "#64748B", fontWeight: 400 }}
          >
            Already have an account?{" "}
            <Typography
              variant="caption"
              component={"a"}
              href="/"
              color="primary"
              sx={{ fontWeight: 500 }}
            >
              Log in
            </Typography>
          </Typography>
        </form>
      </Card>
    </Box>
  );
};

export default Register;
