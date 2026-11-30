import PasswordInput from "@components/PasswordInput";
import CustomInput from "@components/CustomInput";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import { Box, Button, Card, InputAdornment, Typography } from "@mui/material";
import CustomCheckbox from "@components/CustomCheckbox";
import { LoginFormData, loginSchema } from "@/schemas/authSchema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useAppDispatch } from "@/app/hooks";
import { loginThunk } from "@/app/thunks/authThunks";

const Login = () => {
  const [checked, setChecked] = useState(false);
  const dispatch = useAppDispatch();

  const {
    handleSubmit,
    register,
    watch,
    formState: { errors, isSubmitting }
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    reValidateMode: "onBlur"
  });

  const onSubmit = async (data: LoginFormData) => {
    // console.log(data);
    // Dispatch your Redux async thunk here
    dispatch(loginThunk(data));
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
            Welcome back
          </Typography>
          <Typography
            variant="body2"
            align="center"
            className="!mt-1"
            sx={{ color: "#64748B !important", fontWeight: 400 }}
          >
            Log in to continue to ChatFlow
          </Typography>
        </Box>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
          <CustomInput
            {...register("email")}
            name="email"
            value={watch("email")}
            error={Boolean(errors.email)}
            errorMessage={errors.email?.message}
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
          <PasswordInput
            label={
              <Box className="flex items-center justify-between">
                <Typography variant="body2" sx={{ fontWeight: 500 }}>
                  Password
                </Typography>
                <Typography
                  variant="caption"
                  component={"a"}
                  href="/forget-password"
                  color="primary"
                  sx={{ fontWeight: 500 }}
                >
                  Forget Password?
                </Typography>
              </Box>
            }
            {...register("password")}
            name="password"
            value={watch("password")}
            error={Boolean(errors.password)}
            errorMessage={errors.password?.message}
          />
          <CustomCheckbox
            checked={checked}
            onChange={() => setChecked(!checked)}
            label="Remember me for 30 days"
          />
          <Button variant="contained" disabled={isSubmitting} type="submit">
            Log in
          </Button>
          <Typography
            className="!mt-6"
            component={"p"}
            variant="caption"
            align="center"
            sx={{ color: "#64748B", fontWeight: 400 }}
          >
            New to ChatFlow?{" "}
            <Typography
              variant="caption"
              component={"a"}
              href="/register"
              color="primary"
              sx={{ fontWeight: 500 }}
            >
              Create an account
            </Typography>
          </Typography>
        </form>
      </Card>
    </Box>
  );
};

export default Login;
