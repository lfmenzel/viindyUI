import { type FC } from "react";
import { ChevronRight } from "lucide-react";
import { setCurrentPage } from "@/redux/page.ts";
import { useAppDispatch, useAppSelector } from "@/redux";

export const Breadcrumbs: FC = () => {
  const dispatch = useAppDispatch();
  const currentPage = useAppSelector((state) => state.page.currentPage);

  const breadcrumbs = [
    "/",
    ...currentPage.split("/").filter((crumb) => crumb.length > 0),
  ];

  return (
    <div className="text-foreground bg-foreground/5 text-left p-2 flex text-sm">
      {breadcrumbs.map((breadcrumb: string, index: number) => (
        <div key={`crumb-${index}`} className="flex">
          <span
            className="hover:text-foreground/50"
            onClick={() => {
              dispatch(
                setCurrentPage(
                  "/" +
                    breadcrumbs
                      .filter(
                        (_, indexCrumb) =>
                          indexCrumb <= index && indexCrumb != 0,
                      )
                      .join("/"),
                ),
              );
            }}
          >
            {breadcrumb}
          </span>
          {index != breadcrumbs.length - 1 && (
            <ChevronRight className="h-5 w-4 mx-1 text-foreground/50" />
          )}
        </div>
      ))}
    </div>
  );
};
