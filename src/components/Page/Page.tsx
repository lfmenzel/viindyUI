import { type FC, useState } from "react";
import { useTranslation } from "react-i18next";

import { Breadcrumbs } from "@/components/Page/Breadcrumbs.tsx";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs.tsx";

export const Page: FC = () => {
  const { t } = useTranslation();

  const [activeTab, setActiveTab] = useState("Data");
  return (
    <>
      <Breadcrumbs breadcrumbs={["/", "produkte", "hardware"]} />
      <Tabs value={activeTab} className="h-full bg-foreground/5">
        <TabsList className="w-full mb-5">
          <TabsTrigger
            value="Data"
            onClick={() => {
              setActiveTab("Data");
            }}
          >
            <span className="hover:text-foreground/75">{t(`app.data`)}</span>
          </TabsTrigger>
          <TabsTrigger
            value="Page"
            onClick={() => {
              setActiveTab("Page");
            }}
          >
            <span className="hover:text-foreground/75">{t(`app.page`)}</span>
          </TabsTrigger>
        </TabsList>
        <TabsContent value="Page" className="text-foreground">
          {t(`app.page`)}
        </TabsContent>
        <TabsContent value="Data" className="text-foreground">
          {t(`app.data`)}
        </TabsContent>
      </Tabs>
    </>
  );
};
