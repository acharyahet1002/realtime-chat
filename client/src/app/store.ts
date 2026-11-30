import { configureStore } from "@reduxjs/toolkit";
import modalReducer from "./reducers/modal";
import toastReducer from "./reducers/toast";
import authReducer from "./reducers/auth";

export const store = configureStore({
  reducer: {
    modal: modalReducer,
    toast: toastReducer,
    auth: authReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
