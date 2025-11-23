import { type FC } from "react";

import { Tree } from "@/components/Page/Tree.tsx";
import { useAppDispatch, useAppSelector } from "@/redux";
import { setCurrentPage } from "@/redux/page.ts";

export const TreeSM: FC = () => {
  const dispatch = useAppDispatch();
  const { pages } = useAppSelector((state) => state.page);
  const pagePaths = pages.map((page) => page.path);

  return (
    <Tree
      pages={pagePaths}
      onClickAction={(target: string) => {
        dispatch(setCurrentPage(target));
      }}
    />
  );
};
