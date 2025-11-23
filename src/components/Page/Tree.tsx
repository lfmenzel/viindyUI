import { type FC } from "react";
import { useAppDispatch, useAppSelector } from "@/redux";
import { setCurrentPage } from "@/redux/page.ts";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion.tsx";

export const Tree: FC = () => {
  const { pages } = useAppSelector((state) => state.page);
  const pagePaths = pages.map((page) => page.path);
  const dispatch = useAppDispatch();

  return (
    // <Accordion
    //   type="single"
    //   collapsible
    //   defaultValue="item-1"
    //   className="text-foreground"
    // >
    //   <AccordionItem value="item-1">
    //     <AccordionTrigger>
    //       <span
    //         onClick={(e) => {
    //           alert("/");
    //           e.preventDefault();
    //         }}
    //       >
    //         /
    //       </span>
    //     </AccordionTrigger>
    //     <AccordionContent className="ml-4">
    //       <Accordion type="single" collapsible defaultValue="item-2">
    //         <AccordionItem value="item-2">
    //           <AccordionTrigger>
    //             <span
    //               onClick={(e) => {
    //                 alert("/produkte");
    //                 e.preventDefault();
    //               }}
    //             >
    //               produkte
    //             </span>
    //           </AccordionTrigger>
    //           <AccordionContent
    //             className="my-2 ml-4 hover:text-foreground/50"
    //             onClick={(e) => {
    //               alert("/produkte/hardware");
    //               e.preventDefault();
    //             }}
    //           >
    //             hardware
    //           </AccordionContent>
    //         </AccordionItem>
    //       </Accordion>
    //     </AccordionContent>
    //   </AccordionItem>
    // </Accordion>
    <div className="text-x sm:text-lg w-full truncate text-wrap text-left line-clamp-4 sm:line-clamp-none">
      {pagePaths.map((page: string) => {
        const pageElements = [
          "/",
          ...page.split("/").filter((crumb) => crumb.length > 0),
        ];
        const lastElement = pageElements[pageElements.length - 1];
        return (
          <Accordion
            key={page}
            type="single"
            collapsible
            defaultValue="item-1"
            className="text-foreground"
          >
            <AccordionItem value="item-1">
              <AccordionTrigger>
                <span
                  onClick={(e) => {
                    dispatch(setCurrentPage(page));
                    e.preventDefault();
                  }}
                >
                  {lastElement}
                </span>
              </AccordionTrigger>
              <AccordionContent className="ml-4"></AccordionContent>
            </AccordionItem>
          </Accordion>
        );
      })}
    </div>
  );
};
