import { createAsyncThunk } from "@reduxjs/toolkit";
import { login, register } from "@app/services/auth";
import { LoginFormData, RegisterFormData } from "@/schemas/authSchema";
import { setAuthUser } from "@/utils/localStorage";

export const loginThunk = createAsyncThunk(
  "users/login",
  async (payload: LoginFormData, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await login(payload);
      if (response.data.success) {
        setAuthUser(response.data.data);
        return fulfillWithValue(response.data);
      }
      return rejectWithValue(response);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

export const registerThunk = createAsyncThunk(
  "users/register",
  async (payload: RegisterFormData, { fulfillWithValue, rejectWithValue }) => {
    try {
      const response = await register(payload);
      if (response.data.success) {
        return fulfillWithValue(response.data.data);
      }
      return rejectWithValue(response);
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);
