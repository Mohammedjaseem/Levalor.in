import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    authorized: false,
    user: null,
  },
  reducers: {
    setUser: (state, action) => {
      state.user = action.payload; // Store user data in Redux
    },
    userLogin(state) {
      state.authorized = true;
    },
    userLogout(state) {
      state.authorized = false;
    },
  },
});

export const userActions = userSlice.actions;
export default userSlice;
