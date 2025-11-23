import { type FC, useEffect, useState } from "react";

import { useAppDispatch, useAppSelector } from "@/redux";
import { setCurrentPage } from "@/redux/page.ts";
import { Tree } from "@/components/Page";

export const TreeSM: FC = () => {
  const dispatch = useAppDispatch();
  const { pages } = useAppSelector((state) => state.page);
  const [pagePaths, setPagePaths] = useState<string[]>([]);

  useEffect(() => {
    if (pages.length > 0) {
      setPagePaths(pages.map((page) => page.path));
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
