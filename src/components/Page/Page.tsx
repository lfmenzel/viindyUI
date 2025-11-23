import { type FC } from "react";
import { useTranslation } from "react-i18next";

import { Breadcrumbs } from "@/components/Page/Breadcrumbs.tsx";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs.tsx";
import { setShowData } from "@/redux/page.ts";
import { useAppDispatch, useAppSelector } from "@/redux";

export const Page: FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const { pages, showData, currentPage } = useAppSelector(
    (state) => state.page,
  );

  const currentPageData =
    pages.find((page) => page.path === currentPage) ?? pages[0];

  return (
    <>
      <Breadcrumbs />
      <Tabs
        value={showData ? "Data" : "Page"}
        className="h-full bg-foreground/5"
      >
        <TabsList className="w-full mb-5">
          <TabsTrigger
            value="Data"
            onClick={() => {
              dispatch(setShowData(true));
            }}
          >
            <span className="hover:text-foreground/75">{t(`app.data`)}</span>
          </TabsTrigger>
          <TabsTrigger
            value="Page"
            onClick={() => {
              dispatch(setShowData(false));
            }}
          >
            <span className="hover:text-foreground/75">{t(`app.page`)}</span>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="Data" className="text-foreground">
          {currentPageData && (
            <div>
              <p>{currentPageData.keywords}</p>
              <p>{currentPageData.summary}</p>
              <p>{currentPageData.links}</p>
              <p>{currentPageData.imageURLs}</p>
              <p>{currentPageData.text}</p>
            </div>
          )}
        </TabsContent>
        <TabsContent value="Page" className="text-foreground">
          {currentPageData && currentPageData.url}
        </TabsContent>
      </Tabs>
    </>
  );
};
