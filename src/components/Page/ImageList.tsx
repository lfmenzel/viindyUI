import { type FC } from "react";
import { useTranslation } from "react-i18next";

import { cn } from "@/components/App/helper.ts";

export interface ImageListProps {
  values: string[];
  label: string;
  elementClassName?: string;
  className?: string;
}

export const ImageList: FC<ImageListProps> = ({
  values = [""],
  label = "",
  elementClassName = "",
  className,
}) => {
  const { t } = useTranslation();
  return (
    <div className={cn("text-foreground", className)}>
      <div className="bg-foreground/10 p-2 mx-5 mt-5 rounded-xl flex flex-row gap-2">
        {values.map((value: string) => (
          <img
            src={value}
            key={value}
            className={cn("rounded-xl h-30", elementClassName)}
            alt={value}
          />
        ))}
      </div>
      <div className="text-xs text-foreground/50">{t(label)}</div>
    </div>
  );
};
