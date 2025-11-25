import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AppState {
  themeMode: string;
  language: string;
  breakpoint: string;
  errorMode: boolean;
}

const initialState: AppState = {
  themeMode: "dark",
  language: "de",
  breakpoint: "",
  errorMode: true,
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setThemeMode: (state, action: PayloadAction<string>) => {
      state.themeMode = action.payload;
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload;
    },
    setErrorMode: (state, action: PayloadAction<boolean>) => {
      state.errorMode = action.payload;
    },
    setBreakpoint: (state, action: PayloadAction<string>) => {
      if (state.breakpoint !== action.payload) {
        state.breakpoint = action.payload;
      }
    },
  },
});

export const { setThemeMode, setLanguage, setBreakpoint, setErrorMode } =
  appSlice.actions;

export default appSlice.reducer;
