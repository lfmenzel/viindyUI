import { type FC } from "react";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbsProps {
  breadcrumbs: string[];
}

export const Breadcrumbs: FC<BreadcrumbsProps> = ({ breadcrumbs }) => {
  return (
    <div className="text-foreground bg-foreground/5 text-left p-2 flex text-sm">
      {breadcrumbs.map((breadcrumb: string, index: number) => (
        <div key={`crumb-${index}`} className="flex">
          <span className="hover:text-foreground/50">{breadcrumb}</span>
          {index != breadcrumbs.length - 1 && (
            <ChevronRight className="h-5 w-4 mx-1 text-foreground/50" />
          )}
        </div>
      ))}
    </div>
  );
};
