import axios, {
  AxiosResponseHeaders,
  InternalAxiosRequestConfig,
  RawAxiosResponseHeaders,
} from "axios";
import QueryString from "qs";

const instance = axios.create({
  baseURL: "/",
  timeout: 20000,
  paramsSerializer: (params) => {
    return QueryString.stringify(params, { arrayFormat: "repeat" });
  },
});

export const getAxios = () => instance;

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface AxiosResponse<T = any, D = any> {
  data: T;
  status: number;
  statusText: string;
  headers: RawAxiosResponseHeaders | AxiosResponseHeaders;
  config: InternalAxiosRequestConfig<D>;
  request?: any;
}

export interface Paginated<T> {
    totalCount: number;
    results: T;
}
