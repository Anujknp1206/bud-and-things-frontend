import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { StorefrontTheme, ThemeStatus } from "./themeTypes";

interface ThemeState {
  activeTheme: StorefrontTheme | null;
  status: ThemeStatus;
}

const initialState: ThemeState = {
  activeTheme: null,
  status: "idle",
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<StorefrontTheme>) {
      state.activeTheme = action.payload;
      state.status = "success";
    },
    setThemeStatus(state, action: PayloadAction<ThemeStatus>) {
      state.status = action.payload;
    },
  },
});

export const { setTheme, setThemeStatus } = themeSlice.actions;
export default themeSlice.reducer;
