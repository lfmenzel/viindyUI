import { useTranslation } from "react-i18next";

import { Footer } from "@/components/App";
import { Configure } from "@/components/App/Configure.tsx";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable.tsx";

export const StartPage = () => {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen max-h-screen w-full overflow-y-auto overflow-x-hidden">
      <div className="min-h-screen max-h-screen w-full h-full">
        <div className="hidden sm:flex sm:flex-row gap-1 sticky top-0">
          <div className="text-foreground text-lg grow">{t("app.title")}</div>
          <Configure />
        </div>

        <div className="flex flex-row min-h-[93vh]">
          <ResizablePanelGroup direction="horizontal" className="min-h-[93vh]">
            <ResizablePanel defaultSize={20} className="text-foreground">
              Tree
            </ResizablePanel>
            <ResizableHandle className="w-[1px] mx-3 opacity-50 bg-foreground/50" />
            <ResizablePanel defaultSize={80} className="text-foreground">
              Data Panel
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
        <Footer />
      </div>
    </div>
  );
};
