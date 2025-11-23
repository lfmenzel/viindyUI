import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface PageState {
  showData: boolean;
  currentPage: string;
}

const initialState: PageState = {
  showData: true,
  currentPage: "/",
};

export const pageSlice = createSlice({
  name: "page",
  initialState,
  reducers: {
    setShowData: (state, action: PayloadAction<boolean>) => {
      state.showData = action.payload;
    },
    setCurrentPage: (state, action: PayloadAction<string>) => {
      state.currentPage = action.payload;
    },
  },
});

export const { setShowData, setCurrentPage } = pageSlice.actions;

export default pageSlice.reducer;
