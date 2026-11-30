import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
  isOpen: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  severity: any;
  title: string | React.ReactElement | null;
  subTitle: string | null;
  onClose: () => void;
}

const initialState: AuthState = {
  isOpen: false,
  title: null,
  severity: "success",
  subTitle: null,
  onClose: () => {}
};

const toastSlice = createSlice({
  name: "toast",
  initialState,
  reducers: {
    openToast: (state, action) => {
      state.onClose = action.payload.onClose;
      state.title = action.payload.title;
      state.subTitle = action.payload.subTitle;
      state.severity = action.payload.severity;
      state.isOpen = true;
    },
    closeToast: (state) => {
      state.subTitle = null;
      state.onClose = () => {};
      state.severity = "success";
      state.title = null;
      state.isOpen = false;
    }
  }
});

export const { openToast, closeToast } = toastSlice.actions;

export default toastSlice.reducer;
