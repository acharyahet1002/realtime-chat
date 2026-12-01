import {
  getItemFromLocalStorage,
  removeItemFromLocalStorage,
  setAuthUser
} from "@/utils/localStorage";
import axios, { type InternalAxiosRequestConfig } from "axios";

// Extend Axios config to track retried requests
declare module "axios" {
  export interface InternalAxiosRequestConfig {
    _retry?: boolean;
  }
}

const BASE_URL = "/api";

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json"
  }
});

// Separate instance prevents refresh requests from triggering
// the same response interceptor.
const refreshClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json"
  }
});

// Get access token from localStorage
const getAccessToken = (): string | null => {
  try {
    const item = localStorage.getItem("user");
    const user = item ? JSON.parse(item) : null;

    return user?.token ?? null;
  } catch {
    return null;
  }
};

// Update access token while preserving other user details
const updateAccessToken = (token: string) => {
  const user = getItemFromLocalStorage("user");

  if (user) {
    setAuthUser({
      ...user,
      token
    });
  }
};

// Clear authentication
const clearAuth = () => {
  removeItemFromLocalStorage("user");
  window.location.assign("/");
};

// Shared refresh promise prevents multiple refresh calls
let refreshPromise: Promise<string> | null = null;

// Refresh access token
const refreshAccessToken = async (): Promise<string> => {
  const response = await refreshClient.post("/auth/refresh");

  // Supports either { data: { accessToken } }
  // or { accessToken } response formats.
  const newAccessToken =
    response.data?.data?.accessToken ?? response.data?.accessToken;

  if (!newAccessToken) {
    throw new Error("Access token missing from refresh response");
  }

  updateAccessToken(newAccessToken);

  return newAccessToken;
};

// Request interceptor
axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getAccessToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config as
      InternalAxiosRequestConfig | undefined;

    if (!originalRequest || error.response?.status !== 401) {
      return Promise.reject(error);
    }

    // Avoid refreshing login, register, refresh, or logout requests.
    const excludedUrls = [
      "/auth/login",
      "/auth/register",
      "/auth/refresh",
      "/auth/logout"
    ];

    const isExcludedRequest = excludedUrls.some((url) =>
      originalRequest.url?.includes(url)
    );

    if (isExcludedRequest || originalRequest._retry) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      // Only one refresh request runs at a time.
      if (!refreshPromise) {
        refreshPromise = refreshAccessToken();
      }

      const newAccessToken = await refreshPromise;

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

      return axiosInstance(originalRequest);
    } catch (refreshError) {
      clearAuth();
      return Promise.reject(refreshError);
    } finally {
      refreshPromise = null;
    }
  }
);

export default axiosInstance;
