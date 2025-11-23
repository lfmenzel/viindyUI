import { type FC } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion.tsx";

export interface TreeProps {
  pages: string[];
}

export const Tree: FC<TreeProps> = ({ pages }) => {
  return (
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
    // <div className="text-x sm:text-lg w-full truncate text-wrap text-left line-clamp-4 sm:line-clamp-none">
    //   <span className="font-light">
    //     {pages && pages.length > 0 && pages.join(" > ")}
    //   </span>
    // </div>
  );
};
