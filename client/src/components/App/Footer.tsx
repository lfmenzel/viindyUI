import { type FC } from "react";
import { Configure } from "@/components/App/Configure.tsx";

export const Footer: FC = () => {
  return (
    <div className="flex flex-row w-full gap-1 mt-2">
      <div className="sm:hidden flex flex-row w-full gap-1 -mt-4">
        <Configure />
      </div>
      <div className="text-muted-foreground text-right opacity-50 text-xs w-full">
        Lars F. Menzel
      </div>
    </div>
  );
};
