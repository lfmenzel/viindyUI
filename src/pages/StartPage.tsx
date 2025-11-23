import { Footer } from "@/components/App";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable.tsx";
import { Header, Page } from "@/components/Page";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion.tsx";

export const StartPage = () => {
  return (
    <div className="min-h-screen max-h-screen w-full overflow-y-auto overflow-x-hidden">
      <div className="min-h-screen max-h-screen w-full h-full">
        <Header />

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
              {/*<Tree*/}
              {/*  pages={[*/}
              {/*    "/",*/}
              {/*    "/produkte",*/}
              {/*    "/produkte/software",*/}
              {/*    "/produkte/hardware",*/}
              {/*    "/ueber-uns",*/}
              {/*    "/ueber-uns/team",*/}
              {/*  ]}*/}
              {/*/>*/}
            </ResizablePanel>
            <ResizableHandle className="w-[1px] mx-3 opacity-50 bg-foreground/50" />
            <ResizablePanel defaultSize={80} className="text-foreground">
              <Page />
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
        <Footer />
      </div>
    </div>
  );
};
