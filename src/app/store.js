import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";
import userSlice from "../features/auth/userSlice";
import themeSlice from "../features/design/themeSlice";
import alertSlice from "../features/design/alertSlice";

const rootReducer = combineReducers({
  user: userSlice.reducer,
  theme: themeSlice.reducer,
  alerts: alertSlice.reducer,
});

const store = configureStore({
  reducer: rootReducer,
});

export default store;
