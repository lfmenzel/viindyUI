import { AxiosResponse, getAxios, Paginated } from "./axios.ts";
import { z } from "zod";

const axios = getAxios();

export interface PageData {
  path: string;
  url: string;
  text: string;
  summary: string;
  keywords: string[];
  links: string[];
  imageURLs: string[];
}

const PageDataSchema = z.array(z.object({
    path: z.string(),
    url: z.string(),
    text: z.string(),
    summary: z.string(),
    keywords: z.array(z.string()),
    links: z.array(z.string()),
    imageURLs: z.array(z.string()),
})) satisfies z.ZodType<PageData[]>

export const fetchPages: (
  query: string,
  offset?: number,
  limit?: number,
) => Promise<number | AxiosResponse<Paginated<PageData[]>>> = async (
  query: string,
  offset?: number,
  limit?: number,
) => {
  const params = {
    query,
    offset,
    limit,
  };

  if (offset) params.offset = offset;
  if (limit) params.limit = limit;

  const serverHOST = import.meta.env.VITE_SERVER_HOST;
  const serverPort = import.meta.env.VITE_SERVER_PORT;

  const serverURL = serverPort
    ? `${serverHOST}:${serverPort}`
    : `${serverHOST}`;

  return axios
    .get<Paginated<PageData[]>>(`${serverURL}/api/pages`, {
      params: params,
    })
    .then((response) => {
      if (response == undefined) {
        return 400;
      }
      PageDataSchema.parse(response.data.results)
      return response;
    })
    .catch((response) => {
      console.log("error fetching pages", response);
      return response.status;
    });
};
