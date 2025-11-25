import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { PageData } from "@/hooks/usePages.ts";

interface PageState {
  showData: boolean;
  currentPage: string;
  pages: PageData[];
}

const initialState: PageState = {
  showData: true,
  currentPage: "/",
  pages: [],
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
    setPages: (state, action: PayloadAction<PageData[]>) => {
      state.pages = action.payload;
    },
  },
});

export const { setShowData, setCurrentPage, setPages } = pageSlice.actions;

export default pageSlice.reducer;
