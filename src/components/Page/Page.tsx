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

export interface PageProps {
  id: string;
}

export const Page: FC<PageProps> = ({ id }) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const { pages, showData } = useAppSelector((state) => state.page);

  const currentPage = pages.find((page) => page.path === id);

  return (
    <>
      <Breadcrumbs breadcrumbs={["/", "produkte", "hardware"]} />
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
          {currentPage && (
            <div>
              <p>{currentPage.keywords}</p>
              <p>{currentPage.summary}</p>
              <p>{currentPage.links}</p>
              <p>{currentPage.imageURLs}</p>
              <p>{currentPage.text}</p>
            </div>
          )}
        </TabsContent>
        <TabsContent value="Page" className="text-foreground">
          {currentPage && currentPage.url}
        </TabsContent>
      </Tabs>
    </>
  );
};
