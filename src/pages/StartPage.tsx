import { Footer } from "@/components/App";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable.tsx";
import { Header, Page, Tree } from "@/components/Page";

export const StartPage = () => {
  return (
    <div className="min-h-screen max-h-screen w-full overflow-y-auto overflow-x-hidden">
      <div className="min-h-screen max-h-screen w-full h-full">
        <Header />

        <div className="flex flex-row min-h-[93vh]">
          <ResizablePanelGroup direction="horizontal" className="min-h-[93vh]">
            <ResizablePanel defaultSize={20}>
              <Tree
                pages={[
                  "/",
                  "/produkte",
                  "/produkte/software",
                  "/produkte/hardware",
                  "/ueber-uns",
                  "/ueber-uns/team",
                ]}
              />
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
