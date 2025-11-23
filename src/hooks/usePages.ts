import mockData from "../mock/mock-data.json";
import { setCurrentPage, setPages } from "@/redux/page.ts";
import { useAppDispatch } from "@/redux";

export interface PageData {
  path: string;
  url: string;
  text: string;
  summary: string;
  keywords: string[];
  links: string[];
  imageURLs: string[];
}

export const usePages = () => {
  const fileContent = mockData;
  const dispatch = useAppDispatch();
  dispatch(setPages(fileContent || []));
  if (fileContent.length > 0) {
    dispatch(setCurrentPage(fileContent[fileContent.length - 1].path));
  }
};
