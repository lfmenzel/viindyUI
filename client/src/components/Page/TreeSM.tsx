import { type FC, useEffect, useState } from "react";

import { useAppDispatch } from "@/redux";
import { setCurrentPage, setPages } from "@/redux/page.ts";
import { Tree } from "@/components/Page";
import { usePages } from "@/hooks/usePages.ts";

export const TreeSM: FC = () => {
  const dispatch = useAppDispatch();
  const [pagePaths, setPagePaths] = useState<string[]>([]);
  const { pages } = usePages("");

  useEffect(() => {
    if (pages.length > 0) {
      setPagePaths(pages.map((page) => page.path));
    }
    dispatch(setPages(pages));
    if (pages.length > 0) {
      dispatch(setCurrentPage(pages[0].path));
    }
  }, [pages]);

  return (
    pages &&
    pagePaths.length > 0 && (
      <Tree
        pages={pagePaths}
        onClickAction={(target: string) => {
          dispatch(setCurrentPage(target));
        }}
        currentPage={"/"}
      />
    )
  );
};
