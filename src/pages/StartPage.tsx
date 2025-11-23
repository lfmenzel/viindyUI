import { useTranslation } from "react-i18next";
import { ChevronRight } from "lucide-react";

import { Footer } from "@/components/App";
import { Configure } from "@/components/App/Configure.tsx";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable.tsx";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion.tsx";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs.tsx";
import { useState } from "react";

export const StartPage = () => {
  const { t } = useTranslation();

  const [activeTab, setActiveTab] = useState("Data");

  return (
    <div className="min-h-screen max-h-screen w-full overflow-y-auto overflow-x-hidden">
      <div className="min-h-screen max-h-screen w-full h-full">
        <div className="hidden sm:flex sm:flex-row gap-1 sticky top-0">
          <div className="text-foreground text-lg grow text-left">
            {t("app.title")}
          </div>
          <Configure />
        </div>

        <div className="flex flex-row min-h-[93vh]">
          <ResizablePanelGroup direction="horizontal" className="min-h-[93vh]">
            <ResizablePanel defaultSize={20}>
              <Accordion
                type="single"
                collapsible
                defaultValue="item-1"
                className="text-foreground"
              >
                <AccordionItem value="item-1">
                  <AccordionTrigger>
                    <span
                      onClick={(e) => {
                        alert("/");
                        e.preventDefault();
                      }}
                    >
                      /
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="ml-4">
                    <Accordion type="single" collapsible defaultValue="item-2">
                      <AccordionItem value="item-2">
                        <AccordionTrigger>
                          <span
                            onClick={(e) => {
                              alert("/produkte");
                              e.preventDefault();
                            }}
                          >
                            produkte
                          </span>
                        </AccordionTrigger>
                        <AccordionContent
                          className="my-2 ml-4 hover:text-foreground/50"
                          onClick={(e) => {
                            alert("/produkte/hardware");
                            e.preventDefault();
                          }}
                        >
                          hardware
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </ResizablePanel>
            <ResizableHandle className="w-[1px] mx-3 opacity-50 bg-foreground/50" />
            <ResizablePanel defaultSize={80} className="text-foreground">
              <div className="text-foreground bg-foreground/5 text-left p-2 flex text-sm">
                <span className="hover:text-foreground/50">/</span>
                <ChevronRight className="h-5 w-4 mx-1 text-foreground/50" />
                <span className="hover:text-foreground/50">produkte</span>
                <ChevronRight className="h-5 w-4 mx-1 text-foreground/50" />
                <span className="hover:text-foreground/50">hardware</span>
              </div>
              <Tabs value={activeTab} className="h-full bg-foreground/5">
                <TabsList className="w-full mb-5">
                  <TabsTrigger
                    value="Data"
                    onClick={() => {
                      setActiveTab("Data");
                    }}
                  >
                    <span className="hover:text-foreground/75">
                      {t(`app.data`)}
                    </span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="Page"
                    onClick={() => {
                      setActiveTab("Page");
                    }}
                  >
                    <span className="hover:text-foreground/75">
                      {t(`app.page`)}
                    </span>
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="Page" className="text-foreground">
                  {t(`app.page`)}
                </TabsContent>
                <TabsContent value="Data" className="text-foreground">
                  {t(`app.data`)}
                </TabsContent>
              </Tabs>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
        <Footer />
      </div>
    </div>
  );
};
