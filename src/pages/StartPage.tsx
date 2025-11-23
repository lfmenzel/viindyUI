import { Footer } from "@/components/App";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable.tsx";
import { Header, PageSM, TreeSM } from "@/components/Page";
import { usePages } from "@/hooks/usePages.ts";

export const StartPage = () => {
  usePages();

  return (
    <div className="min-h-screen max-h-screen w-full overflow-y-auto overflow-x-hidden">
      <div className="min-h-screen max-h-screen w-full h-full">
        <Header />

        <div className="flex flex-row min-h-[93vh]">
          <ResizablePanelGroup direction="horizontal" className="min-h-[93vh]">
            <ResizablePanel defaultSize={20}>
              <TreeSM />
            </ResizablePanel>
            <ResizableHandle className="w-[1px] mx-3 opacity-50 bg-foreground/50" />
            <ResizablePanel defaultSize={80} className="text-foreground">
              <PageSM />
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
        <Footer />
      </div>
    </div>
  );
};
