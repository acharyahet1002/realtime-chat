import { LoginFormData, RegisterFormData } from "@/schemas/authSchema";
import { endpoints } from "@/utils/endpoints";
import axiosInstance from "@app/axios";

export const login = async (payload: LoginFormData) => {
  const response = await axiosInstance.post(endpoints.auth.login, payload);
  return response;
};

export const register = async (payload: RegisterFormData) => {
  const response = await axiosInstance.post(endpoints.auth.register, payload);
  return response;
};
