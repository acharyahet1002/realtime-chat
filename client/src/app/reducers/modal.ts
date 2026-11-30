import type { Breakpoint } from "@mui/material";
import { createSlice } from "@reduxjs/toolkit";

interface ModalState {
  isOpen: boolean;
  maxWidth: false | Breakpoint | undefined;
  content: React.ReactElement | null;
  title: string | React.ReactElement | null;
  subTitle: string | null;
  onClose: () => void;
}

const initialState: ModalState = {
  isOpen: false,
  maxWidth: undefined,
  content: null,
  title: null,
  subTitle: null,
  onClose: () => {}
};

const modalSlice = createSlice({
  name: "modal",
  initialState,
  reducers: {
    openModal: (state, action) => {
      state.content = action.payload.content;
      state.maxWidth = action.payload.maxWidth;
      state.onClose = action.payload.onClose;
      state.title = action.payload.title;
      state.subTitle = action.payload.subTitle;
      state.isOpen = true;
    },
    closeModal: (state) => {
      state.subTitle = null;
      state.content = null;
      state.maxWidth = undefined;
      state.onClose = () => {};
      state.title = null;
      state.isOpen = false;
    }
  }
});

export const { openModal, closeModal } = modalSlice.actions;

export default modalSlice.reducer;
