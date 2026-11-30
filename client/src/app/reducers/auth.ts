import { createSlice } from "@reduxjs/toolkit";
import { loginThunk } from "../thunks/authThunks";

interface AuthState {
  profile: null;
}

const initialState: AuthState = {
  profile: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loginThunk.pending, (state) => {
        state.profile = initialState.profile;
      })
      .addCase(loginThunk.fulfilled, (state, action) => {
        state.profile = action.payload.data;
      })
      .addCase(loginThunk.rejected, (state) => {
        state.profile = initialState.profile;
      });
  }
});

export default authSlice.reducer;
