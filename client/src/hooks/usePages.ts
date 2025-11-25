import { useEffect, useState } from "react";

import { fetchPages, PageData } from "@/api/pages.ts";
import { setErrorMode } from "@/redux/app.ts";
import { useAppDispatch } from "@/redux";

export const usePages = (query: string) => {
  const dispatch = useAppDispatch();
  const [loading, setLoading] = useState(false);
  const [pages, setPages] = useState<PageData[]>([]);
  const [pagination, setPagination] = useState({
    total: 0,
    offset: 0,
  });

  useEffect(() => {
    setLoading(true);
    fetchPages("").then((res) => {
      if (res == undefined || typeof res == "number") {
        dispatch(setErrorMode(true));
      } else {
        setPages(res.data.results);
        setPagination({
          total: res.data.totalCount,
          offset: res.data.results.length,
        });
        dispatch(setErrorMode(false));
      }
      setLoading(false);
    });
  }, [query]);

  const fetchNext = async () => {
    if (loading) return;
    if (pages.length === pagination.total) return;
    setLoading(true);
    fetchPages(query, pagination.offset, 20).then((res) => {
      if (res == undefined || typeof res == "number") {
        dispatch(setErrorMode(true));
      } else {
        setPages((prev) => [...prev, ...res.data.results]);
        setPagination((prev) => ({
          total: res.data.totalCount,
          offset: prev.offset + res.data.results.length,
        }));
        dispatch(setErrorMode(false));
      }
      setLoading(false);
    });
  };

  return {
    loading,
    pages: pages,
    fetchNext: fetchNext,
  };
};
