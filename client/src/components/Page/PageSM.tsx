import { type FC } from "react";
import { useTranslation } from "react-i18next";

import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs.tsx";
import { setCurrentPage, setShowData } from "@/redux/page.ts";
import { useAppDispatch, useAppSelector } from "@/redux";
import { Field, FieldList, ImageList, Breadcrumbs } from "@/components/Page";
import { PageData } from "@/api/pages.ts";

export const PageSM: FC = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const { pages, showData, currentPage } = useAppSelector(
    (state) => state.page,
  );

  let currentPageData: PageData | undefined;
  if (pages && pages.length > 0) {
    currentPageData = pages.find((page) => page.path === currentPage);
  }

  if (currentPage) {
    return (
      <>
        <Breadcrumbs
          currentPage={currentPage}
          onClickAction={(target: string) => {
            dispatch(setCurrentPage(target));
          }}
        />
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
                <FieldList
                  values={currentPageData.keywords}
                  label="app.keywords"
                  elementClassName="bg-blue-400/25"
                />
                <Field
                  value={currentPageData.summary}
                  label="app.summary"
                  elementClassName="min-h-[100px]"
                />
                <Field
                  value={currentPageData.text}
                  label="app.text"
                  elementClassName="min-h-[250px]"
                />
                <FieldList
                  values={currentPageData.links}
                  label="app.links"
                  elementClassName="bg-green-400/25"
                />
                <ImageList
                  values={currentPageData.imageURLs}
                  label="app.images"
                  elementClassName="bg-black/25"
                />
              </div>
            )}
          </TabsContent>
          <TabsContent
            value="Page"
            className="text-foreground items-center justify-center flex bg-foreground/10"
          >
            {currentPageData && (
              <iframe
                src={currentPageData.url}
                className="size-[80%]"
                title="W3Schools Free Online Web Tutorials"
              ></iframe>
            )}
          </TabsContent>
        </Tabs>
      </>
    );
  } else {
    <div className="text-foreground">no Data</div>;
  }
};
