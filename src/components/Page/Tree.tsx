import { type FC, useEffect, useState } from "react";
import { cn } from "@/components/App/helper.ts";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion.tsx";

export interface TreeProps {
  currentPage: string;
  pages: string[];
  onClickAction: (value: string) => void;
}

export const Tree: FC<TreeProps> = ({ currentPage, pages, onClickAction }) => {
  const [childs, setChilds] = useState<string[]>([]);

  useEffect(() => {
    if (pages.length > 0) {
      setChilds(
        pages
          .filter((page) => page != currentPage)
          .filter((page) => page.startsWith(currentPage)),
      );
    }
  }, [pages, currentPage]);

  if (childs.length == 0) {
    return (
      <div
        onClick={(e) => {
          onClickAction(currentPage);
          e.preventDefault();
        }}
        className={cn(
          "text-foreground text-left hover:text-foreground/50 my-1",
          currentPage != "/" && currentPage.split("/").length == 1 && `ml-3`,
          currentPage != "/" && currentPage.split("/").length == 2 && `ml-6`,
          currentPage != "/" && currentPage.split("/").length == 3 && `ml-9`,
        )}
      >
        {currentPage == "/" ? "/" : currentPage.split("/").pop()}
      </div>
    );
  } else {
    return (
      <Accordion
        key={currentPage}
        type="single"
        collapsible
        defaultValue="lastElement"
        className="text-foreground text-left"
      >
        <AccordionItem value="lastElement">
          <AccordionTrigger>
            <div
              onClick={(e) => {
                onClickAction(currentPage);
                e.preventDefault();
              }}
              className={cn(
                "text-left",
                currentPage != "/" &&
                  currentPage.split("/").length == 1 &&
                  `ml-1`,
                currentPage != "/" &&
                  currentPage.split("/").length == 2 &&
                  `ml-3`,
                currentPage != "/" &&
                  currentPage.split("/").length == 3 &&
                  `ml-5`,
              )}
            >
              {currentPage == "/" ? "/" : currentPage.split("/").pop()}
            </div>
          </AccordionTrigger>
          <AccordionContent>
            {childs.length > 0 && (
              <div className="text-foreground">
                {childs
                  .filter((child) => child.startsWith(currentPage))
                  .filter((child) => child != currentPage)
                  .filter(
                    (child) =>
                      child.split("/").length -
                        (currentPage == "/"
                          ? 1
                          : currentPage.split("/").length) <
                      2,
                  )
                  .map((child: string) => {
                    return (
                      <Tree
                        key={child}
                        currentPage={child}
                        pages={childs}
                        onClickAction={(child) => {
                          onClickAction(child);
                        }}
                      />
                    );
                  })}
              </div>
            )}
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    );
  }
};
